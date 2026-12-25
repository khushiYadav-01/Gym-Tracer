"""Build data/library.json, the exercise list offered when adding an exercise.

Source: the public-domain free-exercise-db project
(https://github.com/yuhonas/free-exercise-db). Run from the project folder:

    python tools/build_library.py

Only the fields the site searches and draws are kept, so the file stays small.
The step-by-step instructions are fetched for one exercise when it is picked.
"""
import json
import urllib.request
from pathlib import Path

SOURCE = "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/dist/exercises.json"
OUT = Path(__file__).resolve().parent.parent / "data" / "library.json"

# Their muscle names -> the keys used in js/muscles.js
MUSCLES = {
    "abdominals": "abs", "abductors": "abductors", "adductors": "adductors",
    "biceps": "biceps", "calves": "calves", "chest": "chest", "forearms": "forearms",
    "glutes": "glutes", "hamstrings": "hamstrings", "lats": "lats",
    "lower back": "lowerBack", "middle back": "midBack", "neck": "neck",
    "quadriceps": "quads", "shoulders": "shoulders", "traps": "traps", "triceps": "triceps",
}


def guess_type(ex):
    """How the exercise is logged: weight x reps, reps only, or timed."""
    if ex["category"] in ("stretching", "cardio"):
        return "time"
    if ex["equipment"] in ("body only", "foam roll", "exercise ball", None):
        return "reps"
    return "weight"


def main():
    with urllib.request.urlopen(SOURCE, timeout=120) as response:
        exercises = json.load(response)
    rows = []
    for ex in exercises:
        if len(ex["images"]) < 2:  # the demo needs a start and an end photo
            continue
        target = [MUSCLES[m] for m in ex["primaryMuscles"]]
        assist = [MUSCLES[m] for m in ex["secondaryMuscles"] if MUSCLES[m] not in target]
        rows.append({
            "id": ex["id"], "name": ex["name"], "t": target, "a": assist,
            "type": guess_type(ex), "eq": ex["equipment"] or "",
        })
    rows.sort(key=lambda r: r["name"].lower())
    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(json.dumps(rows, separators=(",", ":"), ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"{len(rows)} exercises -> {OUT} ({OUT.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
