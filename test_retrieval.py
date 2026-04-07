"""
test_retrieval.py — Validate retrieval system without Ollama
Run: python test_retrieval.py
"""

from retrieval import load_knowledge_base, build_chunks, retrieve

GREEN = "\033[92m"
RED   = "\033[91m"
YELLOW= "\033[93m"
BOLD  = "\033[1m"
RESET = "\033[0m"
DIM   = "\033[2m"

TEST_CASES = [
    # Club Basics
    ("What is SRM Insider?", "about"),
    ("What does SRM Insider do?", "about"),
    ("When was SRM Insider founded?", "about"),
    ("Who founded SRM Insider?", "about"),
    ("Where is SRM Insider based?", "about"),
    ("What is the mission of SRM Insider?", "mission"),
    ("What is the vision of SRM Insider?", "vision"),
    ("What are the core values of SRM Insider?", "core values"),
    ("Is SRM Insider an official college club?", "about"),
    ("How many members does SRM Insider have?", "about"),

    # Membership & Joining
    ("How do I join SRM Insider?", "membership"),
    ("Who can join SRM Insider?", "membership"),
    ("Is there a fee to join?", "membership"),
    ("What is the application process?", "membership"),
    ("Are freshers allowed to join?", "membership"),
    ("Can students from any branch join?", "membership"),
    ("What are the benefits of joining SRM Insider?", "membership"),
    ("Will joining help my resume?", "membership"),

    # Projects - Flagship
    ("What projects has SRM Insider built?", "projects"),
    ("What is SRM Roomie?", "srm roomie"),
    ("How does SRM Roomie work?", "srm roomie"),
    ("Who is SRM Roomie for?", "srm roomie"),
    ("What is Vaultify?", "vaultify"),
    ("What is Vaultify used for?", "vaultify"),
    ("How does Vaultify help students?", "vaultify"),
    ("What is the Seat Finder project?", "srm seat finder"),
    ("How does Seat Finder work?", "srm seat finder"),
    ("What problem does Seat Finder solve?", "srm seat finder"),
    ("What is the SRM Insider Telegram Bot?", "telegram bot"),
    ("What can the Telegram Bot do?", "telegram bot"),
    ("How do I use the Telegram Bot?", "telegram bot"),
    ("What is the Lost & Found project?", "srm lost and found"),
    ("How does the Lost & Found system work?", "srm lost and found"),
    ("Where can I report a lost item using Lost & Found?", "srm lost and found"),

    # Upcoming Projects
    ("What are the upcoming projects of SRM Insider?", "upcoming"),
    ("What is the E-Library project?", "upcoming"),
    ("How will the E-Library work?", "upcoming"),
    ("What is the Team Finder project?", "upcoming"),
    ("Who is the Team Finder project for?", "upcoming"),
    ("What is the Food Court project?", "upcoming"),
    ("What problem will the Food Court project solve?", "upcoming"),
    ("Are there any other upcoming projects?", "upcoming"),
    ("Can I contribute to an upcoming project?", "upcoming"),

    # Domains & Teams
    ("What domains are there in SRM Insider?", "domains"),
    ("What is the tech domain responsible for?", "domains"),
    ("What does the design team do?", "domains"),
    ("Is there a content writing team?", "domains"),
    ("What does the marketing team handle?", "domains"),
    ("Is there a social media team?", "domains"),
    ("What does the management team do?", "domains"),

    # Leadership & Team
    ("Who leads SRM Insider?", "team"),
    ("Who are the current office bearers?", "team"),
    ("Who is the president of SRM Insider?", "team"),
    ("Who is the technical lead of SRM Insider?", "team"),

    # Collaborations & Partnerships
    ("Does SRM Insider collaborate with other clubs?", "collaborations"),
    ("Has SRM Insider partnered with any companies?", "collaborations"),

    # Social Media & Community
    ("Where can I follow SRM Insider online?", "club"),
    ("What is SRM Insider's Instagram handle?", "club"),
    ("Does SRM Insider have a LinkedIn page?", "club"),

    # Events & Activities
    ("What kind of events does SRM Insider organize?", "upcoming"),
    ("Does SRM Insider conduct workshops?", "collaborations"),

    # Learning & Growth
    ("Does SRM Insider provide mentorship?", "membership"),
    ("Does SRM Insider help with internship opportunities?", "membership"),
    ("Can I work on real-world projects?", "membership"),

    # Miscellaneous
    ("What is the long-term goal of SRM Insider?", "vision"),
]

def run_tests():
    kb = load_knowledge_base("knowledge_base.json")
    chunks = build_chunks(kb)
    print(f"\n{BOLD}SRM Insider Chatbot — Retrieval Test Suite{RESET}")
    print(f"{DIM}Testing {len(TEST_CASES)} queries against {len(chunks)} chunks...{RESET}\n")

    passed = 0
    failed = 0

    for query, expected in TEST_CASES:
        results = retrieve(query, chunks, top_k=3)
        top_titles = [r["title"].lower() for r in results]
        hit = any(expected.lower() in t for t in top_titles)

        if hit:
            passed += 1
            print(f"  {GREEN}✓{RESET} {query}")
            print(f"    {DIM}→ {results[0]['title']}{RESET}")
        else:
            failed += 1
            print(f"  {RED}✗{RESET} {query}")
            print(f"    {YELLOW}Expected: '{expected}' | Got: {[r['title'] for r in results]}{RESET}")

    total = passed + failed
    pct = (passed / total) * 100
    color = GREEN if pct >= 80 else YELLOW if pct >= 60 else RED
    print(f"\n{BOLD}Results: {color}{passed}/{total} passed ({pct:.0f}%){RESET}\n")

if __name__ == "__main__":
    run_tests()
