# Brief: a page per visualisation (verkennen.json)

Goal: every visualisation in the lessons also gets its own page on informatica.cashil.dev (`/vis/<code>/<slug>/`), so students can open it without the slides, play with it, and really grasp the idea. The site builds those pages from one file per lesson: `verkennen.json`. Your job is to write that file for each lesson in your group.

## Read first

1. `AGENTS.md` (this project): language rule (everything students see is Dutch), the lesson layout.
2. The format: the header comment of `scripts/vis-data.mjs`.
3. The exemplar: `lessen/B-grondslagen/B1-algoritmen/B1.3-binair-zoeken/verkennen.json`. Match its depth and tone.
4. How the page works: `scripts/vis/Verkenner.vue`. The component sits on a 960px wide "slide" stage. If the slide sets `clicks:`, the page shows step controls (Vorige, Volgende, a slider, Speel af) and the component gets `$clicks` exactly as in the deck. `instellingen` adds a "Probeer zelf" form that changes props and remounts the component.

## Per lesson

1. Read `lesplan.md` (the goal, the one discovery, the misconceptions and what wrong answers mean) and `slides.md` (where each component is used, with which props and `clicks:`).
2. Read the source of every component the slides use: the lesson's `components/*.vue` and, for addon components (`CodeSpoor`, `GeheugenSpoor`, `LijstSpoor`, `ObjectSpoor`, `Vangnet`, `Voorspel`), the slide's props. Know exactly what it shows at each step and what each prop does.
3. Decide which ones get a page. **Yes**: anything that shows or lets you explore the lesson's idea: simulations, step-by-step traces (also `CodeSpoor` and friends when the trace teaches something), interactive demos, diagrams that change with input. **No**: planning boards, milestones, rubrics, checklists, `Route`, timers, quiz-only components, decorative pictures, and anything that only makes sense with the teacher talking over it. A lesson with nothing worth a page gets `[]` (write the file anyway, so we know it was looked at).
4. If one component appears on several slides with different props, pick the slide that teaches most (`"dia": <slide number, 1-based, counting the first slide after the headmatter as 1>`), or make one entry per use when each shows something different (each with its own slug). The page uses that slide's props, its `<script setup>` data and its `clicks:`.
5. Write the entry.

## The text (Dutch, for havo/vwo students of 15 to 17)

Write for a student alone at home who missed the lesson. Plain spoken Dutch, short sentences, "je". Only use a term the lesson itself introduces. No teacher talk ("de klas", "wisbordje", "ik klik").

- `titel`: at most about 8 words; what you can explore ("Binair zoeken, stap voor stap"). It may be a question.
- `intro` (2 to 4 sentences): what you see on the screen and what to do first. Name the controls by their label (**Volgende**, the component's own buttons).
- `opdrachten` (2 to 5): things to try that lead to the discovery. Good kinds: predict, then check ("Voorspel eerst… klik daarna…"); change a setting and compare; find the edge case where it breaks; explain why. Each `antwoord` says what the student should see or conclude, with the real numbers. **Work out every number from the component's code and props; never guess.** If you can't be sure, change the question.
- `kern` (1 or 2 sentences): the one idea, in words a student could repeat in a test.
- Markdown is allowed (`**bold**`, `` `code` ``). No links.

## Settings (`instellingen`) and steps

- Only add a setting when changing that prop teaches something, and the component handles every value you allow. Check the code: sorted input, lengths that fit 960px, ranges, division by zero, values the component assumes (e.g. a prop it indexes into). Set `min`/`max`/`stap` to keep it safe; lists take `max` as their maximum length. For a fixed set of values use `"opties": [...]`.
- Allowed prop types: number, string, boolean, a list of numbers or strings. Never expose an object or a list of objects.
- `label` in Dutch for students; `uitleg` one short line (what to fill in).
- When the number of steps depends on the settings, set `stappenMax` to the largest number of steps any allowed value can need (extra steps simply show the end state).
- Only set `stappen` when the slide's `clicks:` is missing or wrong for this component on its own (watch the `at` prop: some components start counting at click `at`).
- Use `props` only to fix or improve the example (e.g. a slide that passes `$clicks`-based props you'd rather freeze). Props from the slide are used automatically.

## Check your work

- `node scripts/vis-test.mjs <codes, comma separated>` builds your lessons' pages in a private folder and opens each one in Chromium at step 0, at the last step, and once with every setting changed. Fix every `FOUT`. Several agents run it at once; that's fine.
- Look at the screenshots it writes to `dist/vis-test/shots/<code>_<slug>_0.png`, `_eind.png` and `_zelf.png`, at least one per lesson and every one with settings. Is the picture what your text says? Does something overflow or overlap?
- `python3 scripts/check_lessen.py` must pass.

## Rules

- Write only `verkennen.json` files in your own lessons. Don't change components, slides or scripts: if a component breaks on its own page or needs a change to be explorable, leave it out and report it.
- Don't commit, don't build the site, don't deploy.
- No real student names or data.

## Report back

Per lesson, briefly: which components got a page and which were left out (one-word reason). Then:

1. Components that break or look wrong on their own page, with the error.
2. **3D candidates**: visualisations where a 3D version (Three.js) would genuinely help understanding, not just look nicer, for example physical things (the parts of a computer, a hard disk, a network of machines, a circuit board) or ideas with real depth (layers, stacks, a 3D grid). One line each: lesson, component, why 3D helps.
