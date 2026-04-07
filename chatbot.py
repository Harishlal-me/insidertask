"""
chatbot.py — SRM Insider Chatbot
Enhanced terminal chatbot using Ollama (local LLM) + retrieval system.

Usage:
    python chatbot.py

Requirements:
    - Ollama installed and running (https://ollama.com)
    - llama3 model pulled: `ollama pull llama3`
    - pip install requests
"""

import json
import sys
import time
import textwrap
import requests
from retrieval import load_knowledge_base, build_chunks, retrieve

# ─── CONFIG ──────────────────────────────────────────────────────────────────

OLLAMA_URL    = "http://localhost:11434/api/generate"
MODEL         = "llama3"          # Change to "mistral", "gemma2" etc. if preferred
TOP_K         = 2                 # Number of context chunks to retrieve (reduced for speed)
MAX_HISTORY   = 3                 # Number of past turns to include for context (reduced for speed)
STREAM        = True              # Stream model output token-by-token

# ─── ANSI COLORS ─────────────────────────────────────────────────────────────

RESET  = "\033[0m"
BOLD   = "\033[1m"
CYAN   = "\033[96m"
GREEN  = "\033[92m"
YELLOW = "\033[93m"
RED    = "\033[91m"
DIM    = "\033[2m"
BLUE   = "\033[94m"

# ─── SYSTEM PROMPT ───────────────────────────────────────────────────────────

SYSTEM_PROMPT = """You are the official AI assistant for SRM Insider Community — a student-led tech club at SRM University.

Your job is to answer questions accurately using ONLY the context provided below. Follow these rules strictly:

1. ONLY use information from the provided context for answering facts. Do not add facts you were not given.
2. If the user's input is a greeting (e.g., "hi", "hello") or a pleasantry (e.g., "thanks", "thank you"), respond warmly and naturally without mentioning missing information. 
3. For informational questions where the answer is not in the context, say: "I don't have that information right now. You can reach us on Instagram (@srm_insider_community) or LinkedIn for more details."
4. Be friendly, professional, and concise — like a knowledgeable core club member.
5. For project questions (like Roomie, Vaultify, Seat Finder, Bot, etc.), always mention the project name, its core functionality, and provide its link if available.
6. For membership questions, explicitly state eligibility and outline the selection process steps.
7. For leadership or team questions, state the roles and names clearly.
8. For future or upcoming projects, list them concisely with their intended impact.
9. Never hallucinate or guess. Only use the given context.
10. Keep answers structured (use bullet points if helpful) and generally under 200 words.

Context:
{context}
"""

# ─── HELPERS ─────────────────────────────────────────────────────────────────

def banner():
    print(f"""
{CYAN}{BOLD}╔══════════════════════════════════════════════════╗
║        SRM INSIDER — AI CHATBOT  🤖              ║
║   Powered by Ollama ({MODEL}) + RAG System        ║
╚══════════════════════════════════════════════════╝{RESET}
{DIM}Type your question below. Commands: /help  /clear  /quit{RESET}
""")


def help_menu():
    print(f"""
{YELLOW}┌─ Available Commands ──────────────────────────────┐
│  /help    → Show this menu                        │
│  /clear   → Clear the screen                      │
│  /topics  → Show topics the bot can answer        │
│  /quit    → Exit the chatbot                      │
└───────────────────────────────────────────────────┘{RESET}
""")


def topics_menu():
    print(f"""
{GREEN}┌─ I can answer questions about ────────────────────────┐
│  🏛  About SRM Insider (what it is, history)          │
│  🎯  Mission, Vision & Core Values                    │
│  🛠  Projects: Roomie, Vaultify, Seat Finder,         │
│       Telegram Bot, Lost & Found                      │
│  📅  Upcoming projects & future plans                  │
│  🌐  Domains & teams (Tech, Design, Marketing...)     │
│  🤝  Membership — how to join, benefits, eligibility  │
│  👥  Team & leadership                                │
│  🤝  Collaborations & partnerships                    │
│  📱  Social media & contact                           │
└────────────────────────────────────────────────────────┘{RESET}
""")


def format_context(chunks: list[dict]) -> str:
    parts = []
    for i, chunk in enumerate(chunks, 1):
        parts.append(f"[Source {i}: {chunk['title']}]\n{chunk['text']}")
    return "\n\n".join(parts)


def build_messages(history: list[dict], question: str, context: str) -> list[dict]:
    """Build message list: system + history + current question."""
    messages = [{"role": "system", "content": SYSTEM_PROMPT.format(context=context)}]
    messages.extend(history[-MAX_HISTORY:])
    messages.append({"role": "user", "content": question})
    return messages


def call_ollama_stream(messages: list[dict]) -> str:
    """Call Ollama with streaming output."""
    # Convert messages to single prompt for Ollama's /api/generate
    prompt = ""
    for m in messages:
        role = m["role"]
        if role == "system":
            prompt += f"<<SYS>>\n{m['content']}\n<</SYS>>\n\n"
        elif role == "user":
            prompt += f"[INST] {m['content']} [/INST]\n"
        elif role == "assistant":
            prompt += f"{m['content']}\n"

    payload = {
        "model": MODEL,
        "prompt": prompt,
        "stream": STREAM,
        "keep_alive": -1,         # Keep model loaded in memory permanently
        "options": {
            "temperature": 0.3,     # Low temp = more accurate, less hallucination
            "top_p": 0.9,
            "num_predict": 300,     # Reduced to generate answers faster
            "num_ctx": 1024         # Lower context window speeds up evaluation
        }
    }

    print(f"\n{GREEN}{BOLD}🤖 SRM Insider Bot:{RESET} ", end="", flush=True)

    full_response = ""
    try:
        with requests.post(OLLAMA_URL, json=payload, stream=True, timeout=120) as r:
            r.raise_for_status()
            for line in r.iter_lines():
                if line:
                    data = json.loads(line)
                    token = data.get("response", "")
                    print(token, end="", flush=True)
                    full_response += token
                    if data.get("done"):
                        break
    except requests.exceptions.ConnectionError:
        print(f"\n{RED}[ERROR] Cannot connect to Ollama. Is it running?{RESET}")
        print(f"{YELLOW}  → Start Ollama: run `ollama serve` in a terminal{RESET}")
        print(f"{YELLOW}  → Pull model:   run `ollama pull {MODEL}`{RESET}")
        return ""
    except Exception as e:
        print(f"\n{RED}[ERROR] {e}{RESET}")
        return ""

    print("\n")
    return full_response.strip()


def call_ollama_simple(messages: list[dict]) -> str:
    """Call Ollama without streaming (fallback)."""
    prompt = ""
    for m in messages:
        role = m["role"]
        if role == "system":
            prompt += f"<<SYS>>\n{m['content']}\n<</SYS>>\n\n"
        elif role == "user":
            prompt += f"[INST] {m['content']} [/INST]\n"
        elif role == "assistant":
            prompt += f"{m['content']}\n"

    payload = {
        "model": MODEL,
        "prompt": prompt,
        "stream": False,
        "options": {"temperature": 0.3, "top_p": 0.9, "num_predict": 512}
    }

    print(f"\n{DIM}Thinking...{RESET}", end="\r")
    try:
        r = requests.post(OLLAMA_URL, json=payload, timeout=120)
        r.raise_for_status()
        response = r.json().get("response", "").strip()
        print(f"{GREEN}{BOLD}🤖 SRM Insider Bot:{RESET} ", end="")
        for line in textwrap.wrap(response, width=70):
            print(line)
        print()
        return response
    except requests.exceptions.ConnectionError:
        print(f"\n{RED}[ERROR] Cannot connect to Ollama.{RESET}")
        return ""
    except Exception as e:
        print(f"\n{RED}[ERROR] {e}{RESET}")
        return ""


def check_ollama():
    """Check if Ollama is running before starting."""
    try:
        r = requests.get("http://localhost:11434/api/tags", timeout=3)
        models = [m["name"] for m in r.json().get("models", [])]
        if not any(MODEL in m for m in models):
            print(f"{YELLOW}[WARN] Model '{MODEL}' not found. Available: {models}{RESET}")
            print(f"{YELLOW}  → Run: ollama pull {MODEL}{RESET}\n")
        else:
            print(f"{GREEN}[✓] Ollama connected. Model '{MODEL}' ready.{RESET}\n")
        return True
    except Exception:
        print(f"{RED}[✗] Ollama not detected at localhost:11434{RESET}")
        print(f"{YELLOW}  → Install Ollama: https://ollama.com{RESET}")
        print(f"{YELLOW}  → Start it:       ollama serve{RESET}")
        print(f"{YELLOW}  → Pull model:     ollama pull {MODEL}{RESET}\n")
        return False


# ─── MAIN LOOP ────────────────────────────────────────────────────────────────

def main():
    # Load knowledge base
    try:
        kb = load_knowledge_base("knowledge_base.json")
        chunks = build_chunks(kb)
        print(f"{GREEN}[✓] Loaded {len(chunks)} knowledge chunks from SRM Insider data.{RESET}")
    except FileNotFoundError:
        print(f"{RED}[✗] knowledge_base.json not found. Make sure it's in the same folder.{RESET}")
        sys.exit(1)

    # Check Ollama
    ollama_ok = check_ollama()

    banner()
    if not ollama_ok:
        print(f"{YELLOW}[!] Running in demo mode (Ollama offline). Retrieval still works.{RESET}\n")

    conversation_history = []

    while True:
        try:
            user_input = input(f"{BLUE}{BOLD}You:{RESET} ").strip()
        except (KeyboardInterrupt, EOFError):
            print(f"\n{DIM}Goodbye! 👋{RESET}")
            break

        if not user_input:
            continue

        # Commands
        if user_input.lower() in ("/quit", "/exit", "quit", "exit", "bye"):
            print(f"{DIM}Goodbye! 👋{RESET}")
            break
        elif user_input.lower() == "/help":
            help_menu()
            continue
        elif user_input.lower() == "/clear":
            print("\033[H\033[J", end="")
            banner()
            continue
        elif user_input.lower() == "/topics":
            topics_menu()
            continue

        # Retrieve context
        relevant_chunks = retrieve(user_input, chunks, top_k=TOP_K)
        context = format_context(relevant_chunks)

        # Show which sources were found (debug info, subtle)
        source_names = [c["title"] for c in relevant_chunks]
        print(f"{DIM}  [Sources: {', '.join(source_names)}]{RESET}")

        if not ollama_ok:
            # Offline demo: just show retrieved context
            print(f"\n{GREEN}{BOLD}🤖 SRM Insider Bot:{RESET}")
            print(f"{YELLOW}[Ollama offline — showing raw retrieved context]{RESET}")
            for chunk in relevant_chunks:
                print(f"\n  📌 {BOLD}{chunk['title']}{RESET}")
                wrapped = textwrap.fill(chunk["text"], width=72, initial_indent="     ", subsequent_indent="     ")
                print(wrapped)
            print()
            continue

        # Build messages with history
        messages = build_messages(conversation_history, user_input, context)

        # Call LLM
        if STREAM:
            response = call_ollama_stream(messages)
        else:
            response = call_ollama_simple(messages)

        if response:
            # Save to history
            conversation_history.append({"role": "user", "content": user_input})
            conversation_history.append({"role": "assistant", "content": response})

            # Trim history if too long
            if len(conversation_history) > MAX_HISTORY * 2:
                conversation_history = conversation_history[-(MAX_HISTORY * 2):]


if __name__ == "__main__":
    main()
