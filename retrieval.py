"""
retrieval.py — SRM Insider Knowledge Retrieval System
Chunks the knowledge base into searchable documents and ranks them by relevance.
"""

import json
import re
from pathlib import Path


def load_knowledge_base(path: str = "knowledge_base.json") -> dict:
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def build_chunks(kb: dict) -> list[dict]:
    """Convert structured knowledge base into flat searchable text chunks."""
    chunks = []

    # About
    chunks.append({
        "id": "about",
        "title": "About SRM Insider",
        "text": kb["about"],
        "tags": ["about", "what is", "srm insider", "club", "overview", "who"]
    })

    # Mission
    mission_text = "SRM Insider's Mission: " + " | ".join(kb["mission"])
    chunks.append({
        "id": "mission",
        "title": "Mission",
        "text": mission_text,
        "tags": ["mission", "goal", "purpose", "why", "aim"]
    })

    # Vision
    chunks.append({
        "id": "vision",
        "title": "Vision",
        "text": "SRM Insider's Vision: " + kb["vision"],
        "tags": ["vision", "future", "long-term", "expand", "goal", "plan"]
    })

    # Core values
    values_text = "Core Values of SRM Insider: " + " | ".join(
        f"{v['value']}: {v['description']}" for v in kb["core_values"]
    )
    chunks.append({
        "id": "core_values",
        "title": "Core Values",
        "text": values_text,
        "tags": ["values", "culture", "principles", "belief", "ethos"]
    })

    # Each project individually
    for proj in kb["projects"]:
        features = ", ".join(proj.get("features", []))
        text = (
            f"Project: {proj['name']}. "
            f"Description: {proj['description']} "
            f"Purpose: {proj['purpose']} "
            f"Features: {features}. "
            f"Link: {proj['link']}"
        )
        chunks.append({
            "id": f"project_{proj['name'].lower().replace(' ', '_')}",
            "title": proj["name"],
            "text": text,
            "tags": ["project", proj["name"].lower(), "tool", "app", "platform", "built", "made"]
        })

    # All projects summary
    all_projects_text = "SRM Insider has built the following projects: " + " | ".join(
        f"{p['name']}: {p['description']}" for p in kb["projects"]
    )
    chunks.append({
        "id": "projects_summary",
        "title": "All Projects",
        "text": all_projects_text,
        "tags": ["projects", "all", "list", "tools", "applications", "what has", "built", "created"]
    })

    # Upcoming projects
    upcoming_text = "Upcoming SRM Insider Initiatives: " + " | ".join(
        f"{p['name']}: {p['description']}" for p in kb["upcoming_projects"]
    )
    chunks.append({
        "id": "upcoming",
        "title": "Upcoming Projects",
        "text": upcoming_text,
        "tags": ["upcoming", "future", "plans", "future plans", "next", "planned", "coming", "soon", "new", "initiatives", "what is next", "whats next"]
    })

    # Domains
    domains_text = "Domains / Focus Areas in SRM Insider: " + " | ".join(
        f"{d['name']}: {d['description']}" for d in kb["domains"]
    )
    chunks.append({
        "id": "domains",
        "title": "Domains",
        "text": domains_text,
        "tags": ["domain", "team", "area", "focus", "department", "tech", "design", "marketing", "operations", "content"]
    })

    # Team
    president = kb["team"]["president"]
    core = ", ".join(m["name"] for m in kb["team"]["core_team"])
    team_text = (
        f"SRM Insider Team. Founder & President: {president['name']} (Year: {president['year']}, LinkedIn: {president['linkedin']}). "
        f"Core Team Members: {core}. "
        f"Domain Teams: " + ", ".join(t["name"] for t in kb["team"]["domain_teams"])
    )
    chunks.append({
        "id": "team",
        "title": "Team & Leadership",
        "text": team_text,
        "tags": ["team", "founder", "founded", "president", "member", "who runs", "leadership", "anuj", "core", "who started", "started by", "created by"]
    })

    # Membership
    selection = " → ".join(kb["membership"]["selection_process"])
    benefits = ", ".join(kb["membership"]["benefits"])
    membership_text = (
        f"SRM Insider Membership. "
        f"Eligibility: {kb['membership']['eligibility']} "
        f"Selection Process: {selection}. "
        f"Benefits: {benefits}."
    )
    chunks.append({
        "id": "membership",
        "title": "Membership",
        "text": membership_text,
        "tags": ["join", "membership", "apply", "eligibility", "how to join", "selection", "benefit", "recruit"]
    })

    # Collaborations
    collab_text = (
        f"SRM Insider Collaborations. Existing: {kb['collaborations']['existing']} "
        f"Open to: " + " | ".join(kb["collaborations"]["open_to"])
    )
    chunks.append({
        "id": "collaborations",
        "title": "Collaborations",
        "text": collab_text,
        "tags": ["collaboration", "collaborations", "partner", "partnerships", "sponsor", "workshop", "event", "d2d", "inter-club", "work with", "join forces"]
    })

    # Social / Contact
    chunks.append({
        "id": "contact",
        "title": "Social Media & Contact",
        "text": (
            f"SRM Insider Social Media. "
            f"Instagram: {kb['club']['social']['instagram']}. "
            f"LinkedIn: {kb['club']['social']['linkedin']}. "
            f"Reach: {kb['club']['reach']}. "
            f"Over {kb['club']['interested_members']} have shown interest in joining."
        ),
        "tags": ["contact", "instagram", "linkedin", "social", "follow", "reach", "handle"]
    })

    return chunks


def tokenize(text: str) -> set[str]:
    """Lowercase and split into word tokens, ignoring punctuation."""
    return set(re.findall(r'\b\w+\b', text.lower()))


def score_chunk(query_tokens: set[str], chunk: dict) -> float:
    """Score a chunk based on keyword overlap with query."""
    # Tag bonus
    tag_tokens = set(" ".join(chunk["tags"]).split())
    tag_score = len(query_tokens & tag_tokens) * 2.5

    # Title bonus
    title_tokens = tokenize(chunk["title"])
    title_score = len(query_tokens & title_tokens) * 2.0

    # Body overlap
    body_tokens = tokenize(chunk["text"])
    body_score = len(query_tokens & body_tokens) * 1.0

    return tag_score + title_score + body_score


def retrieve(query: str, chunks: list[dict], top_k: int = 3) -> list[dict]:
    """Return the top_k most relevant chunks for a given query."""
    query_tokens = tokenize(query)
    scored = [(score_chunk(query_tokens, chunk), chunk) for chunk in chunks]
    scored.sort(key=lambda x: x[0], reverse=True)

    # Only return chunks with some overlap
    results = [chunk for score, chunk in scored if score > 0]
    return results[:top_k]


if __name__ == "__main__":
    kb = load_knowledge_base()
    chunks = build_chunks(kb)
    print(f"[✓] Built {len(chunks)} knowledge chunks.")

    # Quick test
    test_queries = [
        "What is SRM Roomie?",
        "How do I join SRM Insider?",
        "What projects has the club built?",
        "Who founded SRM Insider?",
        "What are upcoming plans?",
    ]
    for q in test_queries:
        results = retrieve(q, chunks, top_k=2)
        print(f"\nQ: {q}")
        for r in results:
            print(f"  → [{r['title']}]: {r['text'][:120]}...")
