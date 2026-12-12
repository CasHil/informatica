<script setup lang="ts">
/**
 * Een eindige automaat als tekening: toestanden (ringen), overgangen (pijlen met
 * symbolen), een pijl naar de begintoestand en een dubbele ring voor een
 * eindtoestand. Zelfstandig onderdeel: geen andere onderdelen nodig.
 *
 *   <AutomaatTekening
 *     :toestanden="[{ naam: 'q0', x: 120, y: 110 }, { naam: 'q1', x: 400, y: 110, eind: true }]"
 *     :overgangen="[{ van: 'q0', naar: 'q1', symbolen: 'a' }, { van: 'q1', naar: 'q1', symbolen: 'a,b' }]"
 *     begin="q0" huidig="q1" :actief="[0]" :breed="848" :hoog="220" />
 *
 * - Toestanden staan op een eigen plek (x, y) in een tekenvlak van `breed` bij `hoog`.
 * - Een overgang tussen twee verschillende toestanden is recht, of gebogen met `buig`
 *   (pixels; als er ook een pijl terug is, buigt hij vanzelf). Een lus (van = naar)
 *   staat standaard boven de toestand; zet `lus: 'onder'` voor eronder. Boven of onder
 *   een lus is ongeveer 90 pixels ruimte nodig.
 * - `huidig`: de toestand waar de automaat nu is (donker). `stijl` kleurt die toestand:
 *   'goed' (geaccepteerd, zonnebloem) of 'af' (afgewezen, inkt).
 * - `actief`: nummers (vanaf 0) van overgangen die oplichten.
 * - `markeer`: namen van toestanden die oplichten (zonnebloem).
 * - `beginBoven`: de pijl naar de begintoestand komt van boven in plaats van van links.
 * Het beeld hangt alleen af van de props, dus het werkt bij vooruit, terug en springen.
 */
import { computed, inject, ref, type Ref } from 'vue'

interface Toestand { naam: string; x: number; y: number; eind?: boolean }
interface Overgang { van: string; naar: string; symbolen: string; buig?: number; lus?: 'boven' | 'onder' }

const props = withDefaults(defineProps<{
  toestanden: Toestand[]
  overgangen: Overgang[]
  begin: string
  huidig?: string | null
  stijl?: '' | 'goed' | 'af'
  actief?: number[]
  markeer?: string[]
  beginBoven?: boolean
  breed?: number
  hoog?: number
}>(), {
  huidig: null,
  stijl: '',
  actief: () => [],
  markeer: () => [],
  beginBoven: false,
  breed: 848,
  hoog: 220,
})

const R = 32
// Op de telefoon staat de tekening kleiner dan op de slide; de letters groeien mee zodat ze leesbaar blijven (op 960 breed: de oude maten).
const stageBreedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const schaal = computed(() => Math.min(1, (stageBreedte.value - 40) / props.breed))
const tekstPx = (basis: number) => Math.max(basis, Math.ceil(16.5 / schaal.value))
const uid = `at${Math.random().toString(36).slice(2, 8)}`

const plek = computed(() => {
  const m: Record<string, Toestand> = {}
  for (const t of props.toestanden) m[t.naam] = t
  return m
})

function naar(a: { x: number; y: number }, b: { x: number; y: number }, afstand: number) {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const l = Math.hypot(dx, dy) || 1
  return { x: a.x + (dx / l) * afstand, y: a.y + (dy / l) * afstand }
}

const pijlen = computed(() => props.overgangen.map((o, i) => {
  const a = plek.value[o.van]
  const b = plek.value[o.naar]
  if (!a || !b) return { d: '', lx: 0, ly: 0, tekst: o.symbolen.split(',').join(', '), i }
  const tekst = o.symbolen.split(',').map(s => s.trim()).join(', ')
  if (o.van === o.naar) {
    const w = o.lus === 'onder' ? 1 : -1
    const s = { x: a.x - 0.574 * R, y: a.y + w * 0.819 * R }
    const e = { x: a.x + 0.574 * (R + 3), y: a.y + w * 0.819 * (R + 3) }
    const d = `M${s.x},${s.y} C${a.x - 46},${a.y + w * (R + 56)} ${a.x + 46},${a.y + w * (R + 56)} ${e.x},${e.y}`
    return { d, lx: a.x, ly: a.y + w * (R + 56), tekst, i }
  }
  const dx = b.x - a.x
  const dy = b.y - a.y
  const l = Math.hypot(dx, dy)
  const nx = -dy / l
  const ny = dx / l
  const heeftTerug = props.overgangen.some(p => p.van === o.naar && p.naar === o.van)
  const buig = o.buig ?? (heeftTerug ? 30 : 0)
  const cx = (a.x + b.x) / 2 + nx * buig * 2
  const cy = (a.y + b.y) / 2 + ny * buig * 2
  const s = naar(a, { x: cx, y: cy }, R)
  const e = naar(b, { x: cx, y: cy }, R + 3)
  const mx = 0.25 * s.x + 0.5 * cx + 0.25 * e.x
  const my = 0.25 * s.y + 0.5 * cy + 0.25 * e.y
  const zijde = buig > 0 ? 1 : buig < 0 ? -1 : (ny <= 0 ? 1 : -1)
  return {
    d: `M${s.x},${s.y} Q${cx},${cy} ${e.x},${e.y}`,
    lx: mx + zijde * nx * 20,
    ly: my + zijde * ny * 20,
    tekst,
    i,
  }
}))

const beginPijl = computed(() => {
  const t = plek.value[props.begin]
  if (!t) return ''
  return props.beginBoven
    ? `M${t.x},${t.y - R - 48} L${t.x},${t.y - R - 3}`
    : `M${t.x - R - 52},${t.y} L${t.x - R - 3},${t.y}`
})

function klasse(t: Toestand) {
  const c: string[] = []
  if (props.huidig === t.naam) {
    c.push('is-nu')
    if (props.stijl) c.push(`is-${props.stijl}`)
  }
  if (props.markeer.includes(t.naam)) c.push('is-markeer')
  return c
}
</script>

<template>
  <svg class="at" :viewBox="`0 0 ${breed} ${hoog}`" :width="breed" role="img" aria-label="Eindige automaat" :style="{ '--at-naam': tekstPx(22) + 'px', '--at-symbool': tekstPx(24) + 'px' }">
    <defs>
      <marker :id="`${uid}-n`" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="12" markerHeight="12" orient="auto" markerUnits="userSpaceOnUse">
        <path d="M0,0 L10,5 L0,10 z" class="at-kop" />
      </marker>
      <marker :id="`${uid}-a`" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="14" markerHeight="14" orient="auto" markerUnits="userSpaceOnUse">
        <path d="M0,0 L10,5 L0,10 z" class="at-kop is-actief" />
      </marker>
    </defs>
    <path :d="beginPijl" class="at-pijl" :marker-end="`url(#${uid}-n)`" />
    <g v-for="p in pijlen" :key="p.i" :class="{ 'is-actief': actief.includes(p.i) }">
      <path v-if="actief.includes(p.i)" :d="p.d" class="at-gloed" />
      <path :d="p.d" class="at-pijl" :marker-end="`url(#${uid}-${actief.includes(p.i) ? 'a' : 'n'})`" />
      <text :x="p.lx" :y="p.ly" class="at-symbool" text-anchor="middle" dominant-baseline="central">{{ p.tekst }}</text>
    </g>
    <g v-for="t in toestanden" :key="t.naam" class="at-toestand" :class="klasse(t)">
      <circle :cx="t.x" :cy="t.y" :r="R" class="at-ring" />
      <circle v-if="t.eind" :cx="t.x" :cy="t.y" :r="R - 7" class="at-binnen" />
      <text :x="t.x" :y="t.y" text-anchor="middle" dominant-baseline="central" class="at-naam">{{ t.naam }}</text>
    </g>
  </svg>
</template>

<style>
.at { display: block; max-width: 100%; height: auto; overflow: visible; }
.at-pijl { fill: none; stroke: var(--c-moss); stroke-width: 3; }
.at-gloed { fill: none; stroke: var(--c-sunflower); stroke-width: 11; stroke-linecap: round; opacity: 0.85; }
.at g.is-actief > .at-pijl { stroke: var(--c-forest); stroke-width: 4; }
.at-kop { fill: var(--c-moss); }
.at-kop.is-actief { fill: var(--c-forest); }
.at-symbool {
  font-family: var(--f-mono);
  font-size: var(--at-symbool, 24px);
  font-weight: 700;
  fill: var(--c-forest);
  paint-order: stroke;
  stroke: var(--c-cream);
  stroke-width: 7px;
  stroke-linejoin: round;
}
.at-ring { fill: var(--c-cream); stroke: var(--c-forest); stroke-width: 3; transition: fill 0.3s ease; }
.at-binnen { fill: none; stroke: var(--c-forest); stroke-width: 2.5; }
.at-naam { font-family: var(--f-sans); font-size: var(--at-naam, 22px); font-weight: 700; fill: var(--c-ink); }
.at-toestand.is-markeer .at-ring { fill: var(--c-sunflower); }
.at-toestand.is-nu .at-ring { fill: var(--c-forest); }
.at-toestand.is-nu .at-binnen { stroke: var(--c-cream); }
.at-toestand.is-nu .at-naam { fill: var(--c-cream); }
.at-toestand.is-nu.is-goed .at-ring { fill: var(--c-sunflower); }
.at-toestand.is-nu.is-goed .at-binnen { stroke: var(--c-ink); }
.at-toestand.is-nu.is-goed .at-naam { fill: var(--c-ink); }
.at-toestand.is-nu.is-af .at-ring { fill: var(--c-ink); }
</style>
