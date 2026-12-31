<script setup lang="ts">
/**
 * Eindige automaat: toestanden als cirkels, overgangen als pijlen met een label,
 * de huidige toestand licht op en een invoerstrook wordt symbool voor symbool gelezen.
 *
 * Twee manieren om hem te gebruiken:
 *
 * 1. Klikgestuurd. De toestand is een zuivere functie van het kliknummer, dus
 *    terug, vooruit en direct naar de slide springen geven altijd hetzelfde beeld.
 *    - `stap` bij een toestand of overgang: vanaf dat kliknummer is hij zichtbaar
 *      (zonder `stap` direct). Zo teken je een diagram klik voor klik.
 *    - `lees`: bij dat kliknummer verschijnt de invoerstrook. Elke klik daarna
 *      leest één symbool. Zet `clicks:` op de slide op `lees` + aantal symbolen.
 *
 * 2. Docent bedient (`bedien`). Er staat een knop per symbool; elke druk voert dat
 *    symbool in en de automaat doet direct een stap. "Terug" en "Opnieuw" bestaan ook.
 *    Het beeld hangt dan niet aan het kliknummer.
 *
 * Toestand: { id, x, y, begin?, eind?, stap?, beginVan? }  (beginVan: 'links' | 'boven' | 'onder')
 * Overgang: { van, naar, label, stap?, buig?, lus? }       (label: symbolen met komma's, bv. "munt, duw";
 *                                                           buig: getal, kromming in beeldpunten;
 *                                                           lus: 'boven' | 'onder' | 'links' | 'rechts')
 * Invoer: een lijst symbolen, of een tekst met spaties ("munt duw munt"), of een tekst
 * zonder spaties waarvan elk teken een symbool is ("abba").
 * Heeft een toestand geen pijl voor het symbool, dan staat de automaat "vast" en zegt het beeld dat.
 * Met `uitslag` staat na het laatste symbool of de invoer geaccepteerd of afgewezen is.
 * `labelStap` en `plaatjeStap` laten de labels of het hele plaatje pas bij een bepaalde klik verschijnen.
 * Een negatieve `lees` (bv. -4 bij vier symbolen) laat de hele invoer al gelezen zijn bij klik 0.
 *
 * <Automaat
 *   :toestanden="[{ id: 'dicht', x: 150, y: 140, begin: true }, { id: 'open', x: 650, y: 140 }]"
 *   :overgangen="[
 *     { van: 'dicht', naar: 'open', label: 'munt' },
 *     { van: 'open', naar: 'dicht', label: 'duw' },
 *     { van: 'dicht', naar: 'dicht', label: 'duw', lus: 'boven' },
 *   ]"
 *   invoer="munt duw duw" :lees="1" />
 */
import { computed, inject, ref, type Ref, useId } from 'vue'
import { useSlideContext } from '@slidev/client'
import { vind } from '../gedeeld/vind'

const kopId = `aut-kop-${useId()}`

interface Toestand {
  id: string
  x: number
  y: number
  begin?: boolean
  eind?: boolean
  stap?: number
  /** Kliknummer waarop de beginpijl verschijnt; standaard gelijk aan `stap`. */
  beginStap?: number
  beginVan?: 'links' | 'boven' | 'onder'
}
interface Overgang {
  van: string
  naar: string
  label: string
  stap?: number
  buig?: number
  lus?: 'boven' | 'onder' | 'links' | 'rechts'
}

const props = withDefaults(defineProps<{
  toestanden: Toestand[]
  overgangen: Overgang[]
  invoer?: string | string[]
  lees?: number
  uitslag?: boolean
  /** Tekst voor geaccepteerd en afgewezen, bv. ['Ja', 'Nee']. */
  uitslagTekst?: [string, string]
  /** Vanaf dit kliknummer staan de labels bij de pijlen (standaard direct). */
  labelStap?: number
  /** Vanaf dit kliknummer staat het plaatje er (standaard direct); de invoerstrook staat er altijd. */
  plaatjeStap?: number
  bedien?: boolean
  /** Symbolen voor de knoppen in bedien-modus; standaard alle symbolen uit de labels. */
  alfabet?: string[]
  breedte?: number
  hoogte?: number
}>(), {
  invoer: () => [],
  lees: 0,
  uitslag: false,
  uitslagTekst: () => ['Geaccepteerd', 'Afgewezen'],
  labelStap: 0,
  plaatjeStap: 0,
  bedien: false,
  breedte: 860,
  hoogte: 300,
})

const R = 40
// Op de telefoon staat de tekening kleiner dan op de slide; de letters groeien mee zodat ze leesbaar blijven (op 960 breed: de oude maten).
const stageBreedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const schaal = computed(() => Math.min(1, (stageBreedte.value - 40) / props.breedte))
const tekstPx = (basis: number) => Math.max(basis, Math.ceil(16.5 / schaal.value))
const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)

function symbolen(l: string): string[] {
  return l.split(',').map(s => s.trim()).filter(s => s.length > 0)
}
const alleSymbolen = computed(() => {
  if (props.alfabet) return props.alfabet
  const uit: string[] = []
  for (const o of props.overgangen) for (const s of symbolen(o.label)) if (!uit.includes(s)) uit.push(s)
  return uit
})

const eigen = ref<string[]>([])
const band = computed<string[]>(() => {
  if (props.bedien) return eigen.value
  if (Array.isArray(props.invoer)) return props.invoer
  const t = props.invoer.trim()
  if (t === '') return []
  return t.includes(' ') ? t.split(/\s+/) : t.split('')
})
const pos = computed(() => {
  if (props.bedien) return eigen.value.length
  return Math.min(Math.max(klik.value - props.lees, 0), band.value.length)
})
const bandZichtbaar = computed(() => props.bedien || klik.value >= props.lees)

const beginId = computed(() => props.toestanden.find(t => t.begin)?.id ?? props.toestanden[0]?.id)
const toestand = (id: string) => vind(props.toestanden, t => t.id === id)

/** Voor elke leesstap k: de toestand na k symbolen en de pijl die daarbij gebruikt is. */
const verloop = computed(() => {
  const uit: { staat: string | null, pijl: number | null }[] = [{ staat: beginId.value, pijl: null }]
  for (let k = 0; k < band.value.length; k++) {
    const vorige = uit[k].staat
    if (vorige === null) { uit.push({ staat: null, pijl: null }); continue }
    const i = props.overgangen.findIndex(o => o.van === vorige && symbolen(o.label).includes(band.value[k]))
    uit.push(i < 0 ? { staat: null, pijl: null } : { staat: props.overgangen[i].naar, pijl: i })
  }
  return uit
})
const nu = computed(() => verloop.value[pos.value])
const leest = computed(() => bandZichtbaar.value && (props.bedien || band.value.length > 0))
const vastOp = computed(() => {
  // De toestand waarin de automaat vastliep en het symbool dat geen pijl had.
  if (nu.value.staat !== null) return null
  let k = pos.value
  while (k > 0 && verloop.value[k].staat === null) k--
  return { staat: verloop.value[k].staat as string, symbool: band.value[k] }
})
const heeftEind = computed(() => props.toestanden.some(t => t.eind))
const gelezenAf = computed(() => bandZichtbaar.value && pos.value === band.value.length && band.value.length > 0)
const geaccepteerd = computed(() => nu.value.staat !== null && !!toestand(nu.value.staat).eind)

const zichtbaar = (stap?: number) => klik.value >= (stap ?? 0)
const plaatje = computed(() => klik.value >= props.plaatjeStap)
const labelsAan = computed(() => klik.value >= props.labelStap)

function unit(dx: number, dy: number) {
  const l = Math.hypot(dx, dy) || 1
  return { x: dx / l, y: dy / l }
}
const HOEK = { boven: -90, rechts: 0, onder: 90, links: 180 }

interface Pijl { i: number, d: string, lx: number, ly: number, label: string, stap?: number }
const pijlen = computed<Pijl[]>(() => props.overgangen.map((o, i) => {
  const a = toestand(o.van)
  const b = toestand(o.naar)
  if (o.van === o.naar) {
    const h = (HOEK[o.lus ?? 'boven'] * Math.PI) / 180
    const u = (g: number) => ({ x: Math.cos(h + g), y: Math.sin(h + g) })
    const g1 = 0.62
    const p0 = u(-g1), p1 = u(-0.4), p2 = u(0.4), p3 = u(g1)
    const K = 2.5 * R
    const d = `M ${a.x + R * p0.x} ${a.y + R * p0.y} C ${a.x + K * p1.x} ${a.y + K * p1.y}, ${a.x + K * p2.x} ${a.y + K * p2.y}, ${a.x + (R + 4) * p3.x} ${a.y + (R + 4) * p3.y}`
    const m = u(0)
    const lr = R * 2.0 + 16
    return { i, d, lx: a.x + lr * m.x, ly: a.y + lr * m.y, label: o.label, stap: o.stap }
  }
  const heeftTerug = props.overgangen.some(p => p.van === o.naar && p.naar === o.van)
  const k = o.buig ?? (heeftTerug ? 46 : 0)
  const dir = unit(b.x - a.x, b.y - a.y)
  const n = { x: -dir.y, y: dir.x }
  const mx = (a.x + b.x) / 2 + n.x * k
  const my = (a.y + b.y) / 2 + n.y * k
  const s0 = unit(mx - a.x, my - a.y)
  const s1 = unit(mx - b.x, my - b.y)
  const sx = a.x + s0.x * R, sy = a.y + s0.y * R
  const ex = b.x + s1.x * (R + 4), ey = b.y + s1.y * (R + 4)
  const mid = { x: 0.25 * sx + 0.5 * mx + 0.25 * ex, y: 0.25 * sy + 0.5 * my + 0.25 * ey }
  const zij = k === 0 ? -1 : Math.sign(k)
  const off = 22
  return {
    i,
    d: `M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`,
    lx: mid.x + n.x * zij * off, ly: mid.y + n.y * zij * off,
    label: o.label, stap: o.stap,
  }
}))

function beginPijl(t: Toestand) {
  const v = t.beginVan ?? 'links'
  if (v === 'links') return `M ${t.x - R - 62} ${t.y} L ${t.x - R - 4} ${t.y}`
  if (v === 'boven') return `M ${t.x} ${t.y - R - 62} L ${t.x} ${t.y - R - 4}`
  return `M ${t.x} ${t.y + R + 62} L ${t.x} ${t.y + R + 4}`
}

function voerIn(s: string) { eigen.value = [...eigen.value, s] }
function terug() { eigen.value = eigen.value.slice(0, -1) }
function opnieuw() { eigen.value = [] }
</script>

<template>
  <div class="aut">
    <svg class="aut-svg" :class="{ 'is-weg': !plaatje }" :viewBox="`0 0 ${breedte} ${hoogte}`" :style="{ aspectRatio: `${breedte} / ${hoogte}`, '--aut-naam': tekstPx(22) + 'px', '--aut-lang': tekstPx(18) + 'px', '--aut-label': tekstPx(22) + 'px' }">
      <defs>
        <marker :id="kopId" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" class="aut-kop" />
        </marker>
      </defs>

      <g v-for="t in toestanden" :key="'b' + t.id">
        <path v-if="t.begin" :d="beginPijl(t)" class="aut-pijl" :class="{ 'is-weg': !zichtbaar(t.beginStap ?? t.stap) }" :marker-end="`url(#${kopId})`" />
      </g>

      <g v-for="p in pijlen" :key="'p' + p.i" class="aut-groep" :class="{ 'is-weg': !zichtbaar(p.stap) }">
        <path v-if="nu.pijl === p.i && leest" :d="p.d" class="aut-gloed" />
        <path :d="p.d" class="aut-pijl" :class="{ 'is-aan': nu.pijl === p.i && leest }" :marker-end="`url(#${kopId})`" />
        <text :x="p.lx" :y="p.ly" class="aut-label" :class="{ 'is-weg': !labelsAan }" text-anchor="middle" dominant-baseline="central">{{ p.label }}</text>
      </g>

      <g v-for="t in toestanden" :key="'t' + t.id" class="aut-groep" :class="{ 'is-weg': !zichtbaar(t.stap) }">
        <circle :cx="t.x" :cy="t.y" :r="R" class="aut-cirkel" :class="{ 'is-aan': leest && nu.staat === t.id }" />
        <circle v-if="t.eind" :cx="t.x" :cy="t.y" :r="R - 7" class="aut-binnen" />
        <text :x="t.x" :y="t.y" class="aut-naam" :class="{ 'is-lang': t.id.length > 5 }" text-anchor="middle" dominant-baseline="central">{{ t.id }}</text>
      </g>
    </svg>

    <div v-if="bandZichtbaar && (bedien || band.length > 0)" class="aut-band">
      <span class="aut-kopje">Invoer</span>
      <span
        v-for="(s, k) in band"
        :key="k"
        class="aut-cel"
        :class="{ 'is-gelezen': k < pos, 'is-volgende': k === pos && !bedien, 'is-laatste': bedien && k === pos - 1 }"
      >{{ s }}</span>
      <span v-if="band.length === 0" class="aut-leeg">nog niets ingevoerd</span>
      <span v-if="vastOp" class="aut-melding">Vast: in {{ vastOp.staat }} is er geen pijl voor {{ vastOp.symbool }}</span>
      <span v-else-if="uitslag && heeftEind && gelezenAf" class="aut-melding" :class="geaccepteerd ? 'is-ja' : 'is-nee'">
        {{ geaccepteerd ? uitslagTekst[0] : uitslagTekst[1] }}
      </span>
    </div>

    <div v-if="bedien" class="aut-knoppen">
      <button v-for="s in alleSymbolen" :key="s" class="les-knop" @click="voerIn(s)">{{ s }}</button>
      <button class="les-knop is-stil" :disabled="eigen.length === 0" @click="terug">Terug</button>
      <button class="les-knop is-stil" :disabled="eigen.length === 0" @click="opnieuw">Opnieuw</button>
      <span v-if="uitslag && heeftEind && eigen.length > 0 && !vastOp" class="aut-melding" :class="geaccepteerd ? 'is-ja' : 'is-nee'">
        {{ geaccepteerd ? uitslagTekst[0] : uitslagTekst[1] }}
      </span>
    </div>
  </div>
</template>

<style>
.aut { margin-top: 6px; }
.aut-svg { width: 100%; display: block; overflow: visible; }
.aut-groep { transition: opacity 0.35s ease; }
.aut-groep.is-weg, .aut-pijl.is-weg, .aut-svg.is-weg { opacity: 0; }
.aut-svg { transition: opacity 0.35s ease; }
.aut-naam.is-lang { font-size: var(--aut-lang, 18px); }
.aut-label { transition: opacity 0.35s ease; }
.aut-label.is-weg { opacity: 0; }
.aut-cirkel {
  fill: var(--c-cream);
  stroke: var(--c-forest);
  stroke-width: 3.5;
  transition: fill 0.35s ease;
}
.aut-cirkel.is-aan { fill: var(--c-sunflower); }
.aut-binnen { fill: none; stroke: var(--c-forest); stroke-width: 3; }
.aut-naam { font-size: var(--aut-naam, 22px); font-weight: 800; fill: var(--c-ink); font-family: var(--f-sans); }
.aut-label { font-size: var(--aut-label, 22px); font-weight: 700; fill: var(--c-moss); font-family: var(--f-sans); }
.aut-pijl { fill: none; stroke: var(--c-forest); stroke-width: 3; transition: opacity 0.35s ease; }
.aut-pijl.is-aan { stroke-width: 4.5; }
.aut-gloed { fill: none; stroke: var(--c-sunflower); stroke-width: 12; stroke-linecap: round; opacity: 0.85; }
.aut-kop { fill: var(--c-forest); }

.aut-band { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 10px; }
.aut-kopje { font-size: var(--t-caption); font-weight: 700; color: var(--c-moss); margin-right: 6px; }
.aut-cel {
  min-width: 54px;
  padding: 6px 12px;
  text-align: center;
  font-size: 22px;
  font-weight: 700;
  background: var(--c-cream);
  color: var(--c-ink);
  box-shadow: inset 0 0 0 2px var(--c-forest);
  border-radius: var(--r-sm);
  transition: background 0.3s ease, opacity 0.3s ease;
}
.aut-cel.is-gelezen { background: transparent; color: var(--c-muted); text-decoration: line-through; box-shadow: inset 0 0 0 2px var(--c-muted); }
.aut-cel.is-volgende, .aut-cel.is-laatste { box-shadow: inset 0 0 0 4px var(--c-sunflower); }
.aut-leeg { font-size: var(--t-caption); color: var(--c-moss); }
.aut-melding { margin-left: 14px; font-size: 22px; font-weight: 800; color: var(--c-forest); }
.aut-melding.is-ja { background: var(--c-sunflower); padding: 4px 14px; border-radius: var(--r-sm); }
.aut-melding.is-nee { box-shadow: inset 0 0 0 3px var(--c-forest); padding: 4px 14px; border-radius: var(--r-sm); }
.aut-knoppen { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 12px; }
</style>
