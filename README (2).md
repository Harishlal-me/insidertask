# SRM Insider Chatbot 🤖

An AI-powered terminal chatbot that answers questions about **SRM Insider Community** using a local LLM (Ollama) + a custom retrieval system (RAG).

---

## 🗂 Project Structure

```
srm_insider_chatbot/
├── chatbot.py          ← Main chatbot (run this)
├── retrieval.py        ← Knowledge retrieval engine
├── knowledge_base.json ← All SRM Insider data
├── test_retrieval.py   ← Test suite for retrieval
├── requirements.txt    ← Python dependencies
└── README.md           ← This file
```

---

## 🚀 Setup (Step by Step)

### Step 1 — Install Python dependencies
```bash
pip install -r requirements.txt
```

### Step 2 — Install Ollama
Download from: https://ollama.com  
Then install and start:
```bash
ollama serve
```

### Step 3 — Pull the LLM model
```bash
ollama pull llama3
```
> Alternatives: `mistral`, `gemma2:2b` (lighter), `phi3`

### Step 4 — Run the chatbot
```bash
python chatbot.py
```

---

## 🧪 Test Retrieval (No Ollama Needed)
```bash
python test_retrieval.py
```
This runs 20 test queries and checks if the right knowledge chunks are retrieved.

---

## 💬 Example Questions You Can Ask

```
What is SRM Insider?
What is SRM Roomie?
How do I join SRM Insider?
What projects has the club built?
Who founded the club?
What are the upcoming projects?
What domains are there?
What are the benefits of joining?
What is Vaultify used for?
How can I collaborate with SRM Insider?
```

---

## ⚙️ Configuration (in chatbot.py)

| Setting       | Default   | Description                            |
|--------------|-----------|----------------------------------------|
| `MODEL`      | `llama3`  | Ollama model name                      |
| `TOP_K`      | `3`       | Number of context chunks retrieved     |
| `MAX_HISTORY`| `6`       | Number of past turns kept for context  |
| `STREAM`     | `True`    | Stream output token by token           |

---

## 🏗 How It Works

```
User Question
     │
     ▼
┌────────────────────┐
│  Retrieval System  │  ← Searches knowledge_base.json
│  (retrieval.py)    │  ← Scores chunks by keyword overlap
└────────────────────┘
     │  Top 3 relevant chunks
     ▼
┌────────────────────┐
│   Ollama (LLM)     │  ← Receives: system prompt + context + question
│   llama3           │  ← Generates: accurate, grounded answer
└────────────────────┘
     │
     ▼
  Terminal Output
```

---

## ✅ What the Chatbot Knows

- Club overview, mission, vision, core values
- All 5 flagship projects (Roomie, Vaultify, Seat Finder, Telegram Bot, Lost & Found)
- 5 upcoming projects (E-Library, Team Finder, Food Court, etc.)
- All domains and teams
- Membership process and benefits
- Full team and leadership info
- Collaborations and partnerships
- Social media handles

---

## 🛡 Anti-Hallucination Design

The system prompt strictly instructs the model to **only use provided context**.  
If information is missing, the bot replies with a redirect to SRM Insider's social media.  
`temperature: 0.3` keeps outputs factual and consistent.
