# Brief: new visualisations for concepts that have none

Goal (Casper, 12 December 2026): the pages on `/visualisaties/` together explain every concept in the Dutch informatica curriculum, each on its own, for a student who has had none of the other lessons. Teachers mix domains in any order. You get a list of missing concepts; build a page for each one.

Read first: `AGENTS.md` (this project), `briefs/verkennen.md` (how a page's text is written: all its rules apply to your pages too), `briefs/natuurlijk-nederlands.md` and `briefs/taal.md` (Dutch for students), and the header of `scripts/vis-data.mjs` (the `verkennen.json` format).

## Two kinds of work

1. **An existing component without a page.** Add an entry to that lesson's `verkennen.json` with `dia` pointing at the slide that uses it. Write the text per `briefs/verkennen.md`.
2. **A new component.** Put a new `.vue` in the lesson's `components/` folder (the lesson that teaches the concept, or comes closest) and add a page for it to that lesson's `verkennen.json` with `"stappen": N` and without `dia`. Do not add it to `slides.md`.

## Rules for a new component

- Copy the structure of a good existing one: `addon/components/LagenReis.vue` (steps with its own sentence per step), `lessen/B-grondslagen/B1-algoritmen/B1.3-binair-zoeken/components/BinairSpoor.vue`, or an interactive one such as `ZoekDemo.vue`.
- Vue 3 `<script setup lang="ts">`, a doc comment at the top (what it shows, how to use it on a slide). The step comes from `useSlideContext().$clicks` (import from `@slidev/client`), and the picture is a pure function of the step. It must also work on a slide later.
- **It narrates itself:** a Dutch sentence per step under or inside the picture, so the page needs no `onderschriften`. The sentence says what just happened and why it matters, in plain words.
- Interactive parts (buttons, sliders, typing) are welcome when the student learns by trying: give clear feedback on what they did.
- If anything runs on a timer, divide its delays by the speed the page sets: `const snelheid = inject<Ref<number>>(Symbol.for('vis-snelheid'), ref(1))`. CSS transitions are sped up automatically.
- Respect reduced motion (no motion needed to understand the end state). Clean up timers on unmount.
- Styles scoped, using the theme's CSS variables as other components do; no external fonts or images; it must fit the page width (about 900 px) without overflow and stay readable on a phone.
- No new npm packages. Three.js is available, but only use 3D when depth really explains something.
- Numbers shown must be right: compute them in the component; don't type them by hand.
- Text is Dutch, natural, no references to other lessons or "de les", no teacher voice ("ik").

## Checks (run for your lessons; all must pass)

- `node scripts/vis-test.mjs <codes> --stil --kiek 1,3` → 0 problems; look at the screenshots of each new page (copy them to your own folder first, because other agents share `dist/vis-test/shots/` and may wipe it).
- `python3 scripts/check_lessen.py` → nothing reported for your lessons.
- Do not commit, build the site or deploy. Touch only the lessons in your list.

## Report back

1. Per concept: the lesson, page slug, component (new or existing), steps, and one line on what the student sees.
2. Concepts you skipped and why.
3. Anything you are unsure is correct.
