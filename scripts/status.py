#!/usr/bin/env python3
"""Link every built lesson in curriculum.md to its lesplan.md.

Run after adding lessons: python3 tooling/projects/informatica/scripts/status.py
A lesson counts as built when its folder holds slides.md. In curriculum.md a built
lesson's title becomes a link; a lesson without a link is still to be made.
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
path = ROOT / "curriculum.md"
text = path.read_text(encoding="utf-8")
built = {}
for slides in sorted((ROOT / "lessen").rglob("slides.md")):
    if "node_modules" in slides.parts:
        continue
    folder = slides.parent
    built[folder.name.split("-")[0]] = folder.relative_to(ROOT).as_posix() + "/lesplan.md"

out = []
changed = 0
for line in text.split("\n"):
    m = re.match(r"^\| ([A-Z]{1,2}\d?\.\d+) \| (.+?) \|(.*)$", line)
    if m and m.group(1) in built:
        code, title, rest = m.groups()
        title = re.sub(r"^\[(.*)\]\(.*\)$", r"\1", title)
        new = f"| {code} | [{title}]({built[code]}) |{rest}"
        changed += new != line
        line = new
    out.append(line)
path.write_text("\n".join(out), encoding="utf-8")
print(f"{len(built)} lessen gebouwd, {changed} regel(s) bijgewerkt")
