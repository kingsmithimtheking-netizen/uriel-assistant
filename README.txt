URIEL PHASE 2 — REAL AI CONNECTION

IMPORTANT
- Never put your OpenAI API key in index.html, app.js, or any public file.
- Keep OPENAI_API_KEY only in Netlify environment variables, with Functions scope.
- API usage is billed separately from ChatGPT.

DEPLOY FROM ANDROID
1. Extract this ZIP into a folder named uriel-phase2.
2. In Netlify, open the existing archuriel site.
3. Open Deploys. Use the manual deploy/drop area and upload the extracted FOLDER (not the ZIP) if your Netlify screen accepts folder uploads. If using the phone file picker, select the folder or its contents so index.html is at the root.
4. Wait for the deploy to finish.
5. In Netlify site settings, confirm OPENAI_API_KEY exists and its scope includes Functions. If you changed it recently, redeploy.
6. Open https://archuriel.netlify.app and send: "Hello Uriel, are you connected?"

WHAT THIS VERSION DOES
- Uses a Netlify Function at /.netlify/functions/chat to call the OpenAI Responses API.
- API key stays on the server.
- Keeps the current conversation in browser memory only; saved notes remain local to this device.
- Speech uses voices available in the device/browser.
- Does not yet include web search, cloud-synced memory, or Android phone controls.

If Netlify does not deploy functions from a manual folder drop, use Netlify's supported deploy method with the project folder and netlify.toml, or connect the folder to a Git repository. Do not upload the netlify/functions folder as a public static folder.
