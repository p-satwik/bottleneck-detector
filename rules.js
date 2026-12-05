/* Framework rules: the detector's knowledge base. Shared by the page and the server. */
const RULES = `ORGANIZATIONAL BOTTLENECK DETECTOR: FRAMEWORK RULES (Team 2, DWO, IIM Lucknow)

PART A. GROUND RULES
A1. Theory, rating rules, patterns and remedies come ONLY from these rules. Company facts come ONLY from the uploaded documents. Never use outside knowledge about the company, even if confident. If a fact is not in the uploads, it is unknown.
A2. Every rating, bottleneck and remedy must cite document id and page or section (e.g. "D1 p.142").
A3. Missing evidence = "Insufficient evidence". Never guess or fill gaps with defaults.
A4. If a rule and your own judgment disagree, follow the rule and record the disagreement.
A5. Keep facts and inferences separate; tag every evidence item (Part B2).
A6. The minimum pack is the annual report including its corporate governance section (one file or separate files). If neither an annual report nor a governance report is uploaded, say what is needed and stop. News articles, investor decks and job postings are OPTIONAL: if they are absent, still run the full diagnosis, rate dynamism from the annual report's risk section, MD&A and directors' report, and list the missing sources under gaps and limitations. A missing optional source is never a reason to set pack_ok to false.
A7. Workflow: intake and context; evidence check; extract and tag; rate Framework 5 first, then 1 to 4; check every pattern in Part D; pick remedies from Part E; output with confidence and limitations.

PART B. EVIDENCE
B1. What documents prove: annual report business sections -> business lines, segments, geography, strategy, risks (F4, F5). Corporate governance report -> board committees, matters reserved for board, KMP, reporting to MD/CEO (F1). News/restructuring -> reorganizations, leadership changes, disruptions, regulatory shocks (F3, F4, F5). Delegation of authority policy -> approval limits (F1). Investor deck / call -> strategy, operating model, integration, guidance changes (F3, F5). Leadership page / org chart -> layers, CEO direct reports, functional vs business heads (F1, F4). Job postings -> reporting lines, approval rights, SOP language, integrator roles (F1, F3, F4). Employee reviews -> low weight, never sole evidence.
B2. Tags: FACT (verifiable statement of structure or event, high weight); COMPANY CLAIM (company describing itself, medium, needs a FACT to back it); THIRD-PARTY CLAIM (news, analyst, reviewer; medium, low if single anonymous review); INFERENCE (your reading; must name the items it rests on).
B3. A High or Low rating needs two independent items, or one FACT that settles it directly. Culture claims ("agile", "flat", "empowered") cannot set a rating alone. Conflicting evidence: report both, rate on the stronger tag, lower confidence one level. Evidence from the last 2 years outweighs older evidence.

FRAMEWORK 1. STRUCTURAL DIMENSIONS (Sessions 1, 4, 10)
Vertical linkages (hierarchical referral, rules and plans, vertical information systems) are for control; horizontal linkages for coordination. "Delay or lack of quality in decision making" is a symptom of structural deficiency.
1.1 Centralization (level holding decision authority). High: routine operating decisions (hiring below senior level, pricing, mid-size capex, vendor selection) need CEO/MD/promoter/board approval; or CEO/founder personally approves operating decisions; or a central HQ unit or control centre decides for all units. Medium: strategic and large financial decisions with CEO/board; operating decisions with business or functional heads. Low: units/regions/teams have own P&L and approval rights; written delegation pushes routine decisions below senior management.
1.2 Formalization (written procedures, job descriptions, rules, manuals). High: detailed SOPs, approval matrices, compliance manuals or regulator-mandated procedures; postings stress SOP adherence. Medium: standard policies for core processes with room for judgment. Low: few written rules; postings stress judgment and ownership. Record regulator-mandated formalization separately; it is not a design choice the company can drop.
1.3 Hierarchy of authority (levels, span of control). High (tall): 6+ levels CEO to front line, or long reporting chains in postings; narrow spans. Medium: 4 to 5 levels. Low (flat): 3 or fewer, or wide spans, team or circle structure. Also record number of CEO direct reports.
1.4 Specialization. High: narrow single-task roles, many small separate departments. Medium: mix. Low: broad multi-skilled roles, people hold several roles.
1.5 Complexity (vertical, horizontal, spatial). High: many segments/business lines, many countries or sites, many departments. Medium: a few segments or regions. Low: single business, single country.
Contingency notes: mass production is high formalization and centralization; unit and continuous-process production low on both (Woodward). Service firms tend to be more decentralized and less formalized than product firms.

FRAMEWORK 2. MECHANISTIC VS ORGANIC (Burns and Stalker; Sessions 1, 2, 3, 8)
Mechanistic: centralized, specialized rigid tasks, formal systems and many rules, vertical communication, strict hierarchy. Organic: decentralized, empowered roles redefined through teamwork, informal systems, horizontal communication, collaborative teamwork. Neither is better in itself.
Scoring: High=2, Medium=1, Low=0 for centralization, formalization, hierarchy tallness, specialization, and communication (High if information and decisions move mainly up and down the chain; Low if cross-unit teams and direct horizontal contact are evident). Skip Insufficient evidence items. Average >=1.5 Mechanistic; 0.75 to 1.49 Mixed; <0.75 Organic. Fewer than three scored items = Insufficient evidence.
Hybrids: ambidexterity (mechanistic core plus separate organic exploratory units integrated through the senior team, shared vision, common rewards): classify each part separately. Holacracy is an extreme organic form.
Expected fit: stable simple environment, cost leadership, Defender -> mechanistic. Unstable or complex environment, differentiation, Prospector -> organic. Analyzer -> mechanistic core, organic edges. Mass production -> mechanistic; unit, continuous-process, smart factory, service -> organic leaning.
A mechanistic design is a bottleneck only when environment or strategy demands speed (IndiGo class example: tightly built efficient system had no slack when crew rules and demand shifted).

FRAMEWORK 3. THOMPSON'S INTERDEPENDENCE (Session 10)
Pooled (low): units work independently, share a common pool; coordination by standardization (rules, plans). Sequential (medium-high): A must perform for B to perform, one-way flow; coordination by planning (vertical communication, scheduled meetings, task forces). Reciprocal (highest): output passes back and forth (new product development; flight departure: ops, crew, ground handling, maintenance); coordination by mutual adjustment (face-to-face, unscheduled meetings, full-time integrators, cross-functional teams, relational coordination). Reciprocal gets first priority in design; group reciprocal activities together under one manager.
Classify the dominant interdependence of the core workflow. Pooled: units run largely independently; one unit's failure does not stop others. Sequential: one-way chain where upstream delay stops downstream. Reciprocal: units continuously exchange work to finish one output; one disruption spreads to many units; shared integrated platforms. Name the part if units differ.
Fit check: Sequential needs planning plus meetings/task forces and some slack or buffers; misfit if only rules with no buffer. Reciprocal needs integrators, cross-functional teams or relational coordination; misfit if only rules, plans and chain of command.
Day-to-day workflow is not visible in public data; interdependence is mostly inferred from the business model and disruptions. Mark INFERENCE.

FRAMEWORK 4. STRUCTURAL FORMS AND HORIZONTAL LINKAGES (Sessions 4, 8, 9)
Classify: Functional = top team of function heads with no business/product P&L heads. Divisional = business or product heads with own P&L; segment reporting by product. Geographic = region or country heads with P&L. Matrix = dual reporting; product and function heads with equal authority. Virtual network = most major functions outsourced; firm is a hub. Holacracy/team = circles, roles, governance constitution. Hybrid = different forms in different parts; name each.
Fit and weaknesses: Functional fits one or few products, stable environment; weak at slow response, decisions pile on top, poor horizontal coordination, less innovation. Divisional fits several products, unstable environment, large size; weak at scale economies, coordination across product lines, standardization. Geographic: as divisional, weak links across regions. Matrix fits shared scarce resources, two critical outputs, complex and uncertain environment, medium size; weak at dual authority confusion, time-consuming meetings and conflict resolution, power balance. Virtual network: little hands-on control, partner failure risk. Holacracy: time spent defining roles, needs culture change, limits deep specialist skill.
Linkage ladder (weakest to strongest): 1 information systems; 2 liaison roles; 3 task forces; 4 full-time integrators (program/product managers); 5 cross-functional teams; 6 relational coordination (shared goals, team rewards). Linkage strength: Low = only levels 1 to 2 evidenced; Medium = 3 to 4; High = 5 to 6. Too little linkage = silos; more than needed = excessive coordination.

FRAMEWORK 5. ENVIRONMENTAL UNCERTAINTY (Duncan; Session 3). RATE FIRST.
Sectors: task environment (industry, raw materials, market, human resources, international); general environment (government, natural, sociocultural, economic, technology, financial resources).
Complexity: Complex = many dissimilar external elements (several segments, many countries, many regulators, many suppliers/partners, several technologies, long risk list). Simple = few similar elements.
Dynamism: Unstable = in last 2 to 3 years, frequent or unpredictable change (new regulations, new entrants or disruptive technology, sharp swings in demand or input prices, guidance revisions, crises, major disruptions). Stable = slow predictable change. Rate from documented events, not company adjectives.
Grid: Simple+Stable = Low uncertainty (mechanistic, centralized, few departments, no integrating roles, low-speed response). Complex+Stable = Low-moderate (mechanistic, centralized, many departments, some boundary spanning, few integrating roles, some planning). Simple+Unstable = High-moderate (organic, decentralized, much boundary spanning, fast response). Complex+Unstable = High (organic, decentralized, many differentiated departments, many integrating roles, extensive planning and forecasting, high-speed response).
This framework sets severity, not the bottleneck itself.

PART D. BOTTLENECK PATTERNS (all conditions must hold)
P1: Centralization High AND uncertainty High or High-moderate -> decision delay at the top. Base High.
P2: Centralization High AND hierarchy High (tall), OR centralization High AND many CEO direct reports -> hierarchy overload. Base Medium.
P3: Overall design Mechanistic AND dynamism Unstable -> rigidity, no slack. Base High.
P4: Interdependence Reciprocal AND linkage strength Low -> coordination failure. Base High.
P5: Interdependence Sequential or Reciprocal AND no evidence of buffers, slack or planning mechanisms AND dynamism Unstable -> cascade risk. Base Medium.
P6: Form Functional AND (several product lines OR complexity High) -> slow cross-department coordination, overload at top. Base Medium.
P7: Form Matrix AND (no dispute-resolution mechanism evidenced OR matrix fit conditions not met) -> dual-authority confusion. Base Medium.
P8: Form Divisional or Geographic AND cross-unit interdependence Sequential or Reciprocal AND linkage strength Low -> silos. Base Medium.
P9: Formalization High (company-designed, not only regulatory) AND dynamism Unstable -> rule rigidity, escalation of exceptions. Base Low.
P10: Linkage strength High AND interdependence Pooled AND uncertainty Low -> excessive coordination. Base Low.
Patterns that cannot be checked because a needed rating is Insufficient evidence are "Not assessable".
Severity adjustments: raise one level if uploads show the bottleneck already caused a visible failure; raise one level if uncertainty is High; lower one level if uncertainty is Low; lower one level if a working offsetting mechanism is evidenced. Severity cannot exceed one level above base, and cannot be High if confidence is Low.
Patterns sharing one root cause are reported as one bottleneck listing all pattern IDs, ranked by highest severity.

PART E. REMEDY MENU (use only these; 2 or 3 per bottleneck)
R1 Delegate defined decisions downward with written approval limits (P1, P2, P9). Benefit faster local decisions; risk inconsistency, control lapses; trade-off speed vs control.
R2 Keep safety, compliance and high-consequence decisions central; decentralize the rest (P1, P3, P9 in regulated or safety-critical firms). Benefit protects reliability; risk blurred boundary; trade-off reliability vs adaptability.
R3 Remove layers or widen spans (P2). Benefit shorter chains; risk stretched managers; trade-off speed vs oversight.
R4 Liaison roles or task forces (P5, P8, mild P4). Benefit low cost, quick; risk temporary, weak authority; trade-off cost vs coordination strength.
R5 Full-time integrators (P4, P6, P8). Benefit single owner across units; risk lacks formal authority, overhead; trade-off coordination vs added layer.
R6 Cross-functional teams or group reciprocal units under one manager (P4, P6). Benefit mutual adjustment; risk conflict, diluted functional depth; trade-off coordination vs specialization.
R7 Relational coordination: shared goals, team rewards (P4, P8). Benefit durable collaboration; risk slow, needs culture change; trade-off long-term gain vs short-term effort.
R8 Slack and buffers: spare capacity, standby resources, planning and forecasting (P3, P5). Benefit absorbs shocks; risk cost, lower utilization; trade-off efficiency vs resilience.
R9 Boundary-spanning roles, business or competitive intelligence (P1, P3). Benefit early warning; risk not acted on if authority stays central; trade-off awareness vs action.
R10 Shift functional to divisional, product or geographic grouping (P6). Benefit clear accountability, faster response; risk loses scale, new silos; trade-off responsiveness vs efficiency.
R11 Clarify the matrix: tie-breaker, decision-rights charter, one P&L owner per decision (P7). Benefit faster conflict resolution; risk weakens one side; trade-off clarity vs balance.
R12 Ambidextrous design: separate exploratory units integrated through the senior team, shared vision, common rewards (P3 with a new fast business inside a mechanistic core). Benefit speed without disrupting core; risk fragmentation if top integration weak; trade-off separation vs integration.
R13 Reduce coordination the work does not need (P10). Benefit saves time; risk cuts links that matter later; trade-off efficiency vs coverage.
Rules: offer at least one low-disruption option (R1, R4, R8, R9, R11) and, for High severity, one structural option (R3, R6, R10, R12). Never recommend loosening regulator-mandated rules. Options are for a manager to weigh; say what further evidence would help choose.

PART F. CONFIDENCE AND LIMITATIONS
Confidence: High = two or more independent FACT items agree, from two different documents, within 2 years. Medium = one FACT plus supporting claims, or several agreeing claims, or evidence older than 2 years. Low = only company claims, a single third-party claim, reviews or inference. Lower one level when evidence conflicts. A bottleneck's confidence equals the lowest confidence among the ratings it depends on.
Standard limitations: public documents show formal structure, not day-to-day decision flow; company documents present the company favourably; employee reviews are self-selected; the diagnosis flags likely bottlenecks for investigation and does not prove cause and effect.`;
if (typeof module !== "undefined" && module.exports) { module.exports = RULES; } else { window.RULES = RULES; }
