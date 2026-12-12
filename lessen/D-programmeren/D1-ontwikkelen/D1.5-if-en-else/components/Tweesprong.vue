<script setup lang="ts">
/**
 * Een programma dat kiest: links de code en de uitvoer, rechts een stroomdiagram met
 * één vraag en twee wegen. Per invoerwaarde loopt een balletje door het diagram; de weg
 * die het neemt licht op, de andere weg en de overgeslagen regels vervagen.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <Tweesprong
 *     :code="code" variabele="lengte" op=">=" :grens="140" :waarden="[150, 120]"
 *     waar="Stap maar in!" onwaar="Helaas, te klein." na="Volgende bezoeker."
 *     :regels="{ invoer: [1], vraag: [2], waar: [3], onwaar: [4, 5], na: [6] }"
 *   />
 *
 * - `waar`, `onwaar`, `na`: wat het blok op het scherm zet. Meer regels: scheid ze met \n.
 * - `waarden`: de invoerwaarden, na elkaar. Elke waarde kost 3 klikken (invoer, vraag,
 *   blok), of 4 als er een `na` is. Zet `clicks:` op de slide op het totaal.
 * - `onwaar` weglaten: een if zonder else. De weg bij False loopt dan om het blok heen.
 * - `code` weglaten: alleen het diagram (voor het ontdekken, zonder Python).
 * - `vraag`, `ja`, `nee`: andere tekst in de ruit en bij de twee wegen (standaard de
 *   vergelijking zelf, True en False).
 * - `regels`: welke coderegels bij welke stap horen (vanaf 1).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Op = '>=' | '>' | '<=' | '<' | '==' | '!='
interface Regels { invoer?: number[]; vraag?: number[]; waar?: number[]; onwaar?: number[]; na?: number[] }

const props = withDefaults(defineProps<{
  variabele: string
  op: Op
  grens: number
  waarden: number[]
  waar: string
  onwaar?: string
  na?: string
  code?: string
  regels?: Regels
  vraag?: string
  ja?: string
  nee?: string
  eenheid?: string
  at?: number
}>(), { ja: 'True', nee: 'False', eenheid: '', at: 1, regels: () => ({}) })

function test(v: number) {
  switch (props.op) {
    case '>=': return v >= props.grens
    case '>': return v > props.grens
    case '<=': return v <= props.grens
    case '<': return v < props.grens
    case '==': return v === props.grens
    default: return v !== props.grens
  }
}

type Plek = 'weg' | 'start' | 'vraag' | 'waar' | 'onwaar' | 'na'
interface Beeld {
  plek: Plek
  waarde: number | null
  /** Uitkomst van de vraag in deze ronde, zodra die bekend is. */
  uitkomst: boolean | null
  nu: number[]
  uitvoer: string[]
  nieuw: number
  zeg: string
}

const zonderCode = computed(() => !props.code)
const beelden = computed<Beeld[]>(() => {
  const uit: Beeld[] = [{
    plek: 'weg', waarde: null, uitkomst: null, nu: [], uitvoer: [], nieuw: 0,
    zeg: zonderCode.value ? 'Eerst voorspellen: welke weg neemt de bezoeker?' : 'Eerst voorspellen: welke regels draaien er?',
  }]
  const r = props.regels
  let scherm: string[] = []
  const e = props.eenheid ? ` ${props.eenheid}` : ''
  for (const v of props.waarden) {
    const goed = test(v)
    scherm = []
    const som = `${v} ${props.op} ${props.grens}`
    const antwoord = goed ? props.ja : props.nee
    uit.push({ plek: 'start', waarde: v, uitkomst: null, nu: r.invoer ?? [], uitvoer: [...scherm], nieuw: 0,
      zeg: zonderCode.value ? `Een bezoeker van ${v}${e}.` : `Ik typ ${v}. In het vakje ${props.variabele} zit nu ${v}.` })
    uit.push({ plek: 'vraag', waarde: v, uitkomst: null, nu: r.vraag ?? [], uitvoer: [...scherm], nieuw: 0,
      zeg: zonderCode.value ? `De vraag: ${(props.vraag ?? som).replace(/\?$/, '')}?` : `De vraag: is ${som}?` })
    if (goed) {
      scherm.push(...props.waar.split('\n'))
      uit.push({ plek: 'waar', waarde: v, uitkomst: true, nu: r.waar ?? [], uitvoer: [...scherm], nieuw: props.waar.split('\n').length,
        zeg: zonderCode.value ? `${antwoord[0].toUpperCase()}${antwoord.slice(1)}. De bezoeker gaat naar links.` : `${som} is ${antwoord}. Het ingesprongen blok draait.` })
    }
    else if (props.onwaar !== undefined) {
      scherm.push(...props.onwaar.split('\n'))
      uit.push({ plek: 'onwaar', waarde: v, uitkomst: false, nu: r.onwaar ?? [], uitvoer: [...scherm], nieuw: props.onwaar.split('\n').length,
        zeg: zonderCode.value ? `${antwoord[0].toUpperCase()}${antwoord.slice(1)}. De bezoeker gaat naar rechts.` : `${som} is ${antwoord}. Het blok onder else draait.` })
    }
    else if (props.na === undefined) {
      uit.push({ plek: 'onwaar', waarde: v, uitkomst: false, nu: [], uitvoer: [...scherm], nieuw: 0,
        zeg: `${som} is ${antwoord}. Het blok wordt overgeslagen.` })
    }
    if (props.na !== undefined) {
      const sloegOver = !goed && props.onwaar === undefined
      scherm.push(props.na)
      uit.push({ plek: 'na', waarde: v, uitkomst: goed, nu: r.na ?? [], uitvoer: [...scherm], nieuw: 1,
        zeg: sloegOver
          ? `${som} is ${antwoord}. Python slaat het blok over.`
          : 'De wegen komen weer samen. Deze regel draait altijd.' })
    }
  }
  return uit
})

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), beelden.value.length - 1))
const beeld = computed(() => beelden.value[stap.value])

const codeRegels = computed(() => (props.code ?? '').replace(/\n$/, '').split('\n'))
/** Regels van het blok dat in deze ronde niet draait. */
const overgeslagen = computed(() => {
  const b = beeld.value
  if (b.uitkomst === null) return []
  const r = props.regels
  return b.uitkomst ? (r.onwaar ?? []) : (r.waar ?? [])
})

const WOORDEN = /\b(if|else|elif|and|or|not|True|False)\b/g
function kleur(regel: string) {
  const veilig = regel.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  return veilig.split(/("[^"]*")/).map((d, i) =>
    i % 2 ? `<span class="ts-tekst">${d}</span>` : d.replace(WOORDEN, '<b>$1</b>')).join('')
}

const PLEK: Record<Plek, [number, number]> = {
  weg: [210, 24], start: [210, 24], vraag: [210, 66], waar: [26, 190], onwaar: [394, 190], na: [112, 296],
}
const balStijl = computed(() => {
  const [x, y] = PLEK[beeld.value.plek]
  return { transform: `translate(${x}px, ${y}px)`, opacity: beeld.value.plek === 'weg' ? 0 : 1 }
})
const heeftNa = computed(() => props.na !== undefined)
const heeftOnwaar = computed(() => props.onwaar !== undefined)
const hoogte = computed(() => (heeftNa.value ? 346 : 268))
/** Staat van een weg: 'aan' (genomen), 'uit' (niet genomen) of '' (nog onbekend). */
function weg(kant: boolean) {
  const u = beeld.value.uitkomst
  if (u === null) return ''
  return u === kant ? 'is-aan' : 'is-uit'
}
const naAan = computed(() => beeld.value.plek === 'na')
/** Het stuk van een blok naar het punt waar de wegen samenkomen. */
function samen(kant: boolean) {
  const u = beeld.value.uitkomst
  if (u === null) return ''
  if (u !== kant) return 'is-uit'
  return naAan.value ? 'is-aan' : ''
}
</script>

<template>
  <div class="ts" :class="{ 'is-kaal': zonderCode }">
    <div class="ts-links">
      <div v-if="!zonderCode" class="ts-code">
        <div
          v-for="(r, i) in codeRegels"
          :key="i"
          class="ts-regel"
          :class="{ 'is-nu': beeld.nu.includes(i + 1), 'is-over': overgeslagen.includes(i + 1) }"
        >
          <span class="ts-nr">{{ i + 1 }}</span>
          <span class="ts-bron" v-html="kleur(r) || '&nbsp;'" />
        </div>
      </div>
      <div v-if="!zonderCode" class="ts-scherm">
        <div
          v-for="(u, i) in beeld.uitvoer.slice(-3)"
          :key="i"
          class="ts-uit"
          :class="{ 'is-nieuw': i >= beeld.uitvoer.slice(-3).length - beeld.nieuw }"
        >{{ u }}</div>
        <div v-if="!beeld.uitvoer.length" class="ts-uit">&nbsp;</div>
      </div>
      <p class="ts-zeg">{{ beeld.zeg }}</p>
    </div>
    <svg class="ts-diagram" :viewBox="`0 0 420 ${hoogte}`" :style="{ aspectRatio: `420 / ${hoogte}` }">
      <text class="ts-label" x="184" y="29" text-anchor="end">{{ variabele }}</text>
      <path class="ts-lijn" :class="{ 'is-aan': beeld.plek !== 'weg' && beeld.plek !== 'start' }" d="M210,42 V74" />
      <!-- de twee wegen -->
      <path class="ts-lijn" :class="weg(true)" d="M105,112 V190" />
      <path v-if="heeftOnwaar" class="ts-lijn" :class="weg(false)" d="M315,112 V190" />
      <path v-else-if="heeftNa" class="ts-lijn" :class="weg(false)" d="M315,112 V270 H210 V296" />
      <path v-else class="ts-lijn" :class="weg(false)" d="M315,112 V190" />
      <template v-if="heeftNa">
        <path class="ts-lijn" :class="samen(true)" d="M105,250 V270 H210 V296" />
        <path v-if="heeftOnwaar" class="ts-lijn" :class="samen(false)" d="M315,250 V270 H210 V296" />
      </template>
      <text class="ts-kant" :class="weg(true)" x="97" y="158" text-anchor="end">{{ ja }}</text>
      <text class="ts-kant" :class="weg(false)" x="323" y="158">{{ nee }}</text>
      <!-- de vraag -->
      <polygon class="ts-ruit" :class="{ 'is-nu': beeld.plek === 'vraag' }" points="210,74 315,112 210,150 105,112" />
      <text class="ts-vraag" :class="{ 'is-zin': !!vraag }" x="210" y="118" text-anchor="middle">{{ vraag ?? `${variabele} ${op} ${grens}` }}</text>
      <!-- de blokken -->
      <g class="ts-blok" :class="[weg(true), { 'is-nu': beeld.plek === 'waar' }]">
        <rect x="8" y="190" width="194" height="60" rx="6" />
        <text v-for="(t, i) in waar.split('\n')" :key="i" x="105" :y="226 - (waar.split('\n').length - 1) * 11 + i * 22" text-anchor="middle">{{ t }}</text>
      </g>
      <g v-if="heeftOnwaar" class="ts-blok" :class="[weg(false), { 'is-nu': beeld.plek === 'onwaar' }]">
        <rect x="218" y="190" width="194" height="60" rx="6" />
        <text v-for="(t, i) in (onwaar ?? '').split('\n')" :key="i" x="315" :y="226 - ((onwaar ?? '').split('\n').length - 1) * 11 + i * 22" text-anchor="middle">{{ t }}</text>
      </g>
      <g v-if="heeftNa" class="ts-blok" :class="{ 'is-nu': naAan }">
        <rect x="100" y="296" width="220" height="46" rx="6" />
        <text x="210" y="325" text-anchor="middle">{{ na }}</text>
      </g>
      <!-- het balletje met de invoerwaarde -->
      <g class="ts-bal" :style="balStijl">
        <circle r="19" />
        <text y="6" text-anchor="middle">{{ beeld.waarde ?? '' }}</text>
      </g>
    </svg>
  </div>
</template>

<style>
.ts {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 390px;
  gap: 0 28px;
  align-items: start;
  margin-top: 2px;
}
.ts.is-kaal { grid-template-columns: 520px minmax(0, 1fr); }
.ts.is-kaal .ts-links { order: 2; padding-top: 96px; }
.ts-links { display: flex; flex-direction: column; gap: 12px; }
.ts-code {
  font-family: var(--f-mono);
  font-size: 19px;
  line-height: 1.5;
  background: #EDE5D0;
  border-radius: var(--r-sm);
  padding: 10px 0;
}
.ts-regel {
  display: flex;
  padding-right: 10px;
  white-space: pre;
  border-left: 5px solid transparent;
  transition: background-color 0.25s ease, border-color 0.25s ease, opacity 0.3s ease;
}
.ts-regel.is-nu { background: var(--c-sage); border-left-color: var(--c-forest); }
.ts-regel.is-over, .ts-regel.is-over * { color: #625f55; }
.ts-nr { width: 1.9em; text-align: right; padding-right: 0.7em; color: var(--c-forest); flex: none; }
.ts-bron b { font-weight: 700; color: var(--c-forest); }
.ts-tekst { color: var(--c-moss); }
.ts-regel.is-nu .ts-tekst { color: var(--c-forest); }
.ts-scherm {
  font-family: var(--f-mono);
  font-size: 17px;
  line-height: 1.45;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm);
  padding: 8px 14px;
  min-height: 90px;
}
.ts-uit.is-nieuw { font-weight: 700; color: var(--c-sunflower); }
.slidev-layout p.ts-zeg { font-size: 21px; line-height: 1.3; min-height: 2.6em; margin: 0; max-width: none; }
.slidev-layout .ts.is-kaal p.ts-zeg { font-size: 28px; }
.ts-diagram { width: 100%; height: auto; display: block; overflow: visible; }
.ts-lijn { fill: none; stroke: var(--c-sage); stroke-width: 4; stroke-linejoin: round; transition: stroke 0.3s ease, opacity 0.3s ease, stroke-width 0.3s ease; }
.ts-lijn.is-aan { stroke: var(--c-forest); stroke-width: 6; }
.ts-lijn.is-uit { stroke: #625f55; stroke-dasharray: 6 6; stroke-width: 3; }
.ts-ruit { fill: var(--c-cream); stroke: var(--c-forest); stroke-width: 3; transition: fill 0.3s ease; }
.ts-ruit.is-nu { fill: var(--c-sage); }
.ts-vraag { font-family: var(--f-mono); font-size: 16px; font-weight: 700; fill: var(--c-ink); }
.ts-label { font-family: var(--f-mono); font-size: 16px; fill: var(--c-moss); }
.ts-vraag.is-zin { font-family: var(--f-sans); font-size: 18px; }
.ts-kant { font-size: 17px; font-weight: 700; fill: var(--c-moss); transition: opacity 0.3s ease, fill 0.3s ease; }
.ts-kant.is-aan { fill: var(--c-forest); }
.ts-kant.is-uit { fill: #625f55; font-weight: 400; }
.ts-blok { transition: opacity 0.3s ease; }
.ts-blok rect { fill: var(--c-sage); transition: fill 0.3s ease; }
.ts-blok text { font-size: 17px; font-weight: 700; fill: var(--c-ink); }
.ts-blok.is-uit rect { fill: none; stroke: #625f55; stroke-width: 2; stroke-dasharray: 5 4; }
.ts-blok.is-uit text { fill: #625f55; font-weight: 400; }
.ts-blok.is-nu rect { fill: var(--c-forest); }
.ts-blok.is-nu text { fill: var(--c-cream); }
.ts-bal { transition: transform 0.6s cubic-bezier(0.65, 0, 0.35, 1), opacity 0.3s ease; }
.ts-bal circle { fill: var(--c-sunflower); }
.ts-bal text { font-size: 15px; font-weight: 900; fill: var(--c-ink); font-variant-numeric: tabular-nums; }

/* Telefoon: code en scherm boven, diagram eronder over de hele breedte. */
@container dia (max-width: 700px) {
  .ts, .ts.is-kaal { grid-template-columns: minmax(0, 1fr); gap: 16px 0; }
  .ts.is-kaal .ts-links { order: 0; padding-top: 0; }
  .ts-code { font-size: 17px; overflow-x: auto; }
  .ts-bal text { font-size: 16px; }
}
</style>
