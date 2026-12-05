// Serverless function: receives document excerpts from the page, asks Gemini, returns the diagnosis as JSON.
// The API key lives in Vercel's environment variables (GEMINI_API_KEY) and never reaches the browser.
const RULES = require("../rules.js");

const SCHEMA = `{
  "pack_ok": true,
  "missing": ["what is missing from the minimum pack, if anything"],
  "context": {"company": "", "industry": "", "size": "", "geography": "", "stage": "", "strategy": "", "documents": [{"id": "D1", "covers": ""}], "gaps": [""]},
  "ratings": [{"framework": "F5 Environmental uncertainty", "indicator": "Complexity", "rating": "ONE short label only", "confidence": "High|Medium|Low|Insufficient evidence", "basis": "one sentence naming the rule applied", "evidence": [{"ref": "D1 p.12", "quote": "exact quote under 25 words", "tag": "FACT|COMPANY CLAIM|THIRD-PARTY CLAIM|INFERENCE"}]}],
  "design": {"classification": "Mechanistic|Mixed|Organic|Insufficient evidence", "score": "e.g. 1.6 from 5 items", "note": ""},
  "bottlenecks": [{"title": "plain-language name", "patterns": ["P1"], "severity": "High|Medium|Low", "confidence": "High|Medium|Low", "summary": "two sentences for a manager", "evidence": [{"ref": "", "quote": "", "tag": ""}], "rule_applied": "pattern conditions and severity steps applied", "reasoning": ["step from evidence to conclusion, label inferences"], "options": [{"code": "R1", "name": "", "benefit": "", "risk": "", "tradeoff": "", "fit": "why it fits this evidence"}], "evidence_needed": "what would help choose between options"}],
  "not_assessable": [{"pattern": "P7", "reason": "", "needed": "document that would allow it"}],
  "limitations": [""],
  "rule_disagreements": [""]
}`;

function buildTask({ company, notes, index, excerpts }) {
  return `=== TASK ===
Run the bottleneck diagnosis for the company the user named, strictly following the framework rules in your instructions.
Company named by user: ${company}
User notes (context, not evidence): ${notes || "none"}

=== UPLOADED DOCUMENT INDEX ===
${index}

=== EXCERPTS FROM THE UPLOADS (format [doc id + page or section] text) ===
${excerpts}

=== OUTPUT ===
Return ONE JSON object in exactly this shape:
${SCHEMA}
Include a rating row for every indicator: F5 complexity, F5 dynamism, F5 uncertainty level; F1 centralization, formalization, hierarchy, specialization, complexity, CEO direct reports; F2 communication; F3 interdependence; F4 grouping form and linkage strength.
The "rating" field is ONE short label (High, Medium, Low, Complex, Unstable, Reciprocal, Functional, a number for CEO direct reports, or Insufficient evidence). Every explanation goes in "basis".
An annual report and/or corporate governance report is enough to set pack_ok to true. If pack_ok is false, leave ratings and bottlenecks empty and list what is missing.`;
}

module.exports = async (req, res) => {
  if (req.method !== "POST") { res.status(405).json({ error: "Use POST." }); return; }
  const key = process.env.GEMINI_API_KEY;
  if (!key) { res.status(500).json({ error: "The server has no GEMINI_API_KEY. Add it in Vercel > Settings > Environment Variables, then redeploy." }); return; }
  const models = (process.env.GEMINI_MODEL || "gemini-3.5-flash,gemini-3.5-flash-lite").split(",").map(m => m.trim()).filter(Boolean);

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = null; } }
  if (!body || !body.company || !body.excerpts) { res.status(400).json({ error: "Missing company name or document text." }); return; }
  if (String(body.excerpts).length > 900000) { res.status(413).json({ error: "The documents are too large. Remove one and try again." }); return; }

  const system = RULES + "\n\nYou are the Organizational Bottleneck Detector. You have no internet access and must not use any knowledge of the company that is not in the excerpts. Cite refs exactly as given in square brackets.";

  try {
    let r, data, model;
    for (let i = 0; i < models.length; i++) {
      model = models[i];
      r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
        method: "POST",
        headers: { "content-type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: [{ role: "user", parts: [{ text: buildTask(body) }] }],
          generationConfig: { temperature: 0.2, responseMimeType: "application/json", maxOutputTokens: 32768 }
        })
      });
      data = await r.json().catch(() => ({}));
      const msg = (data && data.error && data.error.message) || "";
      const modelProblem = (r.status === 400 || r.status === 404 || r.status === 403) && /model|not found|no longer available|not supported/i.test(msg);
      if (r.ok || !modelProblem || i === models.length - 1) break;
    }
    if (!r.ok) {
      const msg = (data && data.error && data.error.message) || `Gemini returned status ${r.status}.`;
      const friendly = r.status === 429 ? "The free Gemini quota is used up for now. Wait a minute (or until tomorrow for the daily limit) and try again." : msg;
      res.status(r.status === 429 ? 429 : 502).json({ error: friendly });
      return;
    }
    const text = (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts || []).map(p => p.text || "").join("");
    const a = text.indexOf("{"), b = text.lastIndexOf("}");
    let parsed = null;
    if (a >= 0 && b > a) { try { parsed = JSON.parse(text.slice(a, b + 1)); } catch (e) { parsed = null; } }
    if (!parsed) { res.status(502).json({ error: "The model's answer could not be read. Run it again." }); return; }
    res.status(200).json({ model, result: parsed });
  } catch (e) {
    res.status(502).json({ error: "Could not reach Gemini: " + (e && e.message ? e.message : "network error") });
  }
};
