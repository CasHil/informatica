# Brief: WCAG 2.1 AA in the lesson components

Casper's requirement (12 December 2026): every slide and every `/visualisaties/` page meets WCAG 2.1 level AA. The main failure is contrast: components dim things with `opacity` (0.2 to 0.4) or use light colours, so text drops to 1.3:1 where 4.5:1 is needed.

Read first: `AGENTS.md` (this project) and the component you change. Change only styling and accessibility attributes; never what a component shows or teaches, and keep its look as close as you can.

## The rules

- **Text contrast (1.4.3):** 4.5:1 for normal text, 3:1 for large text (24px, or 18.66px bold, as rendered). This includes text that is "dimmed" to show it is done, skipped or not chosen: dimmed text must still pass.
- **Non-text contrast (1.4.11):** borders, icons and shapes that carry meaning (the edge of a button, a state marker, a line in a chart that you must see) need 3:1 against what is next to them.
- **No opacity for dimming text.** Show "done / skipped / out" with a passing muted colour plus a second cue (strikethrough, dashed border, a label, an icon), never with low opacity. `opacity: 0` to hide something, and fades during a transition, are fine.
- **Colour is not the only cue (1.4.1):** when a colour means right/wrong or on/off, add a shape, word or pattern too.
- **Names (4.1.2, 1.1.1):** an `<svg role="img">` needs `aria-label` (or a `<title>`); a decorative SVG gets `aria-hidden="true"`; every `input`, `select` and `textarea` has a `<label>` or `aria-label`; a button with only an icon has `aria-label`.

## Colours that pass (contrast ratios)

Decks and visualisations use the site's palette (`addon/styles/merk.css`). The theme variables keep their old names: `--c-forest` and `--c-ink` are black, `--c-moss` is dark grey, `--c-sage` is light grey, `--c-cream` is white and `--c-sunflower` is light blue.

| text \ background | white (cream) #ffffff | code (track) #f1f1f2 | light grey (sage) #d5d6da | light blue (sunflower) #7f95ff | black (forest, ink) #141517 |
| --- | --- | --- | --- | --- | --- |
| black (forest, ink) #141517 | 18.3 | 16.2 | 12.6 | 6.7 | **1.0** |
| dark grey (moss) #54575e | 7.2 | 6.4 | 5.0 | **2.6** | **2.5** |
| muted #66696f | 5.5 | 4.9 | **3.8** | **2.0** | **3.3** |
| red #a4262c | 7.3 | 6.4 | 5.0 | **2.6** | **2.5** |
| white (cream) #ffffff | **1.0** | **1.1** | **1.5** | **2.7** | 18.3 |
| light blue (sunflower) #7f95ff | **2.7** | **2.4** | **1.9** | **1.0** | 6.7 |

Bold numbers fail for normal text. So: dark grey, muted and red text only on white and code, and on light grey only dark grey. On light blue use black: a rule that sets a light blue background also sets `--c-moss` and `--c-muted` to `var(--c-ink)` when it holds quieter text. Light blue is a background or a marker, never text on a light background. For muted ("done") text use `var(--c-muted)`. Other background colours a component uses: compute the ratio (the formula is in `scripts/contrast.js`).

## How to check

- `node scripts/kiek.mjs <code>` now reports every text contrast failure per slide and click, and `node scripts/vis-test.mjs <codes> --stil` per visualisation page (first and last step). Both must report no `contrast` lines for your lessons.
- The checker reads what is painted behind the text, including SVG shapes. If you are sure a report is wrong (for example text over a photo), say so in your report with the reason; don't change the checker.
- Look at the screenshots of the slides you changed: the component must still read as before, with the dimmed parts clearly dimmed.
- `python3 scripts/check_lessen.py` stays clean. Do not commit, build the site or deploy. Touch only the components of your lessons (not `addon/`, `scripts/` or the theme).

## Report back

Per component: what you changed and how "dimmed" or highlighted states are now shown. Anything you could not fix, and any checker report you believe is wrong.
