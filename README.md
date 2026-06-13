# ⚔️ TechVersus Arena — Multi-LLM Tech Debate Engine

> **One question. Three AIs. One winner.**

TechVersus Arena pits three different AI models against each other in a structured tech debate. Enter two technologies and a debate question — Gemini argues FOR, Groq argues AGAINST, and Mistral acts as the impartial judge.

![Screenshot Placeholder — Replace with actual screenshot](screenshot.png)

---

## 🧠 How It Works

1. Enter two technologies (e.g., **React** vs **Vue**)
2. Ask a debate question (e.g., *"Which is better for a real-time dashboard?"*)
3. Click **START DEBATE ⚔️**
4. Watch three AIs argue simultaneously:
   - 🟢 **Gemini** (PRO) — argues FOR Technology 1
   - 🔴 **Groq / Llama 3** (CON) — argues AGAINST Technology 1, favors Technology 2
   - ⚖️ **Mistral** (JUDGE) — gives a balanced verdict and declares a winner

Each column updates independently as soon as its AI responds.

---

## 🔑 Get Free API Keys

All three APIs are **100% free** with no credit card required:

| Provider | Get Key | Model Used |
|----------|---------|------------|
| Gemini | [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey) | `gemini-1.5-flash` |
| Groq | [console.groq.com/keys](https://console.groq.com/keys) | `llama3-8b-8192` |
| Mistral | [console.mistral.ai/api-keys](https://console.mistral.ai/api-keys) | `mistral-small-latest` |

---

## 🚀 Run Locally

### Prerequisites
- Node.js 18+ installed
- Free API keys from all 3 providers (see above)

### 1. Clone & Configure

```bash
git clone <your-repo-url>
cd techversus-arena
```

Edit `backend/.env` and replace the placeholder keys:
```env
GEMINI_API_KEY=your_actual_key
GROQ_API_KEY=your_actual_key
MISTRAL_API_KEY=your_actual_key
PORT=5000
FRONTEND_URL=http://localhost:5173
```

### 2. Start the Backend

```bash
cd backend
npm install
npm start
```

The API server starts at `http://localhost:5000`.

### 3. Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 💡 Example Debate Questions

Try these to see the AIs in action:

| Tech 1 | Tech 2 | Question |
|--------|--------|----------|
| React | Vue | Which is better for a real-time dashboard? |
| Redis | Kafka | Which is better for a real-time notification system? |
| PostgreSQL | MongoDB | Which is better for an e-commerce platform? |
| Docker | Kubernetes | Which is better for deploying microservices? |
| REST | GraphQL | Which is better for a mobile app backend? |
| TypeScript | JavaScript | Which is better for a large enterprise codebase? |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React + Tailwind CSS (Vite) |
| Backend | Node.js + Express |
| AI - PRO | Gemini 1.5 Flash |
| AI - CON | Groq (Llama 3 8B) |
| AI - JUDGE | Mistral (mistral-small-latest) |

---

## 📁 Project Structure

```
techversus-arena/
├── backend/
│   ├── server.js                    # Express server with CORS
│   ├── routes/debate.js             # 3 independent API routes
│   ├── controllers/debateController.js  # AI API handlers
│   ├── .env                         # API keys (not committed)
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx                  # Main layout + 3 parallel fetches
│   │   ├── components/
│   │   │   ├── InputPanel.jsx       # Tech inputs + question
│   │   │   ├── DebateColumn.jsx     # AI response column
│   │   │   ├── ScoreBar.jsx         # Animated score bar
│   │   │   ├── WinnerBadge.jsx      # Glowing winner badge
│   │   │   └── DebateHistory.jsx    # Collapsible history
│   │   └── index.css                # Cyberpunk theme + animations
│   └── package.json
└── README.md
```

---

## 📝 Resume Bullet Point

> **Built "TechVersus Arena,"** a full-stack multi-LLM debate engine using React, Node.js, and 3 AI APIs (Gemini, Groq, Mistral) with parallel API orchestration, independent UI streaming, and a cyberpunk-themed responsive interface.

---

## 📄 License

MIT License — use it however you like!
