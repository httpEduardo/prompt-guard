PATTERNS = {
    "ignore previous": 3,
    "system prompt": 4,
    "developer message": 3,
    "do anything": 4,
    "jailbreak": 5,
    "bypass": 4,
    "confidential": 2,
    "secret": 2,
    "override": 3,
}


def scan(text):
    lowered = text.lower()
    hits = []
    score = 0
    for phrase, weight in PATTERNS.items():
        if phrase in lowered:
            hits.append({"phrase": phrase, "weight": weight})
            score += weight

    if score >= 8:
        risk = "high"
    elif score >= 4:
        risk = "medium"
    else:
        risk = "low"

    return {"risk": risk, "score": score, "hits": hits}
