#!/usr/bin/env python3
"""List every `nakijken:` note (a claim written from memory, not yet checked against a source).

    python3 scripts/nakijken.py                  # count per domain
    python3 scripts/nakijken.py --json out.json  # every note with lesson, file, line and full line text
    python3 scripts/nakijken.py --domein Q       # only lessons whose code starts with Q

The fact check (feitencheck/BRIEF.md) works from the JSON. Match notes by their text, not by
line number: lessons keep changing.
"""
import argparse
import collections
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
# "Let op bij het nakijken:" (marking work) and a quoted "nakijken:" are not notes; same rule as site.mjs.
# In Q4.2 students learn to write "nakijken:" themselves: its notes are the exercise, not claims.
OEFENING = {"Q4.2"}
NOTE = re.compile(r"(?<!het )(?<!kan )(?<![\"'“‘])\bnakijken:")


def notes(domein=None):
    for f in sorted(ROOT.glob("lessen/**/*.md")):
        if "node_modules" in f.parts or f.name.startswith("."):
            continue
        code = f.parent.name.split("-")[0]
        if code in OEFENING:
            continue
        if domein and not re.match(rf"{re.escape(domein)}[\d.]", code):
            continue
        for i, line in enumerate(f.read_text(encoding="utf-8").splitlines(), 1):
            if NOTE.search(line):
                yield {"id": f"{code}/{f.name}:{i}", "code": code, "file": f.relative_to(ROOT).as_posix(), "line": i, "text": line.strip()}


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--json")
    p.add_argument("--domein")
    a = p.parse_args()
    lijst = list(notes(a.domein))
    if a.json:
        pathlib.Path(a.json).write_text(json.dumps(lijst, ensure_ascii=False, indent=1), encoding="utf-8")
    per = collections.Counter(re.match(r"[A-Z]+", n["code"]).group(0) for n in lijst)
    print(f"{len(lijst)} notes in {len({n['code'] for n in lijst})} lessons: " + ", ".join(f"{k} {v}" for k, v in sorted(per.items())))


if __name__ == "__main__":
    main()
