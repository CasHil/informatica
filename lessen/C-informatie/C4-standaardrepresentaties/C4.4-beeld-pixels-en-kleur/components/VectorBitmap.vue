<script setup lang="ts">
/**
 * Dezelfde tekening als vector en als bitmap naast elkaar, met een inzoomschuif. Links: een
 * beschrijving van drie vormen (cirkel, rechthoek, lijn) met coördinaten en kleuren, die de computer
 * telkens opnieuw tekent. Rechts: een raster van pixels met een eigen kleur. Bij inzoomen blijft de
 * vector scherp en wordt de bitmap blokkerig. Eronder staan de bestandsgroottes, uitgerekend.
 * Het inzoomniveau komt uit het kliknummer (klik 0 is ×1, klik 4 is ×16) of uit de schuifbalk.
 * Zet `clicks: 4` op de slide.
 *
 *   <VectorBitmap />
 *
 * - `pixels`: het aantal pixels per zijde van de bitmap (16, 32 of 64).
 */
import { computed, ref, watch } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ pixels?: number }>(), { pixels: 32 })
const { $clicks } = useSlideContext()

const ZOOM = [1, 2, 4, 8, 16]
const idx = ref(Math.min(4, Math.max(0, $clicks.value ?? 0)))
watch(() => $clicks.value, (c) => { idx.value = Math.min(4, Math.max(0, c ?? 0)) })
const zoom = computed(() => ZOOM[Math.min(4, Math.max(0, Math.round(idx.value)))])

const N = computed(() => Math.max(4, Math.round(props.pixels)))
const ps = computed(() => 100 / N.value)

// De tekening, in een vlak van 0 tot 100. Eerst de cirkel, dan de rechthoek, dan de lijn.
const GEEL = '#F2B705', GROEN = '#4A4880', DONKER = '#1F1D52', ACHTER = '#FBF7EC'
const cirkel = { cx: 50, cy: 50, r: 34, kleur: GEEL, naam: 'geel' }
const rechthoek = { x: 52, y: 56, b: 34, h: 28, kleur: GROEN, naam: 'blauw' }
const lijn = { x1: 10, y1: 90, x2: 90, y2: 10, dikte: 4, kleur: DONKER, naam: 'donkerblauw' }

function afstandTotLijn(x: number, y: number) {
  const dx = lijn.x2 - lijn.x1, dy = lijn.y2 - lijn.y1
  const t = Math.max(0, Math.min(1, ((x - lijn.x1) * dx + (y - lijn.y1) * dy) / (dx * dx + dy * dy)))
  return Math.hypot(x - (lijn.x1 + t * dx), y - (lijn.y1 + t * dy))
}
function kleurOp(x: number, y: number) {
  let k = ACHTER
  if (Math.hypot(x - cirkel.cx, y - cirkel.cy) <= cirkel.r) k = cirkel.kleur
  if (x >= rechthoek.x && x <= rechthoek.x + rechthoek.b && y >= rechthoek.y && y <= rechthoek.y + rechthoek.h) k = rechthoek.kleur
  if (afstandTotLijn(x, y) <= lijn.dikte / 2) k = lijn.kleur
  return k
}

// Het venster waar je naar kijkt: rond een punt op de rand van de cirkel.
const FOCUS = { x: cirkel.cx + cirkel.r * Math.cos(-Math.PI / 6), y: cirkel.cy + cirkel.r * Math.sin(-Math.PI / 6) }
const maat = computed(() => 100 / zoom.value)
// Het venster begint op een pixelgrens, zodat de bitmap hele pixels toont.
const begin = (f: number) => Math.min(100 - maat.value, Math.max(0, Math.round((f - maat.value / 2) / ps.value) * ps.value))
const x0 = computed(() => begin(FOCUS.x))
const y0 = computed(() => begin(FOCUS.y))
const kijk = computed(() => `${x0.value} ${y0.value} ${maat.value} ${maat.value}`)

const zichtbaar = computed(() => {
  const p = ps.value
  const i0 = Math.floor(x0.value / p), i1 = Math.ceil((x0.value + maat.value) / p) - 1
  const j0 = Math.floor(y0.value / p), j1 = Math.ceil((y0.value + maat.value) / p) - 1
  const uit: { x: number; y: number; k: string }[] = []
  for (let j = j0; j <= j1; j++) {
    for (let i = i0; i <= i1; i++) uit.push({ x: i * p, y: j * p, k: kleurOp((i + 0.5) * p, (j + 0.5) * p) })
  }
  return uit
})
const zichtbarePixels = computed(() => Math.round(N.value / zoom.value))

// De beschrijving: zo staat de tekening in een vectorbestand (SVG).
const svgRegels = [
  `<circle cx="${cirkel.cx}" cy="${cirkel.cy}" r="${cirkel.r}" fill="${cirkel.kleur}"/>`,
  `<rect x="${rechthoek.x}" y="${rechthoek.y}" width="${rechthoek.b}" height="${rechthoek.h}" fill="${rechthoek.kleur}"/>`,
  `<line x1="${lijn.x1}" y1="${lijn.y1}" x2="${lijn.x2}" y2="${lijn.y2}" stroke="${lijn.kleur}" stroke-width="${lijn.dikte}"/>`,
]
const svgBestand = `<svg viewBox="0 0 100 100">${svgRegels.join('')}</svg>`
const vectorBytes = svgBestand.length
const bitmapBytes = computed(() => N.value * N.value * 3)
const nl = new Intl.NumberFormat('nl-NL')

const zeg = computed(() => {
  if (zoom.value === 1) {
    return `Links beschrijft de computer de tekening met ${svgRegels.length} vormen. Rechts is hij een raster van ${N.value} × ${N.value} pixels met elk één kleur. Zo klein lijken ze bijna op elkaar. Zoom in met de schuifbalk of met Volgende.`
  }
  return `Je zoomt ×${zoom.value} in op de rand van de cirkel. Links rekent de computer de vormen opnieuw uit, dus de rand blijft scherp. Rechts zie je nog ${zichtbarePixels.value} × ${zichtbarePixels.value} pixels van het raster, elk een groot blok: bij inzoomen komt er geen informatie bij.`
})
</script>

<template>
  <div class="vb2">
    <div class="vb2-zoom">
      <label>Inzoomen
        <input v-model.number="idx" type="range" min="0" max="4" step="1" aria-label="Inzoomen" @click.stop>
      </label>
      <b>×{{ zoom }}</b>
    </div>

    <div class="vb2-paneel">
      <section class="vb2-kol">
        <h4>Vector <span>(een beschrijving)</span></h4>
        <div class="vb2-rij">
        <svg class="vb2-plaat" :viewBox="kijk" role="img" aria-label="De tekening als vector">
          <rect x="0" y="0" width="100" height="100" :fill="ACHTER" />
          <circle :cx="cirkel.cx" :cy="cirkel.cy" :r="cirkel.r" :fill="cirkel.kleur" />
          <rect :x="rechthoek.x" :y="rechthoek.y" :width="rechthoek.b" :height="rechthoek.h" :fill="rechthoek.kleur" />
          <line :x1="lijn.x1" :y1="lijn.y1" :x2="lijn.x2" :y2="lijn.y2" :stroke="lijn.kleur" :stroke-width="lijn.dikte" />
        </svg>
        <div class="vb2-tekst">
        <pre class="vb2-code">cirkel ({{ cirkel.cx }}, {{ cirkel.cy }}) straal {{ cirkel.r }} {{ cirkel.naam }}
rechthoek ({{ rechthoek.x }}, {{ rechthoek.y }}) {{ rechthoek.b }} × {{ rechthoek.h }} {{ rechthoek.naam }}
lijn ({{ lijn.x1 }}, {{ lijn.y1 }}) naar ({{ lijn.x2 }}, {{ lijn.y2 }}) dikte {{ lijn.dikte }} {{ lijn.naam }}</pre>
        <p class="vb2-getal">Als SVG-bestand: <b>{{ vectorBytes }} bytes</b></p>
        </div>
        </div>
      </section>

      <section class="vb2-kol">
        <h4>Bitmap <span>(een raster van pixels)</span></h4>
        <div class="vb2-rij">
        <svg class="vb2-plaat" :viewBox="kijk" shape-rendering="crispEdges" role="img" aria-label="De tekening als bitmap">
          <rect v-for="(p, i) in zichtbaar" :key="i" :x="p.x" :y="p.y" :width="ps + 0.05" :height="ps + 0.05" :fill="p.k" />
        </svg>
        <div class="vb2-tekst">
        <p class="vb2-pix">Je ziet <b>{{ zichtbarePixels }} × {{ zichtbarePixels }}</b> van de {{ N }} × {{ N }} pixels. Elke pixel heeft één kleur.</p>
        <p class="vb2-getal">{{ N }} × {{ N }} pixels × 3 bytes = <b>{{ nl.format(bitmapBytes) }} bytes</b></p>
        </div>
        </div>
      </section>
    </div>

    <p class="vb2-zeg">{{ zeg }}</p>
    <p v-if="zoom === 16" class="vb2-kies">Vector past bij logo's, tekeningen en letters: vormen met een duidelijke rand die je op elke grootte wilt tekenen. Bitmap past bij foto's: die hebben geen vormen om te beschrijven, alleen miljoenen pixels met elk een eigen kleur.</p>
  </div>
</template>

<style>
.vb2 { margin-top: 6px; }
.vb2-zoom { display: flex; align-items: center; gap: 14px; font-weight: 700; font-size: 18px; margin-bottom: 8px; }
.vb2-zoom label { display: flex; align-items: center; gap: 10px; }
.vb2-zoom input { width: 220px; }
.vb2-zoom b { font-size: 26px; color: var(--c-forest); min-width: 3.2em; }
.vb2-paneel { display: grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); gap: 14px; align-items: start; }
.vb2-kol { background: #F3EDDD; border-radius: var(--r-sm); padding: 8px 12px 10px; min-width: 0; }
.slidev-layout .vb2-kol h4 { margin: 0 0 6px; font-size: 19px; font-weight: 800; color: var(--c-forest); }
.vb2-kol h4 span { font-weight: 500; font-size: 14px; color: var(--c-moss); }
.vb2-rij { display: flex; gap: 12px; align-items: flex-start; flex-wrap: wrap; }
.vb2-tekst { flex: 1 1 140px; min-width: 0; }
.vb2-plaat { display: block; width: 150px; flex: none; aspect-ratio: 1; border: 2px solid var(--c-forest); border-radius: 4px; background: var(--c-cream); }
.vb2-code { margin: 0; font-family: var(--f-mono); font-size: 12px; line-height: 1.4; white-space: pre-wrap; overflow-wrap: anywhere; }
.slidev-layout pre.vb2-code { font-size: 12px !important; line-height: 1.4 !important; padding: 0 !important; background: none; }
.slidev-layout p.vb2-pix { font-size: 15px; margin: 0; }
.slidev-layout p.vb2-getal { font-size: 16px; margin: 4px 0 0; color: var(--c-moss); font-variant-numeric: tabular-nums; }
.slidev-layout p.vb2-zeg { font-size: 17px; margin: 8px 0 0; line-height: 1.3; min-height: 3.2em; }
.slidev-layout p.vb2-kies { font-size: 16px; font-weight: 700; margin: 6px 0 0; color: var(--c-forest); line-height: 1.3; }
@container dia (max-width: 700px) {
  .vb2-zoom input { height: 34px; }
  .vb2-kol h4 span { font-size: 16px; }
  .slidev-layout pre.vb2-code { font-size: 16px !important; }
  .slidev-layout p.vb2-pix { font-size: 16px; }
  .slidev-layout p.vb2-zeg { font-size: 18px; }
}
</style>
