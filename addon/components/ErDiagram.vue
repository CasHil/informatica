<script setup lang="ts">
/**
 * Een ER-diagram: kaders (entiteiten) met attributen en lijnen (verbanden) met een naam en 1 of N.
 * Het beeld hangt alleen af van het kliknummer; zet `clicks:` op de slide op het hoogste
 * `vanaf`-getal dat je gebruikt. Alles wat je niet vastzet, staat er vanaf klik 0.
 *
 *   <ErDiagram :entiteiten="[
 *       { id: 'lid', naam: 'Lid', attributen: ['lid_id', 'naam'], sleutel: 'lid_id', x: 0, y: 40, attrVanaf: 2 },
 *       { id: 'team', naam: 'Team', attributen: ['team_id', 'naam'], sleutel: 'team_id', x: 520, y: 40, vanaf: 1 } ]"
 *     :verbanden="[{ van: 'lid', naar: 'team', naam: 'speelt in', vanGraad: 'N', naarGraad: '1', vanaf: 1, naamVanaf: 3, graadVanaf: 4 }]"
 *     :zeg="['Klik 0 zegt dit', 'Klik 1 zegt dat']" />
 *
 * - entiteit: x en y zijn de linkerbovenhoek in px (het vlak is `breedte` x `hoogte`, standaard 840 x 330).
 *   `vanaf`: de klik waarop het kader verschijnt. `attrVanaf`: de klik waarop de attributen verschijnen
 *   (tot dan staat alleen de naam). `sleutel`: het attribuut dat onderstreept wordt, vanaf klik `sleutelVanaf`.
 *   `licht`: tot en met deze klik is het kader blauw gemarkeerd.
 * - verband: `van` en `naar` zijn entiteit-id's. `vanGraad` staat bij het kader `van`, `naarGraad` bij `naar`
 *   ('1' of 'N'). `naamVanaf`: klik waarop de naam op de lijn verschijnt. `graadVanaf`: klik waarop 1 en N verschijnen.
 *   `vanGraadVanaf` en `naarGraadVanaf`: klik waarop alleen de 1/N bij dat kader verschijnt (anders `graadVanaf`).
 *   `tot`: de laatste klik waarop de lijn nog staat (daarna verdwijnt hij).
 * - `notatie`: 'getal' (1 en N bij de lijn, standaard) of 'kraaienpoot' (poot bij N, streepje bij 1).
 * - `zeg`: een zin onder het diagram per klik (de laatste blijft staan).
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Entiteit {
  id: string; naam: string; attributen?: string[]; sleutel?: string
  x: number; y: number; vanaf?: number; attrVanaf?: number; sleutelVanaf?: number; licht?: number
}
interface Verband {
  van: string; naar: string; naam?: string; vanGraad?: string; naarGraad?: string
  vanaf?: number; naamVanaf?: number; graadVanaf?: number
  vanGraadVanaf?: number; naarGraadVanaf?: number; tot?: number
}

const props = withDefaults(defineProps<{
  entiteiten: Entiteit[]
  verbanden?: Verband[]
  notatie?: 'getal' | 'kraaienpoot'
  breedte?: number
  hoogte?: number
  kaderBreedte?: number
  zeg?: string[]
}>(), { verbanden: () => [], notatie: 'getal', breedte: 840, hoogte: 330, kaderBreedte: 200, zeg: () => [] })

const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))
const KOP = 38
const RIJ = 28

// Op een smalle telefoon staan de kaders onder elkaar (in de volgorde van het vlak), in het midden.
const stageB = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => stageB.value < 700)
const vlakB = computed(() => (smal.value ? stageB.value - 40 : props.breedte))
const SPATIE = 92
const stapel = computed(() => {
  const m: Record<string, { x: number; y: number }> = {}
  let y = 4
  const volgorde = props.entiteiten.toSorted((a, b) => a.y - b.y || a.x - b.x)
  for (const e of volgorde) {
    m[e.id] = { x: Math.max(0, (vlakB.value - props.kaderBreedte) / 2), y }
    y += KOP + (e.attributen?.length ? e.attributen.length * RIJ + 10 : 0) + SPATIE
  }
  return { m, hoogte: y - SPATIE + 4 }
})
const vlakH = computed(() => (smal.value ? stapel.value.hoogte : props.hoogte))

const kaders = computed(() => props.entiteiten
  .filter(e => (e.vanaf ?? 0) <= klik.value)
  .map((e) => {
    const n = (e.attrVanaf ?? 0) <= klik.value ? e.attributen?.length ?? 0 : 0
    return { ...e, ...(smal.value ? stapel.value.m[e.id] : {}), toonAttr: n > 0, w: props.kaderBreedte, h: KOP + (n ? n * RIJ + 10 : 0), aan: e.licht !== undefined && klik.value <= e.licht }
  }))

const kaderBij = (id: string) => kaders.value.find(k => k.id === id)

function rand(k: { w: number; h: number }, dx: number, dy: number) {
  const tx = dx === 0 ? Infinity : k.w / 2 / Math.abs(dx)
  const ty = dy === 0 ? Infinity : k.h / 2 / Math.abs(dy)
  return Math.min(tx, ty)
}

interface Punt { x: number; y: number }
type Kader = (typeof kaders.value)[number]

const opKlik = (vanaf = 0) => vanaf <= klik.value
const midden = (k: Kader): Punt => ({ x: k.x + k.w / 2, y: k.y + k.h / 2 })

/** De lijn van rand tot rand op de verbinding tussen de middens. */
function tussenRanden(a: Kader, b: Kader): [Punt, Punt] {
  const ca = midden(a)
  const cb = midden(b)
  const dx = cb.x - ca.x
  const dy = cb.y - ca.y
  return [
    { x: ca.x + dx * rand(a, dx, dy), y: ca.y + dy * rand(a, dx, dy) },
    { x: cb.x - dx * rand(b, dx, dy), y: cb.y - dy * rand(b, dx, dy) },
  ]
}

/** Een kraaienpoot (N) of een streepje (1) bij punt p; w wijst van het kader af. */
function voet(p: Punt, w: Punt, graad: string) {
  const pn = { x: -w.y, y: w.x }
  const f = { x: p.x + w.x * 16, y: p.y + w.y * 16 }
  return graad === 'N'
    ? `M${f.x},${f.y} L${p.x + pn.x * 9},${p.y + pn.y * 9} M${f.x},${f.y} L${p.x},${p.y} M${f.x},${f.y} L${p.x - pn.x * 9},${p.y - pn.y * 9}`
    : `M${p.x + w.x * 12 + pn.x * 9},${p.y + w.y * 12 + pn.y * 9} L${p.x + w.x * 12 - pn.x * 9},${p.y + w.y * 12 - pn.y * 9}`
}

interface Einde { p: Punt; w: Punt; graad: string }
function eindes(v: Verband, p1: Punt, p2: Punt, u: Punt): Einde[] {
  return [
    { p: p1, w: u, graad: v.vanGraad ?? '', vanaf: v.vanGraadVanaf },
    { p: p2, w: { x: -u.x, y: -u.y }, graad: v.naarGraad ?? '', vanaf: v.naarGraadVanaf },
  ].filter(e => e.graad && opKlik(e.vanaf ?? v.graadVanaf))
}

function tekenLijn(v: Verband, a: Kader, b: Kader) {
  const [p1, p2] = tussenRanden(a, b)
  const len = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1
  const u = { x: (p2.x - p1.x) / len, y: (p2.y - p1.y) / len }
  const n = { x: -u.y, y: u.x }
  const zichtbaar = eindes(v, p1, p2, u)
  const poten = props.notatie === 'kraaienpoot'
  return {
    p1, p2, naam: opKlik(v.naamVanaf) ? v.naam ?? '' : '', mid: { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 },
    pad: poten ? zichtbaar.map(({ p, w, graad }) => voet(p, w, graad)).join(' ') : '',
    teksten: poten ? [] : zichtbaar.map(({ p, w, graad }) => ({ x: p.x + w.x * 20 + n.x * 15, y: p.y + w.y * 20 + n.y * 15, t: graad })),
  }
}

const lijnen = computed(() => props.verbanden
  .filter(v => opKlik(v.vanaf) && klik.value <= (v.tot ?? Infinity))
  .flatMap((v) => {
    const a = kaderBij(v.van)
    const b = kaderBij(v.naar)
    return a && b ? [tekenLijn(v, a, b)] : []
  }))

const zin = computed(() => props.zeg.length ? props.zeg[Math.min(klik.value, props.zeg.length - 1)] : '')
</script>

<template>
  <div class="er">
    <div class="er-vlak" :style="{ width: vlakB + 'px', height: vlakH + 'px' }">
      <svg class="er-svg" :width="vlakB" :height="vlakH">
        <g v-for="(l, i) in lijnen" :key="i">
          <line :x1="l.p1.x" :y1="l.p1.y" :x2="l.p2.x" :y2="l.p2.y" class="er-lijn" />
          <path v-if="l.pad.trim()" :d="l.pad" class="er-poot" />
          <text v-for="(t, j) in l.teksten" :key="j" :x="t.x" :y="t.y" class="er-graad" text-anchor="middle" dominant-baseline="central">{{ t.t }}</text>
        </g>
      </svg>
      <template v-for="(l, i) in lijnen" :key="'n' + i">
        <div v-if="l.naam" class="er-naam" :style="{ left: l.mid.x + 'px', top: l.mid.y + 'px' }">{{ l.naam }}</div>
      </template>
      <div
        v-for="k in kaders" :key="k.id"
        class="er-kader" :class="{ 'is-aan': k.aan }"
        :style="{ left: k.x + 'px', top: k.y + 'px', width: k.w + 'px', height: k.h + 'px' }"
      >
        <div class="er-kop">{{ k.naam }}</div>
        <ul v-if="k.toonAttr" class="er-attr">
          <li v-for="a in k.attributen" :key="a" :class="{ 'is-sleutel': a === k.sleutel && klik >= (k.sleutelVanaf ?? 0) }">{{ a }}</li>
        </ul>
      </div>
    </div>
    <p class="er-zeg">{{ zin }}&nbsp;</p>
  </div>
</template>

<style>
.er { margin-top: 4px; }
.er-vlak { position: relative; }
.er-svg { position: absolute; left: 0; top: 0; overflow: visible; }
.er-lijn { stroke: var(--c-forest); stroke-width: 3; stroke-linecap: round; }
.er-poot { stroke: var(--c-forest); stroke-width: 3; stroke-linecap: round; fill: none; }
.er-graad { font-family: var(--f-sans); font-size: 24px; font-weight: 900; fill: var(--c-forest); }
.er-naam {
  position: absolute; transform: translate(-50%, -50%);
  background: var(--c-cream); color: var(--c-moss);
  font-size: 20px; font-weight: 700; padding: 0 8px; white-space: nowrap;
}
.er-kader {
  position: absolute; box-sizing: border-box; overflow: hidden;
  background: var(--c-cream); border: 3px solid var(--c-forest); border-radius: var(--r-sm);
  transition: background-color 0.3s;
}
.er-kader.is-aan { background: var(--c-sunflower); }
.er-kop {
  height: 32px; display: flex; align-items: center; justify-content: center;
  background: var(--c-forest); color: var(--c-cream); font-size: 22px; font-weight: 700;
}
.slidev-layout .er-attr { list-style: none; padding: 5px 10px 0; margin: 0; }
.slidev-layout .er-attr li { padding: 0; margin: 0; height: 28px; line-height: 28px; font-size: 19px; color: var(--c-ink); }
.slidev-layout .er-attr li::before { display: none; }
.slidev-layout .er-attr li.is-sleutel { font-weight: 900; text-decoration: underline; text-underline-offset: 3px; }
.slidev-layout p.er-zeg { font-size: 24px; font-weight: 700; color: var(--c-forest); margin: 10px 0 0; min-height: 32px; }
</style>
