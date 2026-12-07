# Brief: check the `nakijken:` claims

You are checking facts in Dutch informatica lessons before they go public. The lessons were written by Claude, which wrote some facts from memory and marked each one with `nakijken:` ("to check"). Your job is to check each claim against a reliable source and write a verdict. **Do not edit any lesson file.** Another agent is changing the lessons at the same time; the fixes are applied later from your report.

## Input

Run `python3 scripts/nakijken.py --json feitencheck/claims.json` in `tooling/projects/informatica`. Each entry has `id`, `code` (lesson), `file`, `line` and `text`: the whole line with the note. The claim to check is what the note after `nakijken:` points at, read together with the sentence before it (for example: "de AVG, artikel 33 ... nakijken: de artikelnummers en de 72 uur"). One line can hold several claims; check each.

Work one domain at a time (`--domein Q`), in this order: Q, M, O, F, N, L, C, E, G, H, UX, K, R, P, I, J, B, D.

## Sources

- Laws and rules: wetten.overheid.nl, eur-lex.europa.eu, autoriteitpersoonsgegevens.nl, rijksoverheid.nl. Education: examenblad.nl, slo.nl.
- Research and numbers: the original paper or publisher page (DOI, journal site), CBS, OECD, the organisation's own site. Wikipedia only to find the original source, never as the source.
- Standards and technology: RFCs (rfc-editor.org), W3C, the vendor's documentation, python.org for Python behaviour.
- If you can't open a source, say so. Never mark a claim as correct from memory.

## Output

Append one JSON object per claim, one per line, to `feitencheck/rapport-<domein>.jsonl`:

```json
{"id": "Q3.1/lesplan.md:142", "code": "Q3.1", "claim": "AVG art. 33: datalek binnen 72 uur melden", "verdict": "klopt", "correct": "", "bron": "https://eur-lex.europa.eu/eli/reg/2016/679/oj", "titel_bron": "Verordening (EU) 2016/679, art. 33", "geraadpleegd": "2026-12-08", "toelichting": "Art. 33 lid 1: zonder onredelijke vertraging en zo mogelijk uiterlijk 72 uur na kennisname."}
```

- `verdict`: `klopt` (the source confirms it exactly), `deels` (right idea, a detail is wrong or needs nuance), `klopt-niet` (wrong), `onbekend` (no reliable source found or the source couldn't be opened).
- `correct`: for `deels` and `klopt-niet`, the corrected fact in plain Dutch, as short as the original. Empty for `klopt`.
- `bron`: the URL you actually opened. `titel_bron`: what a teacher would write as the reference.
- `toelichting`: one or two Dutch sentences: what the source says. Quote briefly where the wording matters (laws).
- Keep the claims in Dutch. Use the date you looked it up.

When a domain is done, print a short count: how many `klopt`, `deels`, `klopt-niet`, `onbekend`.
