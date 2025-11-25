# 💡 IdeaVerse — AI Powered Startup Idea Validator

IdeaVerse is a modern web app that transforms a rough startup idea into a full actionable plan using AI.  
It generates:

- 📌 Market & feasibility analysis  
- 🛠 Full roadmap  
- 💰 Investment estimate  
- ⏱ Timeline  
- ⚠️ Challenges & risks  
- ✨ Idea Enhancements  
- 📄 Exportable PDF report  

---

## 🚀 Tech Stack

### **Frontend**
- HTML, CSS (custom modern UI)
- JavaScript
- Markdown → HTML renderer

### **Backend**
- Node.js + Express
- Gemini 2.5 Flash API (via Google Generative AI)
- Cloudant NoSQL DB (IBM Cloud) for storing logs
- PDFKit for generating downloadable PDFs

### **IBM Cloud Services Used**
- ☁️ Cloud Object Storage — frontend hosting
- 🗄 Cloudant DB Lite — logs storage

---

## 📁 Folder Structure

```
ideaverse/
│
├── backend/
│ ├── controllers/
│ ├── routes/
│ ├── services/
│ ├── server.js
│ ├── package.json
│ └── .env (NOT included in GitHub)
│
└── frontend/
├── css/
├── js/
├── index.html
```

---

## 🔑 Environment Variables

Create a `/backend/.env` file:

```
GEMINI_API_KEY=your_api_key
CLOUDANT_URL=your_cloudant_url
CLOUDANT_API_KEY=your_cloudant_api_key
CLOUDANT_DB=idea_logs
```
---

> ⚠️ **Do NOT commit .env to GitHub.**

---

## ▶️ Run Locally

### **Backend**
```
cd backend
npm install
npm start
```

---

Runs on:  
`http://localhost:5000`

### **Frontend**
Open `frontend/index.html` in Live Server (VS Code).

---

## 📄 PDF Export

AI-generated plan → converted into HTML → exported as a clean PDF using PDFKit.

---

## 📝 License

MIT License.

---

