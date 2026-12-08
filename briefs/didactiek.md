# Brief: didactiekronde (Sonnet)

Casper (qualified informatica teacher) approved 24 didactic changes from his TU Delft teacher training. They are now in the lesson model. Your job: bring your assigned EXISTING lessons in line with it.

Work in the repository root you are started in; the project is tooling/projects/informatica (run its scripts from there). Do NOT use git. Other agents edit other lessons in parallel: edit only your own lesson folders.

Read first, fully:
1. lesmodel.md — especially "Wat onder welke kop staat", "Uitleg, controle en zelfstandig werken", "Lezen, uitleggen, schrijven (programmeerlessen)", "Feedback en toetsing", "Taal", the reviewer checklist and, above all, "## Didactiekronde (december 2026)": the numbered checklist you execute per lesson.
2. The worked example: lessen/B-grondslagen/B1-algoritmen/B1.3-binair-zoeken/ (lesplan, slides, werkblad, antwoorden). Match its tone and size of changes: minimal, natural Dutch, no padding.

Per lesson, execute every item of the Didactiekronde checklist. Notes:
- Item 15: only the FIRST lesson of a unit (e.g. X1.1, or the first in the unit folder) gets the overzichtsslide. Insert it as a new slide right after the opener; this shifts slide numbers, so update slide references in lesplan/notes/antwoorden. Don't add Klassenmanagement/Evaluatie.
- Item 2 retrieval from an earlier unit: pick a real earlier lesson and check its content (open its lesplan) so the question is correct. Prefer a unit that this lesson builds on (Voorkennis row).
- Item 13: Bron must be a real reference (e.g. a known misconception study you are sure of, or the course note learning/teaching-didactics.md isn't a source for content) or the word "hypothese". Never invent citations.
- Item 11: never promise content in the next lesson that isn't there; describe what the teacher does at the start of the next lesson.
- A lesson may already be partly done (a previous agent may have been killed mid-edit). Check what is already there and finish it; don't duplicate.
- Practicum/project lessons (P.x, practica) adapt items sensibly; say in the lesplan where an item doesn't apply instead of forcing it.
- Keep Dutch per lesmodel "Taal". Keep slide word limits. Never change content, code, numbers, clicks, Keuze indices or total time (item 16).

After each lesson: `python3 scripts/check_lessen.py` must pass. If you changed slides: `node scripts/kiek.mjs <code>` and look at the changed slides' screenshots (kiek can be flaky under parallel load; retry once).

Final report (max 150 words): per lesson one line (done / partial + what), items you skipped and why, anything wrong you noticed in a lesson but didn't fix.
