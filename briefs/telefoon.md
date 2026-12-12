# Brief: visualisations that work on a phone

Every visualisation on /visualisaties/ must be readable and fully usable on a phone (375px wide, touch). The deck must look exactly as before.

## How the stage works now

`scripts/vis/Verkenner.vue` shows the component on a stage:

- **Wide screen:** the stage is a 960px slide, scaled to the column, as before.
- **Narrow screen:** the stage gets narrower instead of smaller. On a 375px phone it is about 475px wide, at 70% scale, so 24px slide text is about 17px on the screen.
- **Content that can't get that narrow:** the stage widens to what the content needs, then scales down. The text gets small, and `vis-test` reports that.

The stage is a CSS container named `dia`. In the deck, slides are always about 980px wide and there is no `dia` container, so rules inside `@container dia (…)` only ever apply on /visualisaties/.

Components that compute geometry in script (SVG coordinates, absolute positions) can read the stage width:

```ts
import { inject, ref, type Ref } from 'vue'
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960)) // 960 in the deck
```

## The target, per component

At a stage width of 475px:

1. **Fits:** nothing sticks out of the stage.
2. **Readable:** no text below 16px in slide pixels, which is 11px on the phone. The usual sizes are 24px body and 18px captions. SVG text counts at its scaled size.
3. **Touch:** everything you can tap is at least 24×24px on the phone, which is about 34px in slide pixels.
   - Dragging uses pointer events (`pointerdown`/`pointermove`/`pointerup`, not mouse events) with `touch-action: none` on the draggable element only.
   - Nothing depends on hover alone: what hover shows, a tap must show too.
   - 3D canvases: orbit and zoom must work with one and two fingers.
4. **Same content:** the student sees the same things in the same order. Change the layout, not the lesson.

## How to get there (pick what fits the component)

- **Rows and grids:** `flex-wrap: wrap`, or `grid-template-columns: repeat(auto-fit, minmax(…, 1fr))`.
- **Side-by-side panels:** stack them under each other in `@container dia (max-width: 700px) { … }`.
- **Rows of cells** (arrays, bits, tables):
  - make the cells smaller in the container query, but keep the text ≥16px;
  - or wrap the row onto two lines, keeping indices with their cells.
- **SVG with a viewBox:** `width: 100%; height: auto` is fine if its text stays ≥16px after scaling. If it doesn't, either:
  - give the SVG a narrow layout: a different viewBox, positions from `breedte`, or labels moved under the drawing;
  - or make the SVG text larger only in the narrow layout.
- **Fixed pixel widths** (`width: 848px`, `width="848"`): use `max-width: 100%` or `width: 100%`, but only where that doesn't change the deck at 960px.
- **Absolute layouts** (`left: 412px`): compute the positions from `breedte`, or switch to flex or grid inside the container query.
- **Tables:** let long cells wrap, and shorten padding in the container query. If a table really is too wide, stack each row as a small card in the narrow layout.

Don't change the deck. Every change is either:

- inside `@container dia (max-width: …)`;
- or neutral at 960px (for example `max-width: 100%` on something that already fits);
- or driven by `breedte`, with 960 giving the old geometry.

Keep the existing colour rules (see `briefs/toegankelijkheid.md`): no opacity for dimming, and the muted colour is `#625F55`.

## Checks

- `node scripts/vis-test.mjs <codes> --stil`: the desktop checks plus a phone run at 375px for every visualisation, at step 0 and at the last step. Phone problems start with `telefoon`:
  - `dia moet NNNpx breed, schaal …`: the content needs more than about 475px. The report names the elements that stick out.
  - `tekst N px`: text smaller than 11px on the phone.
  - `tikdoel`: something tappable smaller than 24×24px.
  - `de pagina schuift`: the page itself scrolls sideways.
- **Middle steps:** `--kiek 2,5` also screenshots steps 2 and 5. The phone screenshots are `dist/vis-test/shots/<code>_<slug>_telefoon_<step>.png`. Look at a few of them, especially for components you restructured. The stage keeps the widest width any step needed, so check that a middle step doesn't widen it.
- **The deck is unchanged:** run `node scripts/kiek.mjs <code>` on a few lessons whose components you changed most. It must report no new problems, and the slides must look the same.
- `python3 scripts/check_lessen.py` must stay clean.

## Report

- **The domains you did, with the counts:**
  - the number of visualisations;
  - how many pass the phone check;
  - which still fail, and why.
- **Per component, one line on how it adapts:** for example "array cells shrink to 40px and the row wraps after 8" or "two panels stack".
- **Anything you think is wrong in the check itself.**

Don't commit; the main session reviews and commits.
