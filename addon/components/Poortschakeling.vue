<script setup lang="ts">
/**
 * Een schakeling van poorten die de docent bedient. Het beeld hangt alleen af van het
 * kliknummer: elke klik zet de ingangen op de volgende rij van `reeks` en toont daarmee
 * de nieuwe waarde op elke draad. Terugstappen en direct naar de slide springen werkt,
 * ook bij een flipflop: het beeld speelt de hele reeks opnieuw af vanaf het begin.
 * Met `eigen` kan de docent daarnaast zelf een ingang aanklikken (dat verdwijnt bij de volgende klik).
 *
 * Draden staan als namen: een poort leest uit een ingang of uit een andere poort.
 * Een poort die uit een poort rechts van zichzelf leest (terugkoppeling) gebruikt `lane`,
 * de hoogte van de lus.
 *
 * <Poortschakeling :ingangen="['A','B']" :reeks="[[0,0],[0,1]]"
 *   :poorten="[{ id: 'x', type: 'XOR', in: ['A','B'], x: 200, y: 40 }]"
 *   :uitgangen="[{ naam: 'som', van: 'x' }]" />
 *
 * Zet `clicks:` op de slide gelijk aan het hoogste kliknummer dat iets verandert.
 */
import { computed, inject, ref, watch, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Poort {
  id: string
  type: 'AND' | 'OR' | 'NOT' | 'XOR' | 'NOR'
  in: string[]
  x: number
  y: number
  /** Hoogte van de lus voor ingangen die van rechts komen. */
  lane?: number
  /** Kliknummer vanaf wanneer de poort zichtbaar is. */
  toon?: number
}
interface Uitgang { naam: string; van: string; toon?: number }
interface Kader { x: number; y: number; b: number; h: number; naam: string; toon?: number }

const props = withDefaults(defineProps<{
  ingangen: string[]
  poorten: Poort[]
  uitgangen: Uitgang[]
  reeks?: number[][]
  /** Alternatief voor `reeks`: een rij gebeurtenissen. Een lijst getallen zet de ingangen, een 0 is één tik waarin alle poorten tegelijk bijwerken. */
  gebeurtenissen?: (number[] | 0)[]
  /** Beginwaarden van poorten, bij `gebeurtenissen`. */
  begin?: Record<string, number>
  kaders?: Kader[]
  /** Tekst onder het beeld, per kliknummer (de laatste blijft staan). */
  tekst?: string[]
  /** De docent kan de ingangen zelf aanklikken. */
  eigen?: boolean
  /** De reeks schuift pas door vanaf deze klik (klik `vanaf + 1` toont rij 1). */
  vanaf?: number
  breed?: number
  hoog?: number
  /** Hoogte van elke ingang; standaard gelijkmatig. */
  iy?: number[]
}>(), { eigen: false, vanaf: 0, breed: 840, hoog: 300 })

const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => breedte.value < 700)
// Smal scherm: de poorten schuiven horizontaal naar elkaar toe (ze houden hun grootte), zodat de tekst leesbaar blijft.
const maxX = computed(() => Math.max(1, ...props.poorten.map(p => p.x)))
const rechts = computed(() => 84 + 60 + 26 + Math.max(0, ...props.uitgangen.map(u => u.naam.length)) * 11 + 10)
const fx = computed(() => (smal.value ? Math.min(1, Math.max(0.35, (breedte.value - 20 - rechts.value) / maxX.value)) : 1))
const vb = computed(() => (smal.value ? Math.min(props.breed, Math.ceil(maxX.value * fx.value + rechts.value)) : props.breed))
const px = (p: Poort) => p.x * fx.value
const naamRegels = (n: string) => { const i = n.indexOf(' '); return i < 0 ? [n, ''] : [n.slice(0, i), n.slice(i + 1)] }
const kb = (k: Kader) => (smal.value ? (k.b - 84) * fx.value + 84 : k.b)
const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)
const lengte = computed(() => (props.gebeurtenissen ?? props.reeks ?? []).length)
const stap = computed(() => Math.min(Math.max(0, klik.value - props.vanaf), lengte.value - 1))

/** Wat de docent zelf heeft aangeklikt sinds de laatste klik, in volgorde: elke ingreep is een nieuwe rij. */
const ingrepen = ref<number[][]>([])
watch(stap, () => { ingrepen.value = [] })

const BW = 84
function maat(p: Poort) {
  return { w: BW, h: p.in.length === 1 ? 44 : 60 }
}
const inY = computed(() =>
  props.iy ?? props.ingangen.map((_, i) => 40 + i * ((props.hoog - 80) / Math.max(1, props.ingangen.length - 1))))
const poortVan = computed(() => Object.fromEntries(props.poorten.map(p => [p.id, p])))

function ev(type: string, a: number[]): number {
  switch (type) {
    case 'AND': return a.every(v => v === 1) ? 1 : 0
    case 'OR': return a.some(v => v === 1) ? 1 : 0
    case 'NOT': return a[0] === 1 ? 0 : 1
    case 'XOR': return a.reduce((s, v) => s + v, 0) % 2
    case 'NOR': return a.some(v => v === 1) ? 0 : 1
  }
  return 0
}

/** Rekent elke poort een keer uit en geeft terug of er iets veranderde. */
function werkPoortenBij(w: Record<string, number>) {
  let veranderd = false
  for (const p of props.poorten) {
    const nieuw = ev(p.type, p.in.map(n => w[n] ?? 0))
    if (nieuw !== w[p.id]) { w[p.id] = nieuw; veranderd = true }
  }
  return veranderd
}

/** Speel de reeks af; een flipflop onthoudt de uitkomst van de vorige rij. */
const waarden = computed<Record<string, number>>(() => {
  if (props.gebeurtenissen) return speelTikken(props.gebeurtenissen.slice(0, stap.value + 1))
  const rijen = (props.reeks ?? []).slice(0, stap.value + 1)
  rijen.push(...ingrepen.value)
  const w: Record<string, number> = {}
  for (const p of props.poorten) w[p.id] = 0
  for (const rij of rijen) {
    props.ingangen.forEach((n, i) => { w[n] = rij[i] })
    for (let ronde = 0; ronde < 12 && werkPoortenBij(w); ronde++);
  }
  return w
})

const bronNummer = (naam: string) => [...props.ingangen, ...props.poorten.map(p => p.id)].indexOf(naam)
function speelTikken(gebeurtenissen: (number[] | 0)[]): Record<string, number> {
  let w: Record<string, number> = {}
  for (const p of props.poorten) w[p.id] = props.begin?.[p.id] ?? 0
  for (const e of gebeurtenissen) {
    if (Array.isArray(e)) props.ingangen.forEach((n, i) => { w[n] = e[i] })
    else {
      const nieuw: Record<string, number> = { ...w }
      for (const p of props.poorten) nieuw[p.id] = ev(p.type, p.in.map(n => w[n] ?? 0))
      w = nieuw
    }
  }
  return w
}
const toonbaar = (t?: number) => klik.value >= (t ?? 0)

function uitPunt(naam: string): [number, number] {
  const i = props.ingangen.indexOf(naam)
  if (i >= 0) return [48, inY.value[i]]
  const p = poortVan.value[naam]
  const m = maat(p)
  return [px(p) + m.w, p.y + m.h / 2]
}
/** Waar de draad de poort raakt: bij OR, XOR en NOR ligt de gebogen rug een paar punten naar rechts. */
const rugX = (p: Poort) => (p.type === 'AND' || p.type === 'NOT' ? 0 : p.type === 'XOR' ? 5 : 7)
function inPunt(p: Poort, i: number): [number, number] {
  const m = maat(p)
  return [px(p) + rugX(p), p.y + (m.h * (i + 1)) / (p.in.length + 1)]
}

/** De vorm van de poort zoals in K2.1: rechte rug voor AND, gebogen rug voor OR, rondje voor NOR en NOT. De naam staat erin. */
function vorm(p: Poort): string {
  const { w, h } = maat(p)
  const rondje = p.type === 'NOR' || p.type === 'NOT' ? 10 : 0
  const e = w - rondje
  switch (p.type) {
    case 'AND': return `M0,0 H${e - h / 2} A${h / 2},${h / 2} 0 0 1 ${e - h / 2},${h} H0 Z`
    case 'NOT': return `M0,0 L${e},${h / 2} L0,${h} Z`
    case 'XOR': return `M8,0 Q${e * 0.6},0 ${e},${h / 2} Q${e * 0.6},${h} 8,${h} Q23,${h / 2} 8,0 Z`
    default: return `M0,0 Q${e * 0.6},0 ${e},${h / 2} Q${e * 0.6},${h} 0,${h} Q15,${h / 2} 0,0 Z`
  }
}
const rugBoog = (p: Poort) => { const h = maat(p).h; return `M0,0 Q15,${h / 2} 0,${h}` }
const heeftRondje = (p: Poort) => p.type === 'NOR' || p.type === 'NOT'

const draden = computed(() => {
  const uit: { d: string; waarde: number; sleutel: string }[] = []
  for (const p of props.poorten) {
    if (!toonbaar(p.toon)) continue
    p.in.forEach((bron, i) => {
      const bp = poortVan.value[bron]
      if (bp && !toonbaar(bp.toon)) return
      const [sx, sy] = uitPunt(bron)
      const [tx, ty] = inPunt(p, i)
      let d: string
      if (bp && sx > tx - 10) {
        const lane = p.lane ?? Math.min(sy, ty) - 36
        const o = 8 * (bronNummer(bron) % 4)
        d = `M${sx},${sy} H${sx + 20 + o} V${lane} H${tx - 24 - o} V${ty} H${tx}`
      } else {
        const mx = tx - 14 - 10 * (bronNummer(bron) % 5)
        d = `M${sx},${sy} H${mx} V${ty} H${tx}`
      }
      uit.push({ d, waarde: waarden.value[bron] ?? 0, sleutel: `${p.id}-${i}` })
    })
  }
  return uit
})

function lampPlek(u: Uitgang): [number, number] {
  const [x, y] = uitPunt(u.van)
  return [x + 60, y]
}

function zetIngang(i: number) {
  if (!props.eigen || !props.reeks) return
  const huidig = ingrepen.value.at(-1) ?? props.reeks[stap.value]
  const kopie = [...huidig]
  kopie[i] = kopie[i] === 1 ? 0 : 1
  ingrepen.value = [...ingrepen.value, kopie]
}

const onderschrift = computed(() => props.tekst?.[Math.min(klik.value, (props.tekst?.length ?? 1) - 1)] ?? '')
</script>

<template>
  <div class="schk">
    <svg :viewBox="`0 0 ${vb} ${hoog}`" :width="vb" :height="hoog" role="img" :aria-label="`Schakeling van poorten. ${onderschrift}`">
      <g v-for="(k, i) in kaders ?? []" :key="'k' + i" v-show="toonbaar(k.toon)">
        <rect :x="k.x * fx" :y="k.y" :width="kb(k)" :height="k.h" rx="10" class="schk-kader" />
        <text v-if="!smal" :x="k.x * fx + 10" :y="k.y + 20" class="schk-kadernaam">{{ k.naam }}</text>
        <text v-else :x="k.x * fx + 4" :y="k.y - 22" class="schk-kadernaam">
          <tspan :x="k.x * fx + 4">{{ naamRegels(k.naam)[0] }}</tspan><tspan :x="k.x * fx + 4" dy="18">{{ naamRegels(k.naam)[1] }}</tspan>
        </text>
      </g>
      <path v-for="dr in draden" :key="dr.sleutel" :d="dr.d" class="schk-draad" :class="{ 'is-aan': dr.waarde === 1 }" />
      <g v-for="(n, i) in ingangen" :key="n" :class="{ 'schk-wissel': eigen }" @click="zetIngang(i)">
        <text x="4" :y="inY[i] - 24" class="schk-naam">{{ n }}</text>
        <rect v-if="smal && eigen" x="0" :y="inY[i] - 21" width="52" height="42" fill="transparent" />
        <rect :x="4" :y="inY[i] - 17" width="44" height="34" rx="6" class="schk-ingang" :class="{ 'is-aan': waarden[n] === 1 }" />
        <text :x="26" :y="inY[i] + 8" text-anchor="middle" class="schk-cijfer" :class="{ 'is-aan': waarden[n] === 1 }">{{ waarden[n] }}</text>
      </g>
      <g v-for="p in poorten" v-show="toonbaar(p.toon)" :key="p.id">
        <g :transform="`translate(${px(p)},${p.y})`">
          <path v-if="p.type === 'XOR'" :d="rugBoog(p)" class="schk-rug" />
          <path :d="vorm(p)" class="schk-poort" :class="{ 'is-aan': waarden[p.id] === 1 }" />
          <circle v-if="heeftRondje(p)" :cx="maat(p).w - 5" :cy="maat(p).h / 2" r="5" class="schk-poort" :class="{ 'is-aan': waarden[p.id] === 1 }" />
        </g>
        <text :x="px(p) + (p.type === 'AND' ? 34 : p.type === 'NOT' ? 18 : 42)" :y="p.y + maat(p).h / 2 + 6" text-anchor="middle" class="schk-type" :class="{ 'is-aan': waarden[p.id] === 1 }">{{ p.type }}</text>
        <text :x="px(p) + maat(p).w + 6" :y="p.y + maat(p).h / 2 - 7" class="schk-waarde">{{ waarden[p.id] }}</text>
      </g>
      <g v-for="u in uitgangen" v-show="toonbaar(u.toon)" :key="u.naam">
        <path :d="`M${uitPunt(u.van)[0]},${uitPunt(u.van)[1]} H${lampPlek(u)[0] - 16}`" class="schk-draad" :class="{ 'is-aan': waarden[u.van] === 1 }" />
        <circle :cx="lampPlek(u)[0]" :cy="lampPlek(u)[1]" r="16" class="schk-lamp" :class="{ 'is-aan': waarden[u.van] === 1 }" />
        <text :x="lampPlek(u)[0]" :y="lampPlek(u)[1] + 7" text-anchor="middle" class="schk-lampcijfer">{{ waarden[u.van] }}</text>
        <text :x="lampPlek(u)[0] + 26" :y="lampPlek(u)[1] + 7" class="schk-naam">{{ u.naam }}</text>
      </g>
    </svg>
    <p v-if="tekst" class="schk-tekst">{{ onderschrift }}</p>
  </div>
</template>

<style>
.schk svg { display: block; max-width: 100%; height: auto; }
.schk-draad { fill: none; stroke: var(--c-sage); stroke-width: 4; stroke-linejoin: round; transition: stroke 0.3s ease; }
.schk-draad.is-aan { stroke: var(--c-moss); stroke-width: 6; }
.schk-poort { fill: var(--c-sage); stroke: var(--c-forest); stroke-width: 2.5; transition: fill 0.3s ease; }
.schk-rug { fill: none; stroke: var(--c-forest); stroke-width: 2.5; }
.schk-poort.is-aan { fill: var(--c-forest); }
.schk-type { font-size: 18px; font-weight: 700; fill: var(--c-ink); transition: fill 0.3s ease; }
.schk-type.is-aan { fill: var(--c-cream); }
.schk-waarde { font-size: 18px; font-weight: 700; fill: var(--c-forest); }
.schk-naam { font-size: 20px; font-weight: 700; fill: var(--c-forest); }
.schk-ingang { fill: var(--c-cream); stroke: var(--c-forest); stroke-width: 3; }
.schk-ingang.is-aan { fill: var(--c-forest); }
.schk-cijfer { font-size: 24px; font-weight: 700; fill: var(--c-forest); }
.schk-cijfer.is-aan { fill: var(--c-cream); }
.schk-wissel { cursor: pointer; }
.schk-lamp { fill: var(--c-cream); stroke: var(--c-forest); stroke-width: 3; transition: fill 0.3s ease; }
.schk-lamp.is-aan { fill: var(--c-sunflower); }
.schk-lampcijfer { font-size: 20px; font-weight: 700; fill: var(--c-ink); }
.schk-kader { fill: none; stroke: var(--c-moss); stroke-width: 2; stroke-dasharray: 8 6; }
.schk-kadernaam { font-size: 17px; fill: var(--c-moss); font-weight: 700; }
.slidev-layout p.schk-tekst { font-size: var(--t-body); min-height: 1.6em; margin-top: 6px; color: var(--c-ink); }
</style>
