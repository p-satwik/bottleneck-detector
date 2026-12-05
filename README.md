# Bottleneck Detector: deploy guide

DWO group project, Team 2, IIM Lucknow.

Files in this folder:

- `index.html`: the website (hero explorer, how it works, frameworks, analyser, results)
- `rules.js`: the framework rules. Used by both the page and the server. Edit rules here only.
- `api/diagnose.js`: the server function that sends the document text to Gemini with your API key
- `vercel.json`, `package.json`: settings for Vercel

## 1. Get a Gemini API key (5 minutes)

1. Go to Google AI Studio (aistudio.google.com) and sign in with a Google account.
2. Click **Get API key**, then **Create API key**. Copy the key and keep it private.
3. Note a current model name from AI Studio's model list. The code defaults to `gemini-2.5-flash`. If that model is no longer listed, you will set a different one in step 3.

## 2. Put the code on GitHub (5 minutes)

1. Create a free account at github.com.
2. Click **New repository**, name it `bottleneck-detector`, keep it Public or Private, and create it.
3. Click **uploading an existing file**, drag in everything from this folder (keep the `api` folder as a folder), and click **Commit changes**.

## 3. Deploy on Vercel (5 minutes)

1. Create a free account at vercel.com using **Continue with GitHub**.
2. Click **Add New > Project**, pick the `bottleneck-detector` repository, and click **Import**.
3. Before clicking Deploy, open **Environment Variables** and add:
   - `GEMINI_API_KEY` = your key from step 1
   - `GEMINI_MODEL` = a model name from AI Studio (optional; leave it out to use `gemini-2.5-flash`)
4. Click **Deploy**. You get a link like `bottleneck-detector.vercel.app`. Anyone can open it without logging in.

## Changing things later

- Edit a file on GitHub and commit. Vercel redeploys on its own in about a minute.
- After changing an environment variable, go to **Deployments**, open the latest one, and click **Redeploy**.

## If something goes wrong

| What you see | What to do |
| --- | --- |
| "The server has no GEMINI_API_KEY" | Add the key in Vercel > Settings > Environment Variables, then redeploy |
| "The free Gemini quota is used up" | Wait a minute, or until the next day for the daily limit. Optional: set up billing in AI Studio for higher limits |
| An error naming the model | The model name is wrong or retired. Set `GEMINI_MODEL` to a name from AI Studio and redeploy |
| "took longer than the server allows" | Try again. If it keeps happening, in `vercel.json` raise `maxDuration` from 60 to 300 (allowed on Vercel's free plan when Fluid compute is on), commit, and redeploy |
| A PDF shows "almost no readable text" | It is a scanned PDF. Download the text version from the company's investor relations page |

## Privacy note

Files are read in the visitor's browser. Only the selected text excerpts go to the server and on to Gemini. On Google's free tier, inputs may be used to improve Google's products, so do not upload confidential documents.
