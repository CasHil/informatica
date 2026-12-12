<script setup lang="ts">
/**
 * Een keten van vragen als muntsorteerder: een munt met de invoerwaarde valt langs de
 * vragen naar beneden. Bij `soort="elif"` stopt de munt bij de eerste vraag die True is
 * en valt in dat bakje; de rest van de keten wordt overgeslagen. Bij `soort="los"`
 * (losse ifs onder elkaar) komt de munt langs elke vraag en laat in elk bakje waar de
 * vraag True is een munt achter. Links de code en de uitvoer.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <Sorteerder :code="code" variabele="leeftijd" soort="elif" :waarden="[8, 15, 30]" :poorten="[
 *     { op: '<', grens: 12, uit: '5 euro', regel: 2, uitRegel: 3 },
 *     { op: '<', grens: 18, uit: '8 euro', regel: 4, uitRegel: 5 },
 *     { anders: true, uit: '12 euro', regel: 6, uitRegel: 7 },
 *   ]" />
 *
 * Klikken per waarde: één voor de invoer, één per vraag die gesteld wordt, en één voor
 * het bakje (elif) of het einde (los). Zet `clicks:` op de slide op het totaal; het
 * onderdeel schrijft dat getal ook in het attribuut `data-klikken`.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Op = '>=' | '>' | '<=' | '<' | '==' | '!='
interface Poort { op?: Op; grens?: number; uit: string; regel?: number; uitRegel?: number; anders?: boolean }

const props = withDefaults(defineProps<{
  variabele: string
  poorten: Poort[]
  waarden: number[]
  soort?: 'elif' | 'los'
  code?: string
  invoerRegel?: number
  at?: number
}>(), { soort: 'elif', invoerRegel: 1, at: 1 })

function test(p: Poort, v: number) {
  const g = p.grens ?? 0
  switch (p.op) {
    case '>=': return v >= g
    case '>': return v > g
    case '<=': return v <= g
    case '<': return v < g
    case '==': return v === g
    default: return v !== g
  }
}
const tekst = (p: Poort) => (p.anders ? 'else' : `${props.variabele} ${p.op} ${p.grens}`)
const som = (p: Poort, v: number) => `${v} ${p.op} ${p.grens}`

interface Beeld {
  waarde: number | null
  /** 'weg', 'top', 'einde', of de index van een poort. */
  plek: 'weg' | 'top' | 'einde' | number
  inBak: boolean
  /** Uitkomst per poort in deze ronde. */
  uitkomst: (boolean | undefined)[]
  /** Poorten waar deze ronde uitvoer vandaan kwam. */
  bakjes: number[]
  /** Vanaf deze poort is de keten overgeslagen (elif), anders -1. */
  stop: number
  nu: number[]
  zeg: string
}

const beelden = computed<Beeld[]>(() => {
  const P = props.poorten
  const leeg = () => P.map(() => undefined as boolean | undefined)
  const uit: Beeld[] = [{ waarde: null, plek: 'weg', inBak: false, uitkomst: leeg(), bakjes: [], stop: -1, nu: [],
    zeg: 'Eerst voorspellen: waar komt de munt terecht?' }]
  for (const v of props.waarden) {
    const uitkomst = leeg()
    const bakjes: number[] = []
    const beeld = (b: Partial<Beeld>): Beeld => ({ waarde: v, plek: 'top', inBak: false, uitkomst: [...uitkomst],
      bakjes: [...bakjes], stop: -1, nu: [], zeg: '', ...b })
    uit.push(beeld({ nu: [props.invoerRegel], zeg: `Ik typ ${v}. In het vakje ${props.variabele} zit nu ${v}.` }))
    uit.push(beeld({ plek: 0, nu: [P[0].regel ?? 0], zeg: `De eerste vraag: is ${som(P[0], v)}?` }))
    for (let i = 0; i < P.length; i++) {
      const goed = test(P[i], v)
      uitkomst[i] = goed
      const was = `${som(P[i], v)} is ${goed ? 'True' : 'False'}.`
      if (goed) bakjes.push(i)
      if (goed && props.soort === 'elif') {
        uit.push(beeld({ plek: i, inBak: true, stop: i, nu: [P[i].uitRegel ?? 0],
          zeg: `${was} Dit blok draait. De rest slaat Python over.` }))
        break
      }
      const j = i + 1
      if (j < P.length && P[j].anders) {
        bakjes.push(j)
        uit.push(beeld({ plek: j, inBak: true, stop: j, nu: [P[j].regel ?? 0, P[j].uitRegel ?? 0],
          zeg: `${was} Geen vraag was True: het blok onder else draait.` }))
        break
      }
      if (j < P.length) {
        uit.push(beeld({ plek: j, nu: [P[j].regel ?? 0],
          zeg: `${was}${goed ? ' Dit blok draait.' : ''} De volgende vraag: is ${som(P[j], v)}?` }))
        continue
      }
      const n = bakjes.length
      uit.push(beeld({ plek: 'einde',
        zeg: `${was}${goed ? ' Dit blok draait.' : ''} Einde. Op het scherm: ${n} ${n === 1 ? 'regel' : 'regels'}.` }))
    }
  }
  return uit
})

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), beelden.value.length - 1))
const beeld = computed(() => beelden.value[stap.value])

const codeRegels = computed(() => (props.code ?? '').replace(/\n$/, '').split('\n'))
const overgeslagen = computed(() => {
  const b = beeld.value
  const uit: number[] = []
  props.poorten.forEach((p, i) => {
    if (b.stop >= 0 && i > b.stop) uit.push(p.regel ?? 0, p.uitRegel ?? 0)
    else if (b.uitkomst[i] === false) uit.push(p.uitRegel ?? 0)
  })
  return uit
})
const scherm = computed(() => beeld.value.bakjes.map(i => props.poorten[i].uit))

const WOORDEN = /\b(if|else|elif|and|or|not|True|False)\b/g
function kleur(regel: string) {
  const veilig = regel.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  return veilig.split(/("[^"]*")/).map((d, i) =>
    i % 2 ? `<span class="so-tekst">${d}</span>` : d.replace(WOORDEN, '<b>$1</b>')).join('')
}

const y = (i: number) => 82 + i * 72
const yEinde = computed(() => y(props.poorten.length) - 22)
const hoogte = computed(() => (props.soort === 'los' ? yEinde.value + 26 : y(props.poorten.length - 1) + 30))
const muntStijl = computed(() => {
  const b = beeld.value
  let x = 40
  let yy = 24
  if (b.plek === 'einde') yy = yEinde.value
  else if (typeof b.plek === 'number') {
    yy = y(b.plek)
    if (b.inBak) x = 404
  }
  return { transform: `translate(${x}px, ${yy}px)`, opacity: b.plek === 'weg' ? 0 : 1 }
})
function rij(i: number) {
  const b = beeld.value
  return {
    'is-nu': b.plek === i && !b.inBak,
    'is-waar': b.uitkomst[i] === true || (props.poorten[i].anders && b.bakjes.includes(i)),
    'is-onwaar': b.uitkomst[i] === false,
    'is-over': b.stop >= 0 && i > b.stop,
  }
}
</script>

<template>
  <div class="so" :data-klikken="beelden.length - 1">
    <div class="so-links">
      <div v-if="code" class="so-code">
        <div
          v-for="(r, i) in codeRegels"
          :key="i"
          class="so-regel"
          :class="{ 'is-nu': beeld.nu.includes(i + 1), 'is-over': overgeslagen.includes(i + 1) }"
        >
          <span class="so-nr">{{ i + 1 }}</span>
          <span class="so-bron" v-html="kleur(r) || '&nbsp;'" />
        </div>
      </div>
      <div class="so-scherm">
        <div v-for="(u, i) in scherm" :key="i" class="so-uit">{{ u }}</div>
        <div v-if="!scherm.length" class="so-uit">&nbsp;</div>
      </div>
    </div>
    <div class="so-rechts">
      <svg class="so-baan" :viewBox="`0 0 430 ${hoogte}`" :style="{ aspectRatio: `430 / ${hoogte}` }">
        <text class="so-label" x="66" y="29">{{ variabele }}</text>
        <path class="so-goot" :d="`M40,44 V${soort === 'los' ? yEinde - 20 : y(poorten.length - 1)}`" />
        <text v-if="soort === 'los'" class="so-label" x="66" :y="yEinde + 5">einde</text>
        <g v-for="(p, i) in poorten" :key="i" class="so-rij" :class="rij(i)">
          <path class="so-goot" :d="`M40,${y(i)} H66`" />
          <rect class="so-vraag" x="66" :y="y(i) - 21" width="154" height="42" rx="6" />
          <text class="so-vraagtekst" x="143" :y="y(i) + 5" text-anchor="middle">{{ tekst(p) }}</text>
          <path class="so-pijl" :d="`M220,${y(i)} H276`" />
          <text v-if="!p.anders" class="so-oordeel" x="248" :y="y(i) - 9" text-anchor="middle">{{ beeld.uitkomst[i] === undefined ? '' : beeld.uitkomst[i] ? 'True' : 'False' }}</text>
          <rect class="so-bak" x="276" :y="y(i) - 21" width="150" height="42" rx="6" />
          <text class="so-baktekst" x="290" :y="y(i) + 6">{{ p.uit }}</text>
          <g v-if="soort === 'los'" class="so-munt is-achter" :class="{ 'is-aan': beeld.bakjes.includes(i) }" :transform="`translate(404, ${y(i)})`">
            <circle r="17" />
            <text y="5" text-anchor="middle">{{ beeld.waarde ?? '' }}</text>
          </g>
        </g>
        <g class="so-munt is-los" :style="muntStijl">
          <circle r="17" />
          <text y="5" text-anchor="middle">{{ beeld.waarde ?? '' }}</text>
        </g>
      </svg>
      <p class="so-zeg">{{ beeld.zeg }}</p>
    </div>
  </div>
</template>

<style>
.so {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 400px;
  gap: 0 28px;
  align-items: start;
  margin-top: 2px;
}
.so-links { display: flex; flex-direction: column; gap: 12px; }
.so-code {
  font-family: var(--f-mono);
  font-size: 17px;
  line-height: 1.55;
  background: #EDE5D0;
  border-radius: var(--r-sm);
  padding: 10px 0;
}
.so-regel {
  display: flex;
  padding-right: 10px;
  white-space: pre;
  border-left: 5px solid transparent;
  transition: background-color 0.25s ease, border-color 0.25s ease, opacity 0.3s ease;
}
.so-regel.is-nu { background: var(--c-sage); border-left-color: var(--c-forest); }
.so-regel.is-over, .so-regel.is-over * { color: #625f55; }
.so-nr { width: 1.9em; text-align: right; padding-right: 0.7em; color: var(--c-forest); flex: none; }
.so-bron b { font-weight: 700; color: var(--c-forest); }
.so-tekst { color: var(--c-moss); }
.so-regel.is-nu .so-tekst { color: var(--c-forest); }
.so-scherm {
  font-family: var(--f-mono);
  font-size: 18px;
  line-height: 1.45;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm);
  padding: 8px 14px;
  min-height: 68px;
}
.so-baan { width: 100%; height: auto; display: block; overflow: visible; }
.so-goot { fill: none; stroke: var(--c-sage); stroke-width: 4; }
.so-label { font-family: var(--f-mono); font-size: 15px; fill: var(--c-moss); }
.so-rij { transition: opacity 0.3s ease; }
.so-rij.is-over .so-vraagtekst, .so-rij.is-over .so-oordeel { fill: #625f55; }
.so-vraag { fill: var(--c-cream); stroke: var(--c-forest); stroke-width: 2.5; transition: fill 0.3s ease; }
.so-rij.is-nu .so-vraag { fill: var(--c-sage); }
.so-vraagtekst { font-family: var(--f-mono); font-size: 15px; font-weight: 700; fill: var(--c-ink); }
.so-pijl { fill: none; stroke: var(--c-sage); stroke-width: 4; transition: stroke 0.3s ease, stroke-width 0.3s ease, opacity 0.3s ease; }
.so-rij.is-waar .so-pijl { stroke: var(--c-forest); stroke-width: 6; }
.so-rij.is-onwaar .so-pijl { stroke: #625f55; stroke-dasharray: 6 6; stroke-width: 3; }
.so-oordeel { font-size: 14px; font-weight: 700; fill: var(--c-moss); }
.so-rij.is-waar .so-oordeel { fill: var(--c-forest); }
.so-bak { fill: var(--c-sage); transition: fill 0.3s ease, opacity 0.3s ease; }
.so-baktekst { font-size: 17px; font-weight: 700; fill: var(--c-ink); transition: fill 0.3s ease, opacity 0.3s ease; }
.so-rij.is-waar .so-bak { fill: var(--c-forest); }
.so-rij.is-waar .so-baktekst { fill: var(--c-cream); }
.so-rij.is-onwaar .so-bak { fill: none; stroke: #625f55; stroke-width: 2; stroke-dasharray: 5 4; }
.so-rij.is-onwaar .so-baktekst { fill: #625f55; font-weight: 400; }
.so-munt circle { fill: var(--c-sunflower); }
.so-munt text { font-size: 15px; font-weight: 900; fill: var(--c-ink); font-variant-numeric: tabular-nums; }
.so-munt.is-los { transition: transform 0.6s cubic-bezier(0.65, 0, 0.35, 1), opacity 0.3s ease; }
.so-munt.is-achter { opacity: 0; transition: opacity 0.3s ease 0.2s; }
.so-munt.is-achter.is-aan { opacity: 1; }
.slidev-layout p.so-zeg { font-size: 21px; line-height: 1.3; min-height: 2.6em; margin: 10px 0 0; max-width: none; }

/* Telefoon: code en scherm boven, de munt-baan eronder; tekst in de baan minstens 16px. */
@container dia (max-width: 700px) {
  .so { grid-template-columns: minmax(0, 1fr); gap: 16px 0; }
  .so-code { overflow-x: auto; }
  .so-label, .so-vraagtekst, .so-oordeel, .so-munt text { font-size: 16px; }
}
</style>
