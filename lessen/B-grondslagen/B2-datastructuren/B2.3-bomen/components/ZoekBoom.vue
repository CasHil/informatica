<script setup lang="ts">
/**
 * Een zoekboom: kleinere getallen links, grotere rechts. Eén klik per stap. Het beeld hangt alleen
 * af van het kliknummer, dus terugstappen en direct naar de slide springen werkt.
 *
 *   <ZoekBoom modus="invoegen" :waarden="[14, 7, 23, 3, 11, 19, 28]" :zoek="[19]" />
 *       elke klik voegt één getal in (het pad erheen licht op), daarna één klik per zoekopdracht
 *   <ZoekBoom modus="kaart" :waarden="[14, 7, 23, 3, 11, 19, 28]" :zoek="[19]" />
 *       elke klik laat één niveau van de boom zien, daarna één klik per zoekopdracht
 *   <ZoekBoom modus="volledig" :waarden="[...]" :zoek="[19, 20]" />
 *       de hele boom staat er al, elke klik is één zoekopdracht
 *   <ZoekBoom modus="markeer" :waarden="[...]" :markeringen="[{ knopen: [14], tekst: 'de wortel' }]" />
 *       de hele boom staat er al, elke klik markeert een aantal knopen met een tekst
 *
 * Zet `clicks:` op de slide gelijk aan het aantal stappen: bij `invoegen` het aantal getallen plus
 * het aantal zoekopdrachten, bij `kaart` het aantal niveaus plus het aantal zoekopdrachten, bij
 * `volledig` het aantal zoekopdrachten, bij `markeer` het aantal markeringen.
 * Telregel (B2.1): een knoop bekijken is 1 stap, een nieuwe knoop maken is 1 stap.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useStap } from '../../../../../addon/gedeeld/stap'
import { vind } from '../../../../../addon/gedeeld/vind'

interface Markering { knopen: number[]; tekst: string }
interface Beeld {
  zicht: number[]
  pad: number[]
  nieuw: number[]
  gevonden: number | null
  tekst: string
  stappen: number | null
  totaal: number | null
}

const props = withDefaults(defineProps<{
  modus?: 'invoegen' | 'kaart' | 'volledig' | 'markeer'
  waarden: number[]
  zoek?: number[]
  markeringen?: Markering[]
  teksten?: string[]
  /** Toon de teller met stappen. */
  teller?: boolean
}>(), { modus: 'invoegen', zoek: () => [], markeringen: () => [], teksten: () => [], teller: true })

interface Knoop { w: number; links: Knoop | null; rechts: Knoop | null; diepte: number; idx: number }

function voegIn(wortel: Knoop, k: Knoop) {
  let h = wortel
  for (;;) {
    k.diepte += 1
    const kant = k.w < h.w ? 'links' : 'rechts'
    const verder = h[kant]
    if (!verder) { h[kant] = k; return }
    h = verder
  }
}

/** Bouw de boom door de getallen in volgorde in te voegen. Gelijke getallen gaan naar rechts. */
function bouw(vol: number[]) {
  let wortel: Knoop | null = null
  const alle: Knoop[] = []
  for (const w of vol) {
    const k: Knoop = { w, links: null, rechts: null, diepte: 0, idx: 0 }
    alle.push(k)
    if (!wortel) { wortel = k; continue }
    voegIn(wortel, k)
  }
  let teller = 0
  const loop = (k: Knoop | null) => {
    if (!k) return
    loop(k.links)
    k.idx = teller++
    loop(k.rechts)
  }
  loop(wortel)
  return { wortel, alle }
}

const boom = computed(() => bouw(props.waarden))
const n = computed(() => props.waarden.length)
const niveaus = computed(() => Math.max(...boom.value.alle.map(k => k.diepte)) + 1)

/** Het pad van de wortel naar een getal, op het moment dat alleen `zichtbaar` in de boom zit. */
function route(doel: number, zichtbaar: Set<number>) {
  const pad: number[] = []
  let h: Knoop | null = boom.value.wortel
  let gevonden: number | null = null
  while (h && zichtbaar.has(h.w)) {
    pad.push(h.w)
    if (doel === h.w) { gevonden = h.w; break }
    h = doel < h.w ? h.links : h.rechts
  }
  return { pad, gevonden }
}
function vergelijkingen(doel: number, langs: number[]) {
  const rechts = langs.map(w => doel > w)
  if (langs.length >= 4 && rechts.every(r => r === rechts[0])) {
    const lijst = `${langs.slice(0, -1).join(', ')} en ${langs[langs.length - 1]}`
    return [`${doel} ${rechts[0] ? '>' : '<'} ${lijst}: steeds ${rechts[0] ? 'rechts' : 'links'}.`]
  }
  return langs.map(w => `${doel} ${doel < w ? '<' : '>'} ${w}: ${doel < w ? 'links' : 'rechts'}.`)
}
function zinVoorPad(doel: number, pad: number[], gevonden: number | null, voeg: boolean) {
  const langs = pad.filter(w => w !== doel || !gevonden)
  const delen = vergelijkingen(doel, langs)
  if (gevonden !== null) delen.push(`${doel} = ${doel}: gevonden.`)
  else delen.push(voeg ? 'Daar is nog niets: hier komt een nieuwe knoop.' : 'Daar is niets meer: niet gevonden.')
  return delen.join(' ')
}

function leeg(tekst: string, zicht: number[]): Beeld {
  return { zicht, pad: [], nieuw: [], gevonden: null, tekst, stappen: null, totaal: null }
}

const beelden = computed<Beeld[]>(() => {
  const uit: Beeld[] = []
  const alle = new Set(props.waarden)
  const zoekScenes = () => {
    for (const d of props.zoek) {
      const r = route(d, alle)
      uit.push({
        zicht: props.waarden, pad: r.pad, nieuw: [], gevonden: r.gevonden,
        tekst: `Zoek ${d}. ${zinVoorPad(d, r.pad, r.gevonden, false)} ${r.pad.length} stappen.`,
        stappen: r.pad.length, totaal: null,
      })
    }
  }
  if (props.modus === 'invoegen') {
    uit.push(leeg('Een lege boom.', []))
    let totaal = 0
    props.waarden.forEach((w, i) => {
      const voor = new Set(props.waarden.slice(0, i))
      const r = route(w, voor)
      const stappen = r.pad.length + 1
      totaal += stappen
      uit.push({
        zicht: props.waarden.slice(0, i + 1), pad: r.pad, nieuw: [w], gevonden: null,
        tekst: i === 0
          ? `Invoegen ${w}. De boom is leeg: ${w} wordt de wortel. 1 stap.`
          : `Invoegen ${w}. ${zinVoorPad(w, r.pad, null, true)} ${stappen} stappen.`,
        stappen, totaal,
      })
    })
    zoekScenes()
  }
  else if (props.modus === 'kaart') {
    uit.push(leeg('', []))
    for (let d = 0; d < niveaus.value; d++) {
      const zicht = boom.value.alle.filter(k => k.diepte <= d).map(k => k.w)
      const nieuw = boom.value.alle.filter(k => k.diepte === d).map(k => k.w)
      uit.push({ zicht, pad: [], nieuw, gevonden: null, tekst: props.teksten[d] ?? '', stappen: null, totaal: null })
    }
    zoekScenes()
  }
  else if (props.modus === 'volledig') {
    uit.push(leeg('', props.waarden))
    zoekScenes()
  }
  else {
    uit.push(leeg('', props.waarden))
    for (const m of props.markeringen) {
      uit.push({ zicht: props.waarden, pad: m.knopen, nieuw: [], gevonden: null, tekst: m.tekst, stappen: null, totaal: null })
    }
  }
  return uit
})

const stap = useStap({ at: 1 }, () => beelden.value.length - 1)
const beeld = computed(() => beelden.value[stap.value])

// Smal scherm: de boom krijgt de breedte van het scherm en de knopen worden smaller (op 960 breed: de oude maten).
const stageBreedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const BREEDTE = computed(() => Math.min(848, stageBreedte.value - 40))
const NW = computed(() => Math.min(56, Math.floor(BREEDTE.value / n.value) - 4))
const NH = 38
const niveau = computed(() => Math.max(32, Math.min(70, Math.floor(280 / niveaus.value))))
const hoogte = computed(() => (niveaus.value - 1) * niveau.value + NH + 4)
const posities = computed(() => boom.value.alle.map(k => ({
  k,
  x: (k.idx + 0.5) * (BREEDTE.value / n.value),
  y: k.diepte * niveau.value + 2,
})))
const pos = (w: number) => vind(posities.value, p => p.k.w === w)
const kanten = computed(() => {
  const uit: { sleutel: string; x1: number; y1: number; x2: number; y2: number }[] = []
  for (const p of posities.value) {
    for (const kind of [p.k.links, p.k.rechts]) {
      if (!kind) continue
      const q = pos(kind.w)
      uit.push({ sleutel: `${p.k.w}-${kind.w}`, x1: p.x, y1: p.y + NH, x2: q.x, y2: q.y })
    }
  }
  return uit.filter(e => beeld.value.zicht.includes(Number(e.sleutel.split('-')[1])))
})
function klasse(w: number) {
  const b = beeld.value
  return {
    'zb-zicht': b.zicht.includes(w),
    'zb-pad': b.pad.includes(w),
    'zb-nieuw': b.nieuw.includes(w),
    'zb-gevonden': b.gevonden === w,
  }
}
function vertraging(w: number) {
  const i = beeld.value.pad.indexOf(w)
  return i >= 0 ? `${i * 220}ms` : '0ms'
}
</script>

<template>
  <div class="zb">
    <div class="zb-boom" :style="{ width: BREEDTE + 'px', height: hoogte + 'px' }">
      <svg class="zb-kanten" :width="BREEDTE" :height="hoogte" :viewBox="`0 0 ${BREEDTE} ${hoogte}`">
        <TransitionGroup name="zb-kant" tag="g">
          <line v-for="e in kanten" :key="e.sleutel" :x1="e.x1" :y1="e.y1" :x2="e.x2" :y2="e.y2" />
        </TransitionGroup>
      </svg>
      <div
        v-for="p in posities"
        :key="p.k.w"
        class="zb-knoop"
        :class="klasse(p.k.w)"
        :style="{ left: p.x - NW / 2 + 'px', top: p.y + 'px', width: NW + 'px', height: NH + 'px', fontSize: NW < 48 ? '18px' : undefined, transitionDelay: vertraging(p.k.w) }"
      >{{ p.k.w }}</div>
    </div>
    <p v-if="beeld.tekst" class="zb-gedachte">{{ beeld.tekst }}</p>
    <p v-if="teller && (beeld.stappen !== null)" class="les-bijschrift">
      Stappen: <strong>{{ beeld.stappen }}</strong>
      <template v-if="beeld.totaal !== null"> &nbsp; Samen: <strong>{{ beeld.totaal }}</strong></template>
    </p>
  </div>
</template>

<style>
.zb { margin-top: 4px; }
.zb-boom { position: relative; }
.zb-kanten { position: absolute; left: 0; top: 0; }
.zb-kanten line { stroke: var(--c-moss); stroke-width: 2.5; }
.zb-kant-enter-active { transition: opacity 0.4s ease; }
.zb-kant-enter-from { opacity: 0; }
.zb-knoop {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  border-radius: var(--r-sm);
  font-size: 22px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  background: var(--c-sage);
  color: var(--c-ink);
  opacity: 0;
  transition: opacity 0.35s ease, background-color 0.3s ease;
}
.zb-knoop.zb-zicht { opacity: 1; }
.zb-knoop.zb-pad { background: var(--c-sunflower); }
.zb-knoop.zb-nieuw { background: var(--c-forest); color: var(--c-cream); }
.zb-knoop.zb-gevonden { background: var(--c-sunflower); box-shadow: inset 0 0 0 3px var(--c-forest); }
.slidev-layout p.zb-gedachte {
  font-size: var(--t-body);
  min-height: 2.7em;
  margin-top: 8px;
  max-width: 848px;
}
.zb .les-bijschrift strong { color: var(--c-forest); font-size: 24px; }
</style>
