import os
from flask import Flask, request, jsonify, Response
from flask_cors import CORS
from retrieval import load_knowledge_base, build_chunks, retrieve
from chatbot import (
    format_context, 
    build_messages, 
    check_ollama, 
    call_ollama_simple,
    TOP_K,
    OLLAMA_URL,
    MODEL,
    STREAM
)
import textwrap
import requests
import json

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Global state for knowledge base and conversation history
kb_chunks = []
conversation_history = []
MAX_HISTORY = 3

@app.before_request
def startup():
    global kb_chunks
    if not kb_chunks:
        try:
            kb = load_knowledge_base("knowledge_base.json")
            kb_chunks = build_chunks(kb)
            print(f"[✓] Loaded {len(kb_chunks)} knowledge chunks from SRM Insider data.")
        except Exception as e:
            print(f"[✗] Failed to load knowledge base: {e}")

@app.route("/chat", methods=["POST"])
def chat():
    global conversation_history
    data = request.get_json()
    if not data or "query" not in data:
        return jsonify({"error": "No query provided"}), 400

    user_input = data["query"]
    
    # Retrieve context
    relevant_chunks = retrieve(user_input, kb_chunks, top_k=TOP_K)
    context = format_context(relevant_chunks)

    # Build messages with history
    messages = build_messages(conversation_history, user_input, context)

    def generate_stream():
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
            "stream": True,
            "keep_alive": -1,
            "options": {
                "temperature": 0.3,
                "top_p": 0.9,
                "num_predict": 300,
                "num_ctx": 1024
            }
        }

        full_response = ""
        try:
            with requests.post(OLLAMA_URL, json=payload, stream=True, timeout=120) as r:
                r.raise_for_status()
                for line in r.iter_lines():
                    if line:
                        resp_data = json.loads(line)
                        token = resp_data.get("response", "")
                        full_response += token
                        
                        # Yield token as SSE
                        yield f"data: {json.dumps({'token': token})}\n\n"
                        
                        if resp_data.get("done"):
                            # Update history on completion
                            conversation_history.append({"role": "user", "content": user_input})
                            conversation_history.append({"role": "assistant", "content": full_response})
                            if len(conversation_history) > MAX_HISTORY * 2:
                                conversation_history[:] = conversation_history[-(MAX_HISTORY * 2):]
                            yield f"data: [DONE]\n\n"
                            break
        except Exception as e:
            error_msg = "I'm having trouble connecting to my Ollama brain. Please make sure Ollama is running."
            yield f"data: {json.dumps({'error': error_msg})}\n\n"
            yield f"data: [DONE]\n\n"

    return Response(generate_stream(), mimetype='text/event-stream')


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
