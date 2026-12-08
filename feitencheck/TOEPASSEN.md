# Brief: apply the fact-check reports to the lessons

The reports `feitencheck/rapport-<domein>.jsonl` (see `BRIEF.md`) say per `nakijken:` note whether the claim holds. Now fix the lessons so no checked note is left. Work one domain at a time. Read `lesmodel.md` (section "Taal") first: everything you write is Dutch, plain and short.

## Finding the note

The `id` (`Q3.1/lesplan.md:142`) names the lesson and file, but line numbers have moved since the check: the lessons were rewritten afterwards. Find the note by its text: search the file for `nakijken:` and pick the one that matches the report's `claim`. If you can't find it, skip it and list it in your summary.

## What to do per verdict

- `klopt`: remove the `nakijken: …` clause and keep the fact. Add the source where the lesson keeps its sources: in `lesplan.md` as `(bron: <titel_bron>, <bron>, geraadpleegd <geraadpleegd>)` in that line or under "Materiaal"; in `slides.md` speaker notes and in `antwoorden.md` as a short `Bron: <titel_bron>.` at the end of that line.
- `deels` and `klopt-niet`: replace the wrong part with the report's `correct`, remove the `nakijken:` clause and add the source as above. Then search the same lesson (`slides.md`, `lesplan.md`, `werkblad.md`, `antwoorden.md`, `components/*.vue`) for the same wrong number, name or date and fix it there too, so the lesson stays consistent. If the correction changes an answer or a multiple-choice option, fix the answer key and the "what a wrong answer means" text.
- `onbekend` with `toelichting` "geen feitclaim" (a grading or teaching tip, not a fact): keep the sentence, but replace the word `nakijken:` with a fitting label such as `Let op:` or `Tip:`.
- `onbekend` otherwise: leave the note as it is. It stays marked on the site.

Change nothing else. Do not touch notes that have no report entry.

## Check and commit

After each domain: `python3 scripts/check_lessen.py` must pass, `python3 scripts/nakijken.py --domein <X>` should only list the `onbekend` notes and notes without a report, and `git diff --stat` should only show lesson files of that domain. Commit as "Apply fact check to domain <X>".
