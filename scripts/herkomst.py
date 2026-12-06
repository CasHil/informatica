#!/usr/bin/env python3
"""Set or show the "Gemaakt door" row in the header table of lesson plans.

Every lesplan.md records which Claude model built the lesson and which one
reviewed it, e.g. "gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5".

  python3 scripts/herkomst.py                      list all lessons with their row
  python3 scripts/herkomst.py B1.8 B1.9 --gebouwd "Claude Sonnet 5.5"
  python3 scripts/herkomst.py B1.8 --nagekeken "Claude Sonnet 5.5"

Only the part you pass changes; the row is added after "Duur" when missing.
"""
import argparse
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ROW_RE = re.compile(r"^\| \*\*Gemaakt door\*\* \| (.*) \|$", re.M)


def lesplannen():
    for p in sorted((ROOT / "lessen").glob("*/*/*/lesplan.md")):
        yield p.parent.name.split("-")[0], p


def parse(value: str) -> dict:
    out = {}
    for part in value.split(";"):
        if ":" in part:
            k, v = part.split(":", 1)
            out[k.strip()] = v.strip()
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("codes", nargs="*")
    ap.add_argument("--gebouwd")
    ap.add_argument("--nagekeken")
    a = ap.parse_args()
    for code, path in lesplannen():
        text = path.read_text(encoding="utf-8")
        m = ROW_RE.search(text)
        if not (a.gebouwd or a.nagekeken):
            if not a.codes or code in a.codes:
                print(f"{code:8} {m.group(1) if m else '(geen)'}")
            continue
        if code not in a.codes:
            continue
        vals = parse(m.group(1)) if m else {}
        if a.gebouwd:
            vals["gebouwd"] = a.gebouwd
        if a.nagekeken:
            vals["nagekeken"] = a.nagekeken
        vals.setdefault("nagekeken", "nog niet")
        row = f"| **Gemaakt door** | gebouwd: {vals.get('gebouwd', 'onbekend')}; nagekeken: {vals['nagekeken']} |"
        if m:
            text = text[: m.start()] + row + text[m.end():]
        else:
            text = re.sub(r"^(\| \*\*Duur\*\* \|.*\|)$", lambda d: d.group(1) + "\n" + row, text, count=1, flags=re.M)
        path.write_text(text, encoding="utf-8")


if __name__ == "__main__":
    main()
