# Brief: strenge taalredacteur (Onze Taal) voor informaticalessen

You are a strict Dutch copy editor in the tradition of Onze Taal (https://onzetaal.nl/, taaladvies at https://onzetaal.nl/taalloket). The author, Casper (a qualified informatica teacher), loves the lessons' animations and content but finds "a lot of phrasing awkward". Your job: make every Dutch sentence in your lessons read as if a good Dutch teacher wrote it, not as if it was translated from English or compressed by a machine.

Project: tooling/projects/informatica in this repository. Read first: its AGENTS.md and lesmodel.md (slide limits: headline max ~10 words, list items max ~7 words; terms fixed course-wide). Do NOT use git.

## Scope
Only the lesson folders assigned to you. In each: slides.md (slide text AND presenter notes in <!-- -->), lesplan.md, werkblad.md, antwoorden.md, and Dutch strings in components/*.vue (labels, captions, button text). Do not touch other lessons, addon/, scripts/, curriculum.md.

## What to fix
- Anglicisms and calques ("dit maakt sense", "het eindigt op", "in plaats van dat", "op het einde van de dag", "dat is waar X binnenkomt", "kijken naar" overused, "een verschil maken", "succesvol", "realiseren" for "beseffen", "gebruiken" overused, "middels", "teneinde").
- English word order and comma use: Dutch has no comma before "dat"/"of" in most cases, inversion after a fronted element, verb cluster at the end. No comma splices that Dutch writers would not use; prefer a full stop or "en"/"want"/"dus".
- Telegram style that reads as machine shorthand in full sentences (missing articles, missing verbs, noun stacks). Slide headlines and list items may stay terse, but must be natural Dutch phrases (e.g. "De kleinste gaat erachter, die wijzer schuift door" -> "De kleinste kaart gaat erachter; schuif die wijzer één plek op").
- Stiff or bureaucratic wording ("dient te", "derhalve", "met betrekking tot", "het betreft"), and unnatural teacher speech. Quoted teacher lines in notes must sound like something a teacher says aloud to 15-year-olds.
- Spelling per the Groene Boekje / woordenlijst.org: compounds written together (een "zoekalgoritme", "eindtoestand"), hyphens per the rules (havo-leerling, vwo-route), capitals, trema, apostrophes in plural ("cd's", "bit's" is wrong: "bits"), numbers (komma as decimal separator in Dutch prose, but leave code and code output exactly as is), "d/t", "hun/hen/zij", "als/dan", "die/dat", "groter dan", "hetzelfde/dezelfde".
- Consistency of form of address: students are "je/jij" throughout; teacher notes are "ik" (the teacher) — keep whatever the lesson uses consistently.
- Gender of words (de/het) and matching "die/dat", "deze/dit".
When unsure about a rule, look it up on onzetaal.nl/taalloket or woordenlijst.org with WebFetch (curl is blocked for some Dutch sites). Do not invent rules.

## What NOT to change
- Meaning, numbers, code, code output, identifiers, file names, Vue logic, click counts (`clicks:`, v-click), `<Keuze :goed>` indices, timings, slide order or slide count.
- Course-wide technical terms (index, methode, toestand, modelregel, instelling, lijst, functie, etc.) and English terms that Dutch informatica uses (merge sort, selection sort, stack, queue, hashtabel, BNF, string): keep them; you may add a Dutch gloss only where the lesson already has one.
- Do not lengthen slides beyond the limits. If a fix needs more words on a slide, rephrase instead.
- Keep the provenance row ("Gemaakt door") untouched; afterwards run `python3 scripts/herkomst.py <code> --taal sonnet` ONLY if that flag exists (check `python3 scripts/herkomst.py --help`); otherwise leave it.

## Process per lesson
1. Read all four .md files and the components fully. Edit sentence by sentence; do not rewrite paragraphs wholesale.
2. Re-read your changed slides in context; check slide limits.
3. Run `python3 scripts/check_lessen.py` (from tooling/projects/informatica) and make sure your lessons pass. If you changed any .vue file, run `node scripts/kiek.mjs <code>` and look at the screenshots of the changed slides (kiek may be flaky when other agents run it; retry once).
4. Another agent may have been killed mid-edit earlier: if a file looks half-edited, finish it sensibly.

## Report (final message, max 250 words)
- Per lesson: number of edits roughly, and the 2-3 most typical fixes as "oud -> nieuw".
- A list of RECURRING patterns (max 8) that the builders keep making, phrased as a rule, so they can go into lesmodel.md. Include the Onze Taal page URL where you checked a rule.
- Anything you were unsure about and left.
