<script setup lang="ts">
/**
 * Een kaart als graaf (knopen, kanten, gewichten) met twee verhalen, beide een zuivere functie
 * van het kliknummer:
 *
 * modus "gulzig": steeds de kortste kant naar een nieuwe knoop nemen (klopt niet altijd),
 *   en daarna de echt kortste route ernaast. Eén klik per stap.
 * modus "dijkstra": het algoritme van Dijkstra, om en om bijwerken en vastzetten, en aan het
 *   eind de route. Eén klik per stap. Met `tabel` staat de afstandstabel (knoop, afstand, via, vast)
 *   naast de kaart.
 * modus "leeg": alleen de kaart.
 *
 * `stap` zet het beeld vast op één stand (geen klikken nodig); handig voor een uitleg-slide.
 * Aantal klikken (zet `clicks:` op de slide): kaart 1 gulzig 5; dijkstra kaart 1: 11, kaart 2: 11,
 * kaart 3: 11, kaart 4: 13, kaart 5: 7.
 * Kaart 1: de kaart van de ontdekking. Kaart 2: voordoen. Kaart 3: begeleide inoefening.
 * Kaart 4: zelfstandig werken (7 knopen). Kaart 5: exit-ticket (4 knopen, van A naar D).
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

type Kant = [string, string, number]
interface Kaart {
  knopen: Record<string, [number, number]>
  kanten: Kant[]
  start: string
  eind: string
}

const KAARTEN: Record<number, Kaart> = {
  1: {
    knopen: { A: [50, 150], B: [180, 55], C: [200, 235], D: [340, 95], E: [350, 250], F: [480, 160] },
    kanten: [['A', 'B', 3], ['A', 'C', 6], ['B', 'C', 2], ['B', 'D', 7], ['C', 'D', 3], ['C', 'E', 4], ['D', 'F', 6], ['E', 'F', 2]],
    start: 'A', eind: 'F',
  },
  2: {
    knopen: { A: [50, 150], B: [200, 45], C: [210, 150], D: [200, 255], E: [360, 100], F: [490, 200] },
    kanten: [['A', 'B', 3], ['A', 'C', 5], ['A', 'D', 7], ['B', 'E', 9], ['C', 'E', 3], ['C', 'D', 1], ['D', 'F', 4], ['E', 'F', 5]],
    start: 'A', eind: 'F',
  },
  3: {
    knopen: { A: [50, 150], B: [180, 55], C: [340, 55], D: [180, 245], E: [340, 245], F: [490, 150] },
    kanten: [['A', 'B', 5], ['A', 'D', 2], ['B', 'C', 9], ['B', 'D', 2], ['C', 'F', 2], ['D', 'E', 4], ['E', 'F', 3], ['C', 'E', 9]],
    start: 'A', eind: 'F',
  },
  4: {
    knopen: { A: [40, 150], B: [160, 50], C: [160, 250], D: [310, 50], E: [310, 250], F: [470, 50], G: [470, 250] },
    kanten: [['A', 'B', 9], ['A', 'C', 3], ['B', 'C', 1], ['B', 'D', 9], ['C', 'E', 2], ['D', 'E', 3], ['D', 'F', 4], ['E', 'G', 4], ['F', 'G', 7]],
    start: 'A', eind: 'F',
  },
  5: {
    knopen: { A: [60, 150], B: [260, 50], C: [260, 250], D: [470, 150] },
    kanten: [['A', 'B', 1], ['B', 'D', 9], ['A', 'C', 2], ['C', 'D', 3]],
    start: 'A', eind: 'D',
  },
}

const stageBreedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const props = withDefaults(defineProps<{
  kaart?: number
  modus?: 'leeg' | 'gulzig' | 'dijkstra'
  tabel?: boolean
  stap?: number
  at?: number
  /** Breedte van de tekening in px. */
  breed?: number
}>(), { kaart: 1, modus: 'leeg', tabel: false, at: 1 })

interface Staat {
  vast: string[]
  d: Record<string, number>
  via: Record<string, string>
  huidig: string | null
  actief: [string, string][]
  route: string[] | null
  pad: string[] | null
  zeg: string
}

const kaart = computed(() => KAARTEN[props.kaart])
const namen = computed(() => Object.keys(kaart.value.knopen))

function buren(k: string): [string, number][] {
  const uit: [string, number][] = []
  for (const [a, b, w] of kaart.value.kanten) {
    if (a === k) uit.push([b, w])
    else if (b === k) uit.push([a, w])
  }
  return uit
}
function weg(via: Record<string, string>, tot: string): string[] {
  const uit = [tot]
  while (via[uit[0]]) uit.unshift(via[uit[0]])
  return uit
}

const LEEG: Staat = { vast: [], d: {}, via: {}, huidig: null, actief: [], route: null, pad: null, zeg: '' }

function dichtstbij(d: Record<string, number>, vast: string[]): string | undefined {
  return namen.value.filter(k => d[k] !== undefined && !vast.includes(k)).toSorted((x, y) => d[x] - d[y])[0]
}

function kortsteAfstanden(start: string) {
  const d: Record<string, number> = { [start]: 0 }
  const via: Record<string, string> = {}
  const vast: string[] = []
  for (let u = dichtstbij(d, vast); u !== undefined; u = dichtstbij(d, vast)) {
    vast.push(u)
    for (const [v, w] of buren(u)) {
      const korter = d[v] === undefined || d[u] + w < d[v]
      if (!vast.includes(v) && korter) { d[v] = d[u] + w; via[v] = u }
    }
  }
  return { d, via }
}

function gulzigeStaten(start: string, eind: string): Staat[] {
  const uit: Staat[] = []
  const pad = [start]
  let totaal = 0
  uit.push({ ...LEEG, huidig: start, pad: [...pad], zeg: 'Je staat op A. Neem steeds de kortste weg naar een nieuwe kruising.' })
  while (pad[pad.length - 1] !== eind) {
    const nu = pad[pad.length - 1]
    const [b, w] = buren(nu).filter(([naam]) => !pad.includes(naam)).toSorted((x, y) => x[1] - y[1])[0]
    pad.push(b)
    totaal += w
    uit.push({ ...LEEG, huidig: b, pad: [...pad], zeg: `${nu} naar ${b}: ${w}. Totaal tot nu toe: ${totaal}.` })
  }
  const { d, via } = kortsteAfstanden(start)
  uit.push({ ...LEEG, route: weg(via, eind), pad: [...pad], zeg: `Dit is ${totaal}. Maar er is een route van ${d[eind]}.` })
  return uit
}

function werkBurenBij(u: string, { vast, d, via }: Pick<Staat, 'vast' | 'd' | 'via'>) {
  const regels: string[] = []
  const actief: [string, string][] = []
  for (const [v, w] of buren(u).filter(([naam]) => !vast.includes(naam))) {
    const oud = d[v]
    const nieuw = d[u] + w
    const som = `${v}: ${d[u]} + ${w} = ${nieuw}`
    actief.push([u, v])
    if (oud === undefined) regels.push(`${som}.`)
    else if (nieuw < oud) regels.push(`${som} is korter dan ${oud}. Verbeterd.`)
    else regels.push(`${som} is niet korter dan ${oud}.`)
    if (oud === undefined || nieuw < oud) { d[v] = nieuw; via[v] = u }
  }
  return { regels, actief }
}

function dijkstraStaten(start: string, eind: string): Staat[] {
  const uit: Staat[] = []
  const d: Record<string, number> = { [start]: 0 }
  const via: Record<string, string> = {}
  const vast: string[] = [start]
  const kopie = (): Pick<Staat, 'vast' | 'd' | 'via'> => ({ vast: [...vast], d: { ...d }, via: { ...via } })
  uit.push({ ...kopie(), huidig: start, actief: [], route: null, pad: null, zeg: `Begin: ${start} is 0 ver. De rest is nog onbekend.` })
  let u: string | undefined = start
  while (u !== undefined) {
    const { regels, actief } = werkBurenBij(u, { vast, d, via })
    if (actief.length) uit.push({ ...kopie(), huidig: u, actief, route: null, pad: null, zeg: `Vanaf ${u}: ${regels.join(' ')}` })
    u = dichtstbij(d, vast)
    if (u === undefined) break
    vast.push(u)
    uit.push({ ...kopie(), huidig: u, actief: [[via[u], u]], route: null, pad: null, zeg: `${u} heeft de kleinste afstand (${d[u]}) van wat nog niet vastligt. ${u} ligt vast.` })
  }
  const r = weg(via, eind)
  uit.push({ ...kopie(), huidig: null, actief: [], route: r, pad: null, zeg: `Route: ${r.join(', ')}. Lengte ${d[eind]}.` })
  return uit
}

const staten = computed<Staat[]>(() => {
  const { start, eind } = kaart.value
  if (props.modus === 'leeg') return [LEEG]
  return props.modus === 'gulzig' ? gulzigeStaten(start, eind) : dijkstraStaten(start, eind)
})

const { $clicks } = useSlideContext()
const nr = computed(() => {
  if (props.stap !== undefined) return Math.min(props.stap, staten.value.length - 1)
  return Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), staten.value.length - 1)
})
const staat = computed(() => staten.value[nr.value])

function inRij(lijst: string[] | null, a: string, b: string) {
  if (!lijst) return false
  for (let i = 0; i < lijst.length - 1; i++) {
    if ((lijst[i] === a && lijst[i + 1] === b) || (lijst[i] === b && lijst[i + 1] === a)) return true
  }
  return false
}
function kantKlasse(a: string, b: string) {
  return {
    'is-route': inRij(staat.value.route, a, b),
    'is-pad': inRij(staat.value.pad, a, b) && !staat.value.route,
    'is-oud': inRij(staat.value.pad, a, b) && !!staat.value.route,
    'is-actief': staat.value.actief.some(([x, y]) => (x === a && y === b) || (x === b && y === a)),
  }
}
const toon = computed(() => props.modus === 'dijkstra')
const rijen = computed(() => namen.value.map(k => ({
  k,
  d: staat.value.d[k] !== undefined ? String(staat.value.d[k]) : '·',
  via: staat.value.via[k] ?? '·',
  vast: staat.value.vast.includes(k),
})))
const breedte = computed(() => props.breed ?? (props.tabel ? 500 : 640))
</script>

<template>
  <div class="kk" :class="{ 'heeft-tabel': tabel }">
    <div>
      <svg :viewBox="`0 0 540 300`" class="kk-svg" :style="{ width: `${Math.min(breedte, stageBreedte - 40)}px` }">
        <g v-for="([a, b, w], i) in kaart.kanten" :key="`k${i}`">
          <line
            :x1="kaart.knopen[a][0]" :y1="kaart.knopen[a][1]" :x2="kaart.knopen[b][0]" :y2="kaart.knopen[b][1]"
            class="kk-kant" :class="kantKlasse(a, b)"
          />
        </g>
        <g v-for="([a, b, w], i) in kaart.kanten" :key="`g${i}`">
          <rect :x="(kaart.knopen[a][0] + kaart.knopen[b][0]) / 2 - 14" :y="(kaart.knopen[a][1] + kaart.knopen[b][1]) / 2 - 14" width="28" height="26" rx="6" class="kk-gewichtvak" />
          <text :x="(kaart.knopen[a][0] + kaart.knopen[b][0]) / 2" :y="(kaart.knopen[a][1] + kaart.knopen[b][1]) / 2 + 6" class="kk-gewicht" text-anchor="middle">{{ w }}</text>
        </g>
        <g v-for="k in namen" :key="k">
          <circle
            :cx="kaart.knopen[k][0]" :cy="kaart.knopen[k][1]" r="22" class="kk-knoop"
            :class="{ 'is-vast': staat.vast.includes(k), 'is-huidig': staat.huidig === k, 'is-pad': staat.pad?.includes(k) && !staat.route }"
          />
          <text :x="kaart.knopen[k][0]" :y="kaart.knopen[k][1] + 7" class="kk-naam" :class="{ 'is-vast': staat.vast.includes(k), 'is-pad': staat.pad?.includes(k) && !staat.route }" text-anchor="middle">{{ k }}</text>
          <g v-if="toon && !tabel && staat.d[k] !== undefined">
            <rect :x="kaart.knopen[k][0] + 12" :y="kaart.knopen[k][1] - 48" width="38" height="26" rx="6" class="kk-badge" :class="{ 'is-vast': staat.vast.includes(k) }" />
            <text :x="kaart.knopen[k][0] + 31" :y="kaart.knopen[k][1] - 29" class="kk-badgetekst" :class="{ 'is-vast': staat.vast.includes(k) }" text-anchor="middle">{{ staat.d[k] }}</text>
          </g>
        </g>
      </svg>
      <p v-if="modus !== 'leeg'" class="kk-zeg">{{ staat.zeg }}</p>
    </div>
    <table v-if="tabel" class="kk-tabel">
      <thead><tr><th>knoop</th><th>afstand</th><th>via</th><th>vast</th></tr></thead>
      <tbody>
        <tr v-for="r in rijen" :key="r.k" :class="{ 'is-vast': r.vast, 'is-huidig': staat.huidig === r.k }">
          <td>{{ r.k }}</td><td>{{ r.d }}</td><td>{{ r.via }}</td><td>{{ r.vast ? 'ja' : '' }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style>
.kk { display: grid; grid-template-columns: 1fr; gap: 20px; margin-top: 2px; }
.kk.heeft-tabel { grid-template-columns: 500px 1fr; }
.kk-svg { height: auto; display: block; }
.kk-kant { stroke: var(--c-sage); stroke-width: 4; stroke-linecap: round; transition: stroke 0.35s ease, stroke-width 0.35s ease; }
.kk-kant.is-actief { stroke: var(--c-moss); stroke-width: 6; }
.kk-kant.is-pad { stroke: var(--c-forest); stroke-width: 7; }
.kk-kant.is-oud { stroke: var(--c-moss); stroke-width: 5; stroke-dasharray: 3 9; }
.kk-kant.is-route { stroke: var(--c-sunflower); stroke-width: 8; }
.kk-gewichtvak { fill: var(--c-cream); }
.kk-gewicht { font-family: var(--f-sans); font-size: 20px; font-weight: 700; fill: var(--c-ink); }
.kk-knoop { fill: var(--c-sage); stroke: var(--c-forest); stroke-width: 3; transition: fill 0.35s ease; }
.kk-knoop.is-vast { fill: var(--c-forest); }
.kk-knoop.is-pad { fill: var(--c-moss); }
.kk-knoop.is-huidig { stroke: var(--c-sunflower); stroke-width: 6; }
.kk-naam { font-family: var(--f-sans); font-size: 22px; font-weight: 900; fill: var(--c-ink); }
.kk-naam.is-vast, .kk-naam.is-pad { fill: var(--c-cream); }
.kk-badge { fill: var(--c-cream); stroke: var(--c-moss); stroke-width: 2.5; }
.kk-badge.is-vast { fill: var(--c-sunflower); stroke: var(--c-sunflower); }
.kk-badgetekst { font-family: var(--f-sans); font-size: 20px; font-weight: 700; fill: var(--c-ink); }
.slidev-layout p.kk-zeg { font-size: 22px; line-height: 1.3; min-height: 2.7em; margin: 6px 0 0; max-width: 820px; }
.slidev-layout table.kk-tabel { font-size: 22px; margin-top: 6px; }
.kk-tabel td, .kk-tabel th { padding: 4px 22px 4px 0; font-variant-numeric: tabular-nums; }
.kk-tabel tr.is-vast td { color: var(--c-forest); font-weight: 700; }
.kk-tabel tr.is-huidig td { background: var(--c-sunflower); }
@container dia (max-width: 700px) {
  .kk.heeft-tabel { grid-template-columns: 1fr; }
  .kk-gewicht, .kk-badgetekst { font-size: 21px; }
  .kk-naam { font-size: 23px; }
  .slidev-layout p.kk-zeg { font-size: 20px; }
  .slidev-layout table.kk-tabel { font-size: 20px; }
}
</style>
