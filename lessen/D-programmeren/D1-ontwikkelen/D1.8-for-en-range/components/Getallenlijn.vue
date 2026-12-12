<script setup lang="ts">
/**
 * range(start, stop, stap) op een getallenlijn. De start is een dichte stip, de stop een
 * open rondje (doet niet mee). Per stap licht het volgende getal op en komt er een boogje
 * van het vorige getal naar het nieuwe: zo zie je de stapgrootte.
 *
 * Twee manieren van gebruik:
 *
 * 1. Aan het kliknummer (het beeld hangt alleen af van het kliknummer):
 *      <Getallenlijn :stop="5" />                         range(5)
 *      <Getallenlijn :start="2" :stop="7" />              range(2, 7)
 *      <Getallenlijn :start="1" :stop="10" :stap="3" />   range(1, 10, 3)
 *    Zet `clicks:` op de slide op het aantal getallen plus 1 (de laatste klik laat zien
 *    waarom het ophoudt): 6, 6 en 4 voor de voorbeelden hierboven.
 *
 * 2. Vrij, de docent bedient het zelf met de knoppen (geen `clicks:` nodig):
 *      <Getallenlijn vrij :start="0" :stop="10" :stap="2" :tot="20" />
 *    Na elke verandering zijn de getallen weer verborgen: eerst voorspellen, dan "Volgende".
 *
 * `van` en `tot` zijn de uiteinden van de lijn. `delen` (1, 2 of 3) bepaalt hoeveel
 * getallen er tussen de haakjes staan; standaard zo weinig als kan.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  start?: number
  stop?: number
  stap?: number
  van?: number
  tot?: number
  delen?: 1 | 2 | 3
  vrij?: boolean
  at?: number
}>(), { start: 0, stop: 5, stap: 1, van: 0, tot: 12, vrij: false, at: 1 })

const { $clicks } = useSlideContext()

// Vrije stand: eigen waarden en een eigen teller.
const eigenStart = ref(props.start)
const eigenStop = ref(props.stop)
const eigenStap = ref(props.stap)
const eigenStappen = ref(0)

const s = computed(() => (props.vrij ? eigenStart.value : props.start))
const e = computed(() => (props.vrij ? eigenStop.value : props.stop))
const d = computed(() => (props.vrij ? eigenStap.value : props.stap))

const getallen = computed(() => {
  const uit: number[] = []
  if (d.value === 0) return uit
  for (let v = s.value; d.value > 0 ? v < e.value : v > e.value; v += d.value) {
    uit.push(v)
    if (uit.length > 200) break
  }
  return uit
})
const maxStappen = computed(() => getallen.value.length + 1)
const stappen = computed(() => {
  const n = props.vrij ? eigenStappen.value : ($clicks.value ?? 0) - props.at + 1
  return Math.min(Math.max(0, n), maxStappen.value)
})
const zichtbaar = computed(() => getallen.value.slice(0, Math.min(stappen.value, getallen.value.length)))
const klaar = computed(() => stappen.value === maxStappen.value)

const aantalDelen = computed(() => {
  if (props.vrij) return 3
  if (props.delen) return props.delen
  if (props.stap !== 1) return 3
  if (props.start !== 0) return 2
  return 1
})

// De lijn.
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960)) // 960 in het dek
const smal = computed(() => breedte.value < 700)
const B = computed(() => (breedte.value >= 960 ? 848 : Math.min(848, breedte.value - 40)))
const RAND = 34
const AS = 96
const punten = computed(() => {
  const uit: number[] = []
  for (let v = props.van; v <= props.tot; v++) uit.push(v)
  return uit
})
const afstand = computed(() => (B.value - 2 * RAND) / Math.max(1, props.tot - props.van))
const straal = computed(() => (smal.value ? Math.min(19, afstand.value * 0.5) : Math.min(19, afstand.value * 0.42)))
const x = (v: number) => RAND + (v - props.van) * afstand.value
const opLijn = (v: number) => v >= props.van && v <= props.tot

const bogen = computed(() => {
  const uit: { pad: string; midden: number; top: number }[] = []
  for (let i = 1; i < zichtbaar.value.length; i++) {
    const a = x(zichtbaar.value[i - 1])
    const b = x(zichtbaar.value[i])
    const hoogte = Math.min(56, 18 + Math.abs(b - a) * 0.22)
    const y = AS - straal.value - 4
    uit.push({ pad: `M ${a} ${y} Q ${(a + b) / 2} ${y - hoogte * 1.6} ${b} ${y}`, midden: (a + b) / 2, top: y - hoogte * 0.8 - 8 })
  }
  return uit
})
const toonStap = computed(() => Math.abs(d.value) !== 1 || d.value < 0)
const stapTekst = computed(() => (d.value > 0 ? `+${d.value}` : `${d.value}`).replace('-', '−'))

const zeg = computed(() => {
  const n = getallen.value.length
  if (stappen.value === 0) return 'Voorspel: welke getallen komen eruit?'
  if (!klaar.value) {
    const v = zichtbaar.value[zichtbaar.value.length - 1]
    if (stappen.value === 1) return `Begin bij de start: ${v}.`
    return d.value > 0 ? `Tel er ${d.value} bij op: ${v}.` : `Haal er ${-d.value} af: ${v}.`
  }
  const kant = d.value > 0 ? 'kleiner' : 'groter'
  if (n === 0) return `De start (${s.value}) is niet ${kant} dan de stop (${e.value}). Er komt geen enkel getal uit.`
  const volgende = getallen.value[n - 1] + d.value
  const hoeveel = n === 1 ? '1 getal' : `${n} getallen`
  if (volgende === e.value) return `Het volgende getal is ${volgende}: dat is de stop, en die doet niet mee. Klaar: ${hoeveel}.`
  return `Het volgende getal is ${volgende}. Dat is niet ${kant} dan de stop (${e.value}). Klaar: ${hoeveel}.`
})

// Knoppen in de vrije stand.
function zet(welke: 'start' | 'stop' | 'stap', delta: number) {
  if (welke === 'start') eigenStart.value = Math.min(props.tot, Math.max(props.van, eigenStart.value + delta))
  if (welke === 'stop') eigenStop.value = Math.min(props.tot, Math.max(props.van, eigenStop.value + delta))
  if (welke === 'stap') {
    let n = eigenStap.value + delta
    if (n === 0) n += delta
    eigenStap.value = Math.min(5, Math.max(-5, n))
  }
  eigenStappen.value = 0
}
function volgende() {
  eigenStappen.value = Math.min(maxStappen.value, eigenStappen.value + 1)
}
function alles() {
  eigenStappen.value = maxStappen.value
}
function wis() {
  eigenStappen.value = 0
}
const min = (n: number) => String(n).replace('-', '−')
</script>

<template>
  <div class="gl" :class="{ 'is-vrij': vrij }">
    <div class="gl-kop">
      <div class="gl-code">
        <span>range(</span>
        <template v-if="aantalDelen >= 2">
          <span class="gl-deel is-start">
            <button v-if="vrij" class="gl-pm" aria-label="start omlaag" @click.stop="zet('start', -1)">−</button>
            <b>{{ min(s) }}</b>
            <button v-if="vrij" class="gl-pm" aria-label="start omhoog" @click.stop="zet('start', 1)">+</button>
            <i>start</i>
          </span>
          <span>,&nbsp;</span>
        </template>
        <span class="gl-deel is-stop">
          <button v-if="vrij" class="gl-pm" aria-label="stop omlaag" @click.stop="zet('stop', -1)">−</button>
          <b>{{ min(e) }}</b>
          <button v-if="vrij" class="gl-pm" aria-label="stop omhoog" @click.stop="zet('stop', 1)">+</button>
          <i>stop</i>
        </span>
        <template v-if="aantalDelen >= 3">
          <span>,&nbsp;</span>
          <span class="gl-deel is-stap">
            <button v-if="vrij" class="gl-pm" aria-label="stap omlaag" @click.stop="zet('stap', -1)">−</button>
            <b>{{ min(d) }}</b>
            <button v-if="vrij" class="gl-pm" aria-label="stap omhoog" @click.stop="zet('stap', 1)">+</button>
            <i>stap</i>
          </span>
        </template>
        <span>)</span>
      </div>
      <div v-if="vrij" class="gl-knoppen">
        <button class="les-knop" :disabled="klaar" @click.stop="volgende">Volgende</button>
        <button class="les-knop is-stil" :disabled="klaar" @click.stop="alles">Alles</button>
        <button class="les-knop is-stil" :disabled="stappen === 0" @click.stop="wis">Wis</button>
      </div>
    </div>

    <svg class="gl-lijn" :viewBox="`0 0 ${B} 150`" role="img" aria-label="getallenlijn">
      <line :x1="RAND - 20" :y1="AS" :x2="B - RAND + 20" :y2="AS" class="gl-as" />
      <g v-for="(b, i) in bogen" :key="`b${i}`">
        <path :d="b.pad" class="gl-boog" />
        <text v-if="toonStap" :x="b.midden" :y="b.top" class="gl-boogtekst">{{ stapTekst }}</text>
      </g>
      <g v-for="v in punten" :key="v">
        <circle
          :cx="x(v)" :cy="AS" :r="straal"
          class="gl-punt"
          :class="{
            'is-aan': zichtbaar.includes(v),
            'is-nieuw': !klaar && zichtbaar[zichtbaar.length - 1] === v,
            'is-stop': v === e,
            'is-klaar': v === e && klaar,
          }"
        />
        <text :x="x(v)" :y="AS + 6" class="gl-getal" :class="{ 'is-aan': zichtbaar.includes(v), 'is-stop': v === e }" :style="{ fontSize: `${Math.max(smal ? 16 : 13, straal)}px` }">{{ min(v) }}</text>
      </g>
      <g v-if="opLijn(s)" class="gl-merk">
        <path :d="`M ${x(s)} ${AS + straal + 5} l -7 11 h 14 z`" />
        <text :x="x(s)" :y="AS + straal + 34">start</text>
      </g>
      <g v-if="opLijn(e)" class="gl-merk is-stop">
        <path :d="`M ${x(e)} ${AS + straal + 5} l -7 11 h 14 z`" />
        <text :x="x(e)" :y="AS + straal + (s === e ? 52 : 34)">stop</text>
      </g>
    </svg>

    <div class="gl-uit">
      <span class="gl-uit-kop">Dit komt eruit:</span>
      <span v-for="v in zichtbaar" :key="v" class="gl-chip">{{ min(v) }}</span>
      <span v-if="klaar && !getallen.length" class="gl-leeg">niets</span>
    </div>
    <p class="gl-zeg">{{ zeg }}</p>
  </div>
</template>

<style>
.gl { margin-top: 6px; }
.gl-kop {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
}
.gl-code {
  display: flex;
  align-items: flex-start;
  font-family: var(--f-mono);
  font-size: 38px;
  font-weight: 700;
  line-height: 1.2;
  color: var(--c-ink);
  white-space: pre;
}
.gl-deel {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding-bottom: 24px;
}
.gl-deel b {
  min-width: 1.3em;
  text-align: center;
  border-radius: var(--r-sm);
  padding: 0 0.12em;
}
.gl-deel.is-start b { background: var(--c-sage); }
.gl-deel.is-stop b { box-shadow: inset 0 0 0 3px var(--c-forest); background: var(--c-cream); }
.gl-deel.is-stap b { background: var(--c-forest); color: var(--c-cream); }
.gl-deel i {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  text-align: center;
  font-family: var(--f-sans);
  font-style: normal;
  font-size: 17px;
  font-weight: 700;
  color: var(--c-moss);
}
.gl-pm {
  font-family: var(--f-sans);
  font-size: 20px;
  font-weight: 700;
  line-height: 1;
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--c-forest);
  box-shadow: inset 0 0 0 2px var(--c-forest);
  cursor: pointer;
}
.gl-pm:hover { background: var(--c-sage); }
.gl-knoppen { display: flex; gap: 8px; padding-top: 6px; }
.gl-lijn { display: block; width: 100%; height: auto; margin-top: 4px; overflow: visible; }
.gl-as { stroke: var(--c-sage); stroke-width: 4; stroke-linecap: round; }
.gl-punt {
  fill: var(--c-sage);
  stroke: var(--c-sage);
  stroke-width: 3;
  transition: fill 0.3s ease, stroke 0.3s ease;
}
.gl-punt.is-aan { fill: var(--c-sunflower); stroke: var(--c-sunflower); }
.gl-punt.is-nieuw { stroke: var(--c-forest); }
.gl-punt.is-stop { fill: var(--c-cream); stroke: var(--c-forest); }
.gl-punt.is-klaar { stroke-width: 5; }
.gl-getal {
  font-family: var(--f-sans);
  font-weight: 700;
  text-anchor: middle;
  fill: var(--c-forest);
  font-variant-numeric: tabular-nums;
}
.gl-getal.is-aan, .gl-getal.is-stop { fill: var(--c-ink); }
.gl-boog {
  fill: none;
  stroke: var(--c-forest);
  stroke-width: 3;
  stroke-linecap: round;
}
.gl-boogtekst {
  font-family: var(--f-sans);
  font-size: 17px;
  font-weight: 700;
  text-anchor: middle;
  fill: var(--c-forest);
}
.gl-merk path { fill: var(--c-moss); }
.gl-merk text {
  font-family: var(--f-sans);
  font-size: 17px;
  font-weight: 700;
  text-anchor: middle;
  fill: var(--c-forest);
}
.gl-merk.is-stop path, .gl-merk.is-stop text { fill: var(--c-forest); }
.gl-uit {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  min-height: 44px;
  margin-top: 6px;
}
.gl-uit-kop { font-size: 20px; font-weight: 700; color: var(--c-moss); margin-right: 6px; }
.gl-chip {
  font-family: var(--f-mono);
  font-size: 24px;
  font-weight: 700;
  min-width: 44px;
  height: 40px;
  padding: 0 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sunflower);
  color: var(--c-ink);
  border-radius: var(--r-sm);
}
.gl-leeg { font-size: 22px; color: var(--c-moss); }
.slidev-layout p.gl-zeg {
  font-size: 22px;
  line-height: 1.3;
  min-height: 2.6em;
  margin: 8px 0 0;
  max-width: none;
}

/* Telefoon: de lijn krijgt de breedte van het scherm (viewBox uit breedte), getallen minstens 16px,
   de code met de knoppen mag over twee regels. */
@container dia (max-width: 700px) {
  .gl-kop { flex-direction: column; gap: 6px; }
  .gl-code { flex-wrap: wrap; row-gap: 6px; font-size: 30px; }
  .gl-pm { width: 36px; height: 36px; font-size: 24px; }
  .gl-deel i { font-size: 16px; }
  .gl-uit-kop { font-size: 20px; }
}
</style>
