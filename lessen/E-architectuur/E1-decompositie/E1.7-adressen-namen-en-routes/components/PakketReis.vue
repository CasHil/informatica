<script setup lang="ts">
/**
 * Een pakketje reist hop voor hop van Sam naar een server. Elke klik is één stap.
 * Eerst vraagt Sam het adres aan DNS (modus "normaal"), daarna springt het pakketje
 * van router naar router en leest elke router alleen het begin van het adres.
 * Modus "storing": router R2 valt uit en R1 kiest de reserveroute via R4.
 * Het beeld hangt alleen af van het kliknummer, dus terug en springen werkt.
 * Zet `clicks:` op de slide: 7 voor "normaal", 4 voor "storing".
 *
 *   <PakketReis />   <PakketReis modus="storing" />
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ modus?: 'normaal' | 'storing'; at?: number }>(), {
  modus: 'normaal',
  at: 1,
})

type Knoop = 'sam' | 'dns' | 'r1' | 'r2' | 'r3' | 'r4' | 'srv'
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => breedte.value <= 700)
type Plek = { x: number; y: number; w: number; naam: string; sub: string }
const knopenSmal: Record<Knoop, Plek> = {
  dns: { x: 330, y: 70, w: 150, naam: 'DNS', sub: 'telefoonboek' },
  sam: { x: 110, y: 70, w: 150, naam: 'Sam', sub: '192.0.2.10' },
  r1: { x: 218, y: 180, w: 90, naam: 'R1', sub: '' },
  r2: { x: 110, y: 290, w: 124, naam: 'R2', sub: '' },
  r4: { x: 326, y: 290, w: 90, naam: 'R4', sub: '' },
  r3: { x: 218, y: 400, w: 90, naam: 'R3', sub: '' },
  srv: { x: 218, y: 510, w: 170, naam: 'example.com', sub: '203.0.113.80' },
}
const knopenBreed: Record<Knoop, Plek> = {
  sam: { x: 70, y: 150, w: 120, naam: 'Sam', sub: '192.0.2.10' },
  dns: { x: 70, y: 38, w: 120, naam: 'DNS', sub: 'telefoonboek' },
  r1: { x: 250, y: 150, w: 90, naam: 'R1', sub: '' },
  r2: { x: 440, y: 78, w: 124, naam: 'R2', sub: '' },
  r4: { x: 440, y: 222, w: 90, naam: 'R4', sub: '' },
  r3: { x: 630, y: 150, w: 90, naam: 'R3', sub: '' },
  srv: { x: 770, y: 150, w: 132, naam: 'example.com', sub: '203.0.113.80' },
}
const knopen = computed(() => (smal.value ? knopenSmal : knopenBreed))
const lijnen: [Knoop, Knoop][] = [
  ['sam', 'dns'], ['sam', 'r1'], ['r1', 'r2'], ['r1', 'r4'], ['r2', 'r3'], ['r4', 'r3'], ['r3', 'srv'],
]

interface Rij { begin: string; naar: string }
const tabellen: Record<string, Rij[]> = {
  r1: [{ begin: '192.0.2', naar: 'Sam' }, { begin: '203.0.113', naar: 'R2' }, { begin: '203.0.113', naar: 'R4 (reserve)' }],
  r2: [{ begin: '192.0.2', naar: 'R1' }, { begin: '203.0.113', naar: 'R3' }],
  r4: [{ begin: '192.0.2', naar: 'R1' }, { begin: '203.0.113', naar: 'R3' }],
  r3: [{ begin: '192.0.2', naar: 'R2' }, { begin: '203.0.113', naar: 'server' }],
}

interface Beeld {
  pakket: Knoop | null
  dns: 'geen' | 'vraag' | 'antwoord'
  tabel: string | null
  rij: number
  kruis: boolean
  pad: Knoop[]
  zin: string
}

const normaal: Beeld[] = [
  { pakket: null, dns: 'geen', tabel: null, rij: -1, kruis: false, pad: [], zin: 'Sam typt example.com. Hij kent alleen de naam.' },
  { pakket: null, dns: 'vraag', tabel: null, rij: -1, kruis: false, pad: [], zin: 'Sam vraagt DNS: welk adres hoort bij example.com?' },
  { pakket: null, dns: 'antwoord', tabel: null, rij: -1, kruis: false, pad: [], zin: 'DNS antwoordt: 203.0.113.80. Nu kan Sam een pakketje adresseren.' },
  { pakket: 'sam', dns: 'geen', tabel: null, rij: -1, kruis: false, pad: [], zin: 'Het pakketje krijgt Aan en Van en gaat naar zijn eigen router, R1.' },
  { pakket: 'r1', dns: 'geen', tabel: 'r1', rij: 1, kruis: false, pad: ['sam', 'r1'], zin: 'R1 leest het begin: 203.0.113. De tabel zegt: geef het aan R2.' },
  { pakket: 'r2', dns: 'geen', tabel: 'r2', rij: 1, kruis: false, pad: ['sam', 'r1', 'r2'], zin: 'R2 kent Sam niet en de server ook niet. Zijn tabel zegt alleen: R3.' },
  { pakket: 'r3', dns: 'geen', tabel: 'r3', rij: 1, kruis: false, pad: ['sam', 'r1', 'r2', 'r3'], zin: 'R3 ziet 203.0.113: dit is zijn eigen netwerk. Bezorgen.' },
  { pakket: 'srv', dns: 'geen', tabel: null, rij: -1, kruis: false, pad: ['sam', 'r1', 'r2', 'r3', 'srv'], zin: 'Aangekomen na 3 routers. Geen router kende de hele route.' },
]
const storing: Beeld[] = [
  { pakket: 'r1', dns: 'geen', tabel: 'r1', rij: -1, kruis: true, pad: ['sam', 'r1'], zin: 'R2 is uitgevallen. Wat doet R1 met het pakketje?' },
  { pakket: 'r1', dns: 'geen', tabel: 'r1', rij: 2, kruis: true, pad: ['sam', 'r1'], zin: 'R1 neemt de reserveregel: geef het pakketje aan R4.' },
  { pakket: 'r4', dns: 'geen', tabel: 'r4', rij: 1, kruis: true, pad: ['sam', 'r1', 'r4'], zin: 'R4 leest 203.0.113 en geeft het door aan R3.' },
  { pakket: 'r3', dns: 'geen', tabel: 'r3', rij: 1, kruis: true, pad: ['sam', 'r1', 'r4', 'r3'], zin: 'R3 ziet dat het pakketje voor zijn eigen netwerk is. Bezorgen.' },
  { pakket: 'srv', dns: 'geen', tabel: null, rij: -1, kruis: true, pad: ['sam', 'r1', 'r4', 'r3', 'srv'], zin: 'Een andere weg, en het komt toch aan. Niemand hoefde de hele route te kennen.' },
]

const beelden = computed(() => (props.modus === 'storing' ? storing : normaal))
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(beelden.value.length - 1, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const b = computed(() => beelden.value[stap.value])

function op(a: Knoop, k: Knoop) {
  const p = b.value.pad
  for (let i = 0; i < p.length - 1; i++) {
    if ((p[i] === a && p[i + 1] === k) || (p[i] === k && p[i + 1] === a)) return true
  }
  return false
}
function dnsLijn(a: Knoop, k: Knoop) {
  return b.value.dns !== 'geen' && ((a === 'sam' && k === 'dns') || (a === 'dns' && k === 'sam'))
}
const pakketPlek = computed(() => {
  const k = b.value.pakket
  if (!k) return { x: knopen.value.sam.x, y: knopen.value.sam.y - 50 }
  return { x: knopen.value[k].x, y: knopen.value[k].y - 46 }
})
const tabel = computed(() => (b.value.tabel ? tabellen[b.value.tabel] : null))
function uit(k: Knoop) { return b.value.kruis && k === 'r2' }
</script>

<template>
  <div class="pr">
    <svg :viewBox="smal ? '0 0 436 560' : '0 0 848 262'" :width="smal ? undefined : 848" :height="smal ? undefined : 262" class="pr-svg">
      <line
        v-for="(l, i) in lijnen" :key="i"
        :x1="knopen[l[0]].x" :y1="knopen[l[0]].y" :x2="knopen[l[1]].x" :y2="knopen[l[1]].y"
        class="pr-lijn" :class="{ 'is-pad': op(l[0], l[1]), 'is-dns': dnsLijn(l[0], l[1]) }"
      />
      <g v-for="(k, naam) in knopen" :key="naam" :class="{ 'pr-uit': uit(naam as Knoop) }">
        <rect
          :x="k.x - k.w / 2" :y="k.y - 25" :width="k.w" height="50" rx="6"
          class="pr-knoop" :class="{ 'is-hier': b.pakket === naam, 'is-dns': naam === 'dns' && b.dns !== 'geen' }"
        />
        <text :x="k.x" :y="(k.sub || uit(naam as Knoop)) ? k.y - 2 : k.y + 7" class="pr-naam" text-anchor="middle">{{ k.naam }}</text>
        <text v-if="k.sub" :x="k.x" :y="k.y + 18" class="pr-sub" text-anchor="middle">{{ k.sub }}</text>
        <text v-if="uit(naam as Knoop)" :x="k.x" :y="k.y + 18" class="pr-sub" text-anchor="middle">uitgevallen</text>
      </g>
      <g class="pr-pakket" :class="{ 'is-weg': !b.pakket }" :style="{ transform: `translate(${pakketPlek.x}px, ${pakketPlek.y}px)` }">
        <rect x="-17" y="-12" width="34" height="24" rx="4" />
        <path d="M-17 -12 L0 2 L17 -12" fill="none" />
      </g>
    </svg>
    <div class="pr-onder">
      <div class="pr-kaart" :class="{ 'is-aan': stap >= (props.modus === 'storing' ? 0 : 3) }">
        <div><span class="pr-k">Aan</span> <b class="pr-begin">203.0.113</b>.80</div>
        <div><span class="pr-k">Van</span> 192.0.2.10</div>
      </div>
      <table class="pr-tabel" :class="{ 'is-aan': tabel }">
        <thead><tr><th>begint met</th><th>geef door aan</th></tr></thead>
        <tbody>
          <tr v-for="(r, i) in tabel ?? []" :key="i" :class="{ 'is-rij': i === b.rij, 'is-stuk': b.kruis && b.tabel === 'r1' && i === 1 }">
            <td>{{ r.begin }}</td><td>{{ r.naar }}</td>
          </tr>
        </tbody>
      </table>
      <p class="pr-zin">{{ b.zin }}</p>
    </div>
  </div>
</template>

<style>
.pr { margin-top: -6px; }
.pr-svg { display: block; }
.pr-lijn { stroke: var(--c-sage); stroke-width: 4; transition: stroke 0.4s ease; }
.pr-lijn.is-pad { stroke: var(--c-forest); stroke-width: 6; }
.pr-lijn.is-dns { stroke: var(--c-sunflower); stroke-width: 6; }
.pr-knoop { fill: var(--c-sage); transition: fill 0.4s ease; }
.pr-knoop.is-hier { fill: var(--c-forest); }
.pr-knoop.is-dns { fill: var(--c-sunflower); }
.pr-naam { font-size: 20px; font-weight: 900; fill: var(--c-ink); }
.pr-sub { font-size: 16px; font-weight: 700; fill: var(--c-forest); }
.pr-knoop.is-hier + .pr-naam { fill: var(--c-cream); }
.pr-knoop.is-hier + .pr-naam + .pr-sub { fill: var(--c-sage); }
.pr-uit .pr-sub { font-size: 15px; }
.pr-uit rect { fill: var(--c-cream); stroke: var(--c-moss); stroke-width: 3; stroke-dasharray: 6 5; }
.pr-uit .pr-naam { fill: var(--c-moss); }
.pr-pakket { transition: transform 0.7s cubic-bezier(0.65, 0, 0.35, 1), opacity 0.3s ease; }
.pr-pakket.is-weg { opacity: 0; }
.pr-pakket rect { fill: var(--c-sunflower); stroke: var(--c-ink); stroke-width: 2; }
.pr-pakket path { stroke: var(--c-ink); stroke-width: 2; }
.pr-onder { display: flex; gap: 28px; align-items: flex-start; min-height: 120px; }
.pr-kaart {
  flex: none;
  width: 250px;
  font-size: 22px;
  font-variant-numeric: tabular-nums;
  border: 3px solid var(--c-forest);
  border-radius: var(--r-sm);
  padding: 8px 14px;
  opacity: 0;
  transition: opacity 0.4s ease;
}
.pr-kaart.is-aan { opacity: 1; }
.pr-k { display: inline-block; width: 3em; font-weight: 700; color: var(--c-moss); }
.pr-begin { background: var(--c-sunflower); border-radius: 4px; padding: 0 4px; }
.slidev-layout table.pr-tabel { margin: 0; font-size: 20px; opacity: 0; transition: opacity 0.3s ease; flex: none; }
.slidev-layout table.pr-tabel.is-aan { opacity: 1; }
.pr-tabel td, .pr-tabel th { padding: 3px 18px 3px 8px; }
.pr-tabel tr.is-rij td { background: var(--c-sunflower); font-weight: 700; }
.pr-tabel tr.is-stuk td { text-decoration: line-through; background: transparent; font-weight: 300; }
.slidev-layout p.pr-zin { flex: 1; margin: 0; font-size: 22px; line-height: 1.3; }
@container dia (max-width: 700px) {
  .pr-svg { width: 100%; height: auto; }
  .pr-onder { flex-direction: column; gap: 12px; min-height: 0; }
  .pr-kaart { width: auto; align-self: stretch; box-sizing: border-box; }
  .slidev-layout table.pr-tabel { align-self: stretch; }
  .pr-uit .pr-sub { font-size: 16px; }
  .slidev-layout p.pr-zin { font-size: 20px; }
}
</style>
