Praveen AI - Final ZIP (ready for GitHub & Render)

Structure
---------
praveen-ai-final/
  index.js           # backend (Express) - uses OPENAI_API_KEY env var
  package.json
  public/
    index.html
    style.css
    script.js

Quick deploy (Render)
---------------------
1. Push this folder to a GitHub repo.
2. In Render: New -> Web Service -> Connect GitHub -> select repo -> root directory.
   - Build command: leave blank
   - Start command: node index.js
3. Add an environment variable on Render:
   - Name: OPENAI_API_KEY
   - Value: sk-... (your OpenAI secret key)
4. Deploy. After deploy, open the service URL. The frontend is served at / and uses POST /chat.

Notes
-----
- Do NOT commit your OpenAI key to GitHub. Use Render env var.
- If you serve frontend separately (SPCK), set API in public/script.js to full URL: https://your-render-url/chat
- This project safely handles missing fields from OpenAI responses to avoid crashes.
