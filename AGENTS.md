# Agent Guidelines: Informatica havo/vwo

A complete, ready-to-teach Dutch computer science (informatica) curriculum for havo and vwo: one Slidev deck, lesson plan, worksheet and answer key per lesson. Casper is a qualified informatica teacher; these are his lessons.

## Language rule

- Talk to Casper in English.
- Everything a teacher or student sees is **Dutch**: slides, speaker notes, lesson plans, worksheets, answers, `curriculum.md`, `lesmodel.md`, component labels. Code identifiers in lesson code are Dutch too (`laag`, `hoog`, `lijst`).
- This file and scripts are English.

## Read first

1. [`lesmodel.md`](lesmodel.md): the lesson model. Six principles of explicit instruction plus 3Blue1Brown-style discovery, the fixed lesson-plan headings and the reviewer checklist. **Every lesson follows it.**
2. [`curriculum.md`](curriculum.md): the map of all 254 lessons with codes, eindtermen, level (havo/vwo) and status. Sources and open questions are at the top.
3. The exemplar: [`lessen/B-grondslagen/B1-algoritmen/B1.3-binair-zoeken/`](lessen/B-grondslagen/B1-algoritmen/B1.3-binair-zoeken/lesplan.md). Copy its structure, depth and tone.
4. [`bronnen.md`](bronnen.md): external materials (Informatica Unplugged, keuzethema modules via ieni.org) linked to lessons. When a lesson covers the same idea, mention the werkvorm under "Materiaal"; never copy their files into the repo.

## Layout

| Path | What |
| --- | --- |
| `curriculum.md`, `lesmodel.md` | Map and lesson model |
| `lessen/<domein>/<unit>/<code>-<naam>/` | One lesson: `slides.md`, `lesplan.md`, `werkblad.md`, `antwoorden.md`, `verkennen.json` (its visualisation pages, see Public site), optional `components/` |
| `lessen/<domein>/domein.md` | The opening of a domain page: introduction, "Voor je begint" (what a teacher arranges first) and a text per unit |
| `toetsen/` | Test questions per domain (`B.md`), the practice tests and the figures. Read [`toetsen/AGENTS.md`](toetsen/AGENTS.md) before you write a question |
| `scripts/toets/` | Reads and checks the questions, builds `/toetsen/`, and the test maker that runs in the browser: `maker.ts`, with the question picker (`kiezer.ts`), dragging (`slepen.ts`) and the choices without a page (`keuze.ts`) |
| `eindtermen.json` | Every eindterm in SLO's own words with the SLO page it comes from. Never paraphrase here; what a lesson does with an eindterm goes in its lesson plan header, between brackets |
| `scripts/eindtermen.ts` | Turns the lesson plan header into lists: eindtermen with a link to SLO, prior knowledge with a link to each lesson |
| `scripts/intro-basis.json` | Lessons and domains whose introduction still has to be written. `check_lessen.py` fails when a lesson that isn't listed has none; the list only gets shorter |
| `addon/` | Slidev addon shared by all decks: `<Keuze>` (mini-whiteboard multiple choice), `<Timer>`, `<CodeSpoor>` (run a program step by step: current line, memory boxes, output), `<GeheugenSpoor>` (the same for programs with functions: a bookmark on the calling line and a temporary frame of boxes per call), `<Voorspel>` (predict-then-reveal rows), `<LijstSpoor>` (code next to a list or text as a row of indexed boxes), `<ObjectSpoor>` (code next to objects with their attributes), `<Route>` (the milestones of a multi-lesson practicum), `<Vangnet>` (code next to tests that turn green or red), and the drawings that several lessons share, such as `<ErDiagram>`, `<Turingmachine>` and `<Waarheidstabel>`. Usage is in each file's header comment. `addon/gedeeld/`: calculations and helpers that several lessons import (3D scenes, simulations, `vind`). `addon/styles/`: CSS for every deck, plus files that single components import |
| `scripts/les.mjs` | Run, build or export one lesson with the single shared Slidev install |
| `scripts/kiek.mjs` | Screenshot every slide of a lesson and report browser errors, Vue warnings and overflow |
| `scripts/check_lessen.py` | Structure check; a step in the "Checks" CI job |
| `scripts/voorkennis.py`, `alledaags.txt`, `voorkennis-basis.json` | What a student already knows at each lesson (the Begrippen tables walked in the order of the course) and which words a lesson uses before the lesson that explains them. `check_lessen.py` fails on a new one; `voorkennis-basis.json` holds the ones explained in place |
| `scripts/site.mjs`, `site-dia.mjs`, `site.css`, `site.json` | The public site (informatica.cashil.dev): domain and lesson pages, worksheet PDFs and all decks in `dist/site/` |
| `scripts/vis-data.mjs`, `vis-bouw.mjs`, `vis/` | The visualisation pages (`/visualisaties/`): read `verkennen.json` and the slides, bundle every component with Vite, and the explorer (`vis/Verkenner.vue`) with step controls, 'Probeer zelf' settings and full screen |
| `scripts/vis-test.mjs` | Open every visualisation page of the given lessons (`B1.3,D1.5`) in Chromium at every step and with each setting changed; reports empty renders, overflow, console errors, text over text, clipped text and controls that move between steps, screenshots in `dist/vis-test/shots/`. `--los Naam:stappen` tests one component without a page, `--stil` turns on reduced motion so animations show their end state |
| `scripts/publiceer.mjs` | Build the site from main, upload it to staging and list the pages that differ from the live site; `--promote` puts it live |
| `scripts/nakijken.py`, `feitencheck/` | List the `nakijken:` notes; the fact-check brief (`BRIEF.md`), its reports (`rapport-<domein>.jsonl`) and how to apply them (`TOEPASSEN.md`) |

Decks use Casper's brand theme from `slidev-brand/theme` (layouts `cover`, `default`, `statement`, `divider`, `end`, components `Marker`, `Stagger`, `Stat`). Read `slidev-brand/DESIGN.md`. Lesson decks differ from talk decks in four ways, on purpose:

- Brand: decks and visualisations wear the brand of the site, not the forest green of the talks (Casper, 12 December 2026). `addon/styles/merk.css` maps the theme's colour variables to white, petrol and light blue (`--c-forest` and `--c-ink` are petrol #0a3d45, `--c-forest-deep` nearly black, `--c-moss` grey-green, `--c-sage` light grey-green, `--c-cream` white, `--c-sunflower` light blue #a5d8e6, which carries petrol text), sets Gabarito for everything, and makes `<Marker>` a light blue highlight (on a dark slide light blue text). Light blue is for areas; a line, ring or legend of a line on a light background uses `--c-lijn` #1b7a99. In components use the variables, never a colour code. Code colours: `addon/setup/shiki.ts`. `check_lessen.py` fails on the old greens; never call something "groen" in a text when it is drawn in a theme colour.

- Motion budget: a lesson may animate as often as the explanation needs. The rule that stays: motion explains an order, a change or a relation, never decorates.
- Code and interactive components are allowed on slides. The 30-word limit applies to prose, not to code or a visualisation.
- A headline may be a question ("Hoe weinig vakjes kun je openen?"), because discovery starts with one.

Everything else in DESIGN.md holds: brand colours only, one idea per slide, headline of at most 10 words, lists of at most 4 items, no cards, kickers, footers or dashes.

## Run it

```bash
git clone --recurse-submodules https://github.com/CasHil/informatica && cd informatica
npm install                              # once
(cd slidev-brand/theme && npm install) # once, for gsap
npm run les -- B1.3                      # dev server for one lesson
npm run bouw -- B1.3                     # static site in dist/B1.3/
npm run pdf -- B1.3                      # PDF in dist/B1.3.pdf
npm run check                            # before every push: lessons, lint and tests, as in CI (needs pnpm)
npm run lessen                           # only the structure of the lessons
node scripts/kiek.mjs B1.3               # screenshot every slide (click 0 and last click) into dist/shots/B1.3/, report errors
```

## Public site

`npm run site` builds `dist/site/` for informatica.cashil.dev (about 6 minutes from scratch, seconds when little changed):

- `/`: the domains of `curriculum.md` (kern, keuzethema groep 1 and 2); `/domein/<letter>/`: the units and lessons of one domain; `/les/<code>/` and `/les/<code>/werkblad/`: the lesson plan and worksheet as pages, the lesson's other files, and `werkblad-<code>.pdf` (printed by Chromium from the worksheet page); `/dia/<code>/`: the deck; `/lesmodel/` (`zo-werken-de-lessen.md`: for teachers, why a lesson is built this way, with the theory: semantische golf, conceptcheckvragen, PRIMM, zone van de naaste ontwikkeling, scaffolding, flow; its figure is `scripts/lesgolf.svg`), `/lesmodel/norm/` (`lesmodel.md`), `/bronnen/`.
- Pages follow cashil.dev's DESIGN.md (white pages, with their own colour: petrol #0a3d45 opens every page with white text and white buttons, and is the text and button colour on white; the home page opens on a rubber duck, `scripts/badeend.webp`; Gabarito, self-hosted from `@fontsource-variable`). Decks keep the slidev-brand layouts in the same brand (see `addon/styles/merk.css` above). A lesson plan gets a facts card, a contents list, a timeline for the Lesverloop table and labels for `**Slide 8, 6 minuten.**`; a worksheet gets one card per opdracht and letter badges (`lesplanHtml` and `werkbladHtml` in `site.mjs`).
- It reads the lessons and never changes them. Each deck is built by `scripts/site-dia.mjs` from a temporary `.site-slides.md` next to `slides.md`, with hash routing (no redirect rules) and all JavaScript in one bundle, so all decks stay far under the 20,000-file limit of Cloudflare Pages (about 3,000 files now).
- Decks and PDFs are cached (`dist/site-cache.json`, `dist/site-pdf/`) and only rebuilt when their input changed. `--alleen B1.3,D1.5`, `--zonder-dia`, `--zonder-pdf`, `--opnieuw` and `--taken N` are for quick runs. Internal links are checked; the build fails on a broken link.
- Casper's `[open: …]` markers are left out of the pages.
- `/visualisaties/` (until 12 December 2026 `/vis/`, which redirects): every visualisation on its own page, so students can explore without the deck (Casper's goal, 12 December 2026). A lesson's `verkennen.json` lists its pages (format in the header of `scripts/vis-data.mjs`): which component and slide, a Dutch title, intro, tasks with answers in a fold-out, the core idea, and optional `instellingen` that students may change. The page runs the real lesson component; `@slidev/client` is swapped for a shim that drives `$clicks` from the explorer's step controls, and a slide's `<script setup>` data is compiled in. Lesson pages link to their visualisations ('Zelf proberen'). `check_lessen.py` validates the files; `briefs/verkennen.md` is the brief for writing them. Run `node scripts/vis-test.mjs <codes>` after changing a component or a `verkennen.json`.
- 3D: some visualisations use Three.js where depth carries the idea (`Computer3D` E1.2, `KleurKubus3D` C4.4, `Microbit3D` M1.1, `Xor3D` I2.3, `Escaperoom3D` C4.1 (a game: free play instead of steps, `?lokaal=22` fixes the room number), `Dal3D` I3.3, `LifeTijd3D` R2.2). They follow the same rules as other components (state from `$clicks`, works without the deck, respects reduced motion, cleans up on unmount); copy the structure of one of them. Use 3D only when a third dimension or a physical object explains something 2D can't.

`site.json` holds Casper's choices (7 December 2026) and the home page hook (`held`: the headline and the sentence after the lesson count): answer keys are published since 13 December 2026 (`antwoorden: true`, a third tab; `check_lessen.py` checks them for internals too), licence CC BY-NC-SA 4.0, `nakijken: markeer` (each `nakijken:` note shows as "nog niet gecontroleerd" until the fact check has removed them). Casper may not share the theme's Museo Sans Rounded, so the build swaps its files for the free Nunito (unused, since `merk.css` sets Gabarito) and fails if a Museo file or font name ends up in `dist/site/`. Worksheet PDFs are printed at the real address (`domein` in `site.json`, served from `dist/site`), so their links point to the live site.

Motion follows cashil.dev (Casper, 8 December 2026): a lesson's tab bar (Lesplan, Werkblad) works like cashil.dev's menu bar. Every lesson page holds all its parts, the inline script `TABS` in `site.mjs` switches them in place with their own URL, and the petrol pill slides 220 to 560ms on cubic-bezier(0.32, 0.72, 0, 1) (`.pil` in `site.css`). Colours change in 150ms; nothing moves on first load or with reduced motion. Decks have no slide transition (`check_lessen.py`). The header button links to Casper's Dutch portfolio, https://cashil.dev/?lang=nl. The home page lists the domains alphabetically by letter within kern, groep 1 and groep 2, with Start (S) always first.

The Cloudflare Pages project is `informatica` (https://informatica-3jf.pages.dev), live since 7 December 2026. `npm run publiceer` uploads to the `staging` branch, only from a clean main that matches origin/main, and lists every page that looks different from the live site (`dist/changes/index.html`, live next to staging; decks are left out, site-check covers them); `npm run publiceer -- --promote` then puts that same build live. `--voorbeeld` deploys a preview instead, `--droog` only builds. After the build and before any upload it runs `lint/site-check.mjs`: a dead link or a slide that sticks out of its box stops the deploy. Decks that passed before and didn't change since are skipped (`dist/dia-ok.json`, `lint/passed-decks.ts`). The 11 slides that already overflowed on 17 December 2026 are in `scripts/dia-overloop.json` with their size in px; they may not get worse, and a fixed one comes out of the file. It needs `npx wrangler login` once on the machine, and Chromium for Playwright (`npx playwright install chromium`, already there if `kiek.mjs` works). Every PR gets the cashil.dev proof in GitHub Actions (`.github/workflows/proof.yml`, the shared workflow in CasHil/cashil.dev): a preview on the Pages project as `pr-<n>`, a comment with the views that changed (main next to the PR) and a clip per criterion in the PR description. The repo is public, so Actions minutes are free. `.github/workflows/checks.yml` runs the checks, the lint ratchet, the tests and the secret scan on every PR; `mutation.yml` runs mutation testing once a week and keeps what no test catches in one issue. `site.yml` builds the site on every push to main, checks it, deploys it and keeps `dist/` in the Actions cache. Links to other sites don't count there: `links.yml` checks them every Monday and keeps the dead ones in one issue (Casper, 22 December 2026). A PR's proof starts from that build, so it only rebuilds the decks, PDFs and visualisations the PR changes; a change to the theme, the addon or `package-lock.json` rebuilds every deck, about 8 minutes. Merging a PR puts it live: `site.yml` deploys main once the site check passes, and only Casper merges PRs here. `npm run publiceer` still works from a Mac, for when Actions is down. DNS changes need Casper's go.

## Building a lesson

1. Take the next lesson from `curriculum.md`. Read the lessons before and after it so the prior knowledge is real.
2. Write the lesson plan first (goals, the one discovery, the chunks, the think-aloud lines, the checks for understanding with what wrong answers mean). Slides come last.
3. Give the lesson at least one visual that carries the idea: a click-driven animation whose state is a pure function of `$clicks` (see `BinairSpoor.vue`), or an interactive demo the teacher drives (see `ZoekDemo.vue`). Lesson-specific components go in the lesson's `components/`; move one to `addon/components/` when a second lesson needs it.
4. Run every piece of code and recompute every answer before writing it into `antwoorden.md`. Screenshot every slide state and look at it.
5. Set the lesson's status in `curriculum.md` and link its `lesplan.md`.
6. Have a reviewer go through the checklist in `lesmodel.md` against the lesson and `curriculum.md`.

## Rules

- Facts that change (eindtermen, exam rules, laws such as the AVG) come from official sources (examenblad.nl, slo.nl, rijksoverheid.nl), with source and date in `eindtermen.json`, `curriculum.md` or the lesson plan.
- No real student names or data in examples.
- Python: the course assumes Python 3.11 or newer; error messages on slides and in answers are the 3.11+ wording. A lesson that shows an error message says in its lesson plan (Materiaal) what differs on older versions.
- No code comments: change the code until it's clear without one. One may stay if it links to the docs, issue or RFC of something outside our code, is a licence header or instructs a tool. CI fails on new ones (`no-new-comments`); old ones go when you change that code. Programs for students and the headers in `addon/components/` are left alone (`.allow-comments`).
- CI: `checks.yml` (lessons, lint ratchet, tests, secrets) on every PR, `mutation.yml` (mutation testing) once a week, and `proof.yml` builds the site for the PR proof. The repo is public, so minutes are free.
- `dist/`, `node_modules/` and `.slidev/` are ignored by the root `.gitignore`.
- Scope: the SLO *Handreiking schoolexamen informatica havo/vwo* is the source of truth (Casper, 12 December 2026). No topics beyond it; see `briefs/slo-aansluiting.md`.
- WCAG 2.1 AA for every slide, page and visualisation: text contrast 4.5:1 (3:1 for large text), no dimming text with `opacity`, names for SVGs, inputs and icon buttons. `kiek.mjs` and `vis-test.mjs` report contrast failures (via `scripts/contrast.js`); colours that pass are in `briefs/toegankelijkheid.md`.
- Every visualisation works on a 375px phone. On /visualisaties/ a narrow screen gets a narrower stage (container `dia`), not a smaller one: put phone layouts in `@container dia (max-width: 700px)` blocks (they never apply in decks), or read the stage width with `inject(Symbol.for('vis-breedte'), ref(960))`. Targets: text at least 16px in slide pixels, tap targets at least 24px, no sideways page scroll. Decks must look exactly as before. `vis-test.mjs` runs the phone check too; details in `briefs/telefoon.md`.
- The explorer is one card: stage, caption, controls. Nothing in it may move between steps: the stage reserves the height of its tallest step (a hidden copy is stepped through once, see `meetStappen` in `Verkenner.vue`) and the caption box the height of its longest caption. A component keeps that working by making each step's layout a pure function of `$clicks` and putting text in the flow or in its own lane, never on top of other text (labels on 3D scenes push apart, see `KleurKubus3D`). `vis-test.mjs` fails on text over text, clipped text and moving controls.
- Navigation follows the user journeys (Casper, 13 December 2026): a teacher looking for tomorrow's lesson (the home page opens with a search over code, title, unit, domain, the "Vaste term" column of each lesson's Begrippen table and its visualisation titles), a teacher working through a domain (domain list, previous and next lesson), a teacher who wants to know why (`/lesmodel/`, linked from every lesson's timeline) and a student exploring (`/visualisaties/`, and the visualisations of a lesson as links in its panel). No buttons that only scroll the page, and no decorative arrows: list rows have none, previous and next carry a label ("Vorige les"), text buttons have no chevron. Arrows that mean something in the content (grammar rules, linked lists, Turing machine moves) stay.
- No meta text on the site: nothing that talks about the site, the visualisations or the slides themselves ("deze visualisaties laten zien…", "legt zichzelf uit"). Students and teachers only see the subject.
- Nothing internal on the site either: teachers and students never see this repository, the prompts or how the lessons were made. No file, component or folder names (downloadable materials excepted), no commands or paths, no `curriculum.md` (name the lesson code), no references to `antwoorden.md` (it isn't published), no AI or authoring notes, no Casper and no steering decisions. Say "de dia's", not "het deck". `check_lessen.py` enforces this (`interne verwijzing`) for lesson plans, worksheets, speaker notes and `verkennen.json`.

## Who made a lesson

Every `lesplan.md` header has a row `| **Gemaakt door** | gebouwd: <model>; nagekeken: <model or "nog niet"> |` (checked by `check_lessen.py`). Set it with `python3 scripts/herkomst.py <codes> --gebouwd "Claude Sonnet 5.5"` or `--nagekeken "Claude Sonnet 5.5"`; run it without options to list all lessons. Since 7 December 2026 lessons are built and reviewed with Claude Sonnet 5.5 (Casper's choice); earlier lessons say which model made them.

## Agent briefs

`briefs/` holds the briefs used for agent rounds over many lessons: `helderheid.md` (December 2026: every worksheet, lesson plan and visualisation text back to the minimum, clarity above all; the exemplar is B1.3), `taal.md` (strict Dutch copy edit, Onze Taal), `natuurlijk-nederlands.md` (checklist and brief for slides that read like natural spoken Dutch, with sources) and `didactiek.md` (bring a lesson in line with the "Didactiekronde" in `lesmodel.md`), and `herschrijven.md` (December 2026: remove everything internal and make the lesson's build-up from `zo-werken-de-lessen.md` visible: semantic wave, concept-check questions, I do/we do/you do, PRIMM)), and `misconcepties-bronnen.md` (December 2026: every misconception in a lesson plan links to research that documents it; rows without a source are removed; `check_lessen.py` enforces this, the research log is `feitencheck/misconcepties-*.jsonl`). `visualisaties-v2.md` (13 December 2026, not yet done: every visualisation opens with one question, shorter intros, settings to experiment with, a thumbnail overview; tracked as GitHub issues). `didactiek-groepen.txt` lists the lesson groups of that round, one agent per line. `voorkennis.md` (December 2026: read every lesson as a student who only had the earlier lessons; unknown words, missing steps, unclear instructions; groups in `voorkennis-groepen.txt`, every change logged in `helderheid/voorkennis-*.jsonl`).
