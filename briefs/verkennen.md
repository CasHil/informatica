# Brief: visualisation pages that explain themselves (verkennen.json)

Every visualisation in the lessons has its own page on informatica.cashil.dev (`/visualisaties/<code>/<slug>/`), built from one file per lesson: `verkennen.json`. The first round wrote those pages. Casper looked at them as a student would and found them unclear (12 December 2026). This round makes every page a **self-contained explanation of one concept**:

- A student who never had the lesson, and never had the lessons before it, understands the page. Teachers mix the domains in any order, so a page may assume nothing beyond general knowledge of a 15-year-old. Every term the page needs is explained on the page.
- The animation tells its own story: at every step the student can read what just happened and why.
- The Dutch reads naturally, as a good teacher would say it out loud.
- The title is only the topic.

## Read first

1. `AGENTS.md` in this project (language rule, layout, the `/visualisaties/` section).
2. The format: the header comment of `scripts/vis-data.mjs`. New fields: `begrippen` and `onderschriften`.
3. `briefs/natuurlijk-nederlands.md`: the checklist for natural Dutch. It applies to every word you write.
4. The example: `lessen/E-architectuur/E1-decompositie/E1.6-pakketjes-en-lagen/verkennen.json`, entry `LagenReis` (title, begrippen, intro). Its component tells the steps itself, so it needs no `onderschriften`.
5. How the page works: `scripts/vis/Verkenner.vue`. Order on the page: title and intro, "Wat je moet weten" (begrippen), the visualisation with its caption per step, the step controls and a speed control, "Probeer zelf" (settings), "Probeer dit" (opdrachten with a fold-out answer), "Waar het om gaat" (kern).

## Per page

Read the lesson's `lesplan.md` (goal, the one discovery, misconceptions), the slide that uses the component, and the component's source. Know exactly what it shows at every step. Then rewrite the entry:

- **`titel`**: the topic, as a student would look it up: "Binair zoeken", "Merge sort", "RGB-kleuren", "Het lagenmodel", "Stapel en wachtrij", "Variabelen overschrijven". At most 40 characters, no `?`, `:` or `!` (`check_lessen.py` enforces this), no "in 3D", no sentence. Two pages in one lesson get two different topics.
- **`slug`**: the title in kebab case (`binair-zoeken`), unique within the lesson.
- **`intro`** (3 to 5 sentences): first the idea itself, from scratch, in one or two plain sentences: what it is and why it matters. Then what you see on the screen, then what to do first (name the controls by their label: **Volgende**, the component's own buttons). Never refer to the lesson, a slide, "hiervoor", "zoals je weet" or another page.
- **`begrippen`** (0 to 5): every term the page uses that a student without the lesson may not know, explained from zero in one or two sentences (`{ "term": "Index", "uitleg": "Het nummer van een plek in een lijst. Python begint bij 0." }`). Leave out terms the intro or the animation already explain, and everyday words.
- **`onderschriften`**: one caption per step, **exactly `stappen + 1` entries** (step 0 is the start). Write them whenever the visualisation has steps and the component does not itself say in words what happens at each step. Step 0: what you see and what to watch. Every next step: what changed and why, in one or two sentences, with the real values from the component. Check every caption against the component code and the screenshots (see Check). Leave the field out when the component already narrates each step in a sentence (for example `CodeSpoor` with its `zeg` texts, or a component with its own text line).
- **`opdrachten`** (2 to 5): predict, then check; change a setting and compare; find the case where it breaks; explain why. They need nothing outside the page. Each `antwoord` gives what the student should see or conclude, with the real numbers: **work out every number from the component's code and props; never guess.**
- **`kern`** (1 or 2 sentences): the one idea, in words a student could repeat in a test.
- **Drop a page** when it repeats what another page in the same lesson shows better, or when it cannot be understood on its own even with begrippen and captions (it only works with a teacher talking over it). A lesson may end up with `[]`.
- Keep `component`, `dia`, `props`, `stappen`, `stappenMax` and `instellingen` unless they are wrong. Settings labels and `uitleg` follow the same language rules.

Markdown is allowed in intro, begrippen, captions, opdrachten and kern (`**bold**`, `` `code` ``). No links.

## Components

You may fix the **Dutch text students see** inside a lesson's own components (`lessen/.../components/*.vue`): labels, step sentences, button text. Fix it when it is awkward, uses teacher-only talk ("zoals in de klas", "de docent"), or refers to the lesson or a slide. The same text shows in the deck, so it must still be right there. Change only text between quotes or in the template, never code, numbers, layout or behaviour. Never touch `addon/` or `scripts/`. Report every component you changed.

## Check

- `node scripts/vis-test.mjs <codes, comma separated> --stil --kiek 1,2,3` builds your lessons' pages and opens each in Chromium. `--stil` shows the end state of animations, `--kiek` adds screenshots of those steps (`dist/vis-test/shots/<code>_<slug>_s<n>.png`, next to `_0`, `_eind` and `_zelf`). It reports a page as `FOUT` when the number of captions is wrong. Fix every `FOUT`. Look at the screenshots of every page with captions and check that each caption matches its picture.
- `python3 scripts/check_lessen.py` must report no problem in your lessons (other agents' lessons may still fail while they work).

## Rules

- Write only in your own lessons: `verkennen.json` and, for text only, the lesson's own components. Don't commit, build the site or deploy.
- No real student names or data. Everything students see is Dutch.

## Report back (in English, short)

1. Per lesson: pages kept, pages dropped (one-word reason), components whose text you changed.
2. Pages you kept that still depend too much on outside knowledge or a teacher, and what the component would need.
3. **Missing concepts**: read your domains in `curriculum.md` (the subdomains and what students must be able to do) and list the important concepts that have **no page at all** yet. One line each: domain, concept, which lesson covers it, and what a visualisation would show to make it click.
