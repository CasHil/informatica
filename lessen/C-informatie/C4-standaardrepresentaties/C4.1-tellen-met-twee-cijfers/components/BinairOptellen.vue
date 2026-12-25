<script setup lang="ts">
/**
 * C4.1: twee bytes (acht bits) kolom voor kolom bij elkaar optellen, met de overdracht
 * erbij, en wat er gebeurt als het antwoord niet meer in acht bits past (overloop).
 * Stap 0 is het begin, stap 1 tot en met 8 is een kolom (van rechts naar links), stap 9
 * is het eindoordeel. Het beeld hangt alleen af van het kliknummer.
 *
 *   <BinairOptellen :a="45" :b="27" />   zet `clicks: 9` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ a?: number; b?: number; at?: number }>(), { a: 45, b: 27, at: 1 })
const { $clicks } = useSlideContext()
const STAPPEN = 9
const stap = computed(() => Math.min(STAPPEN, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const klem = (n: number) => Math.max(0, Math.min(255, Math.round(Number(n) || 0)))
const A = computed(() => klem(props.a))
const B = computed(() => klem(props.b))
const bits = (n: number) => Array.from({ length: 8 }, (_, i) => (n >> (7 - i)) & 1)

interface Kolom { x: number; y: number; som: number; bit: number; uit: number; in: number }
// Kolom k = 0 is de rechtse kolom.
const kolommen = computed<Kolom[]>(() => {
  const ba = bits(A.value).toReversed()
  const bb = bits(B.value).toReversed()
  const uit: Kolom[] = []
  let over = 0
  for (let k = 0; k < 8; k++) {
    const som = ba[k] + bb[k] + over
    uit.push({ x: ba[k], y: bb[k], in: over, som, bit: som % 2, uit: som >> 1 })
    over = som >> 1
  }
  return uit
})
const totaal = computed(() => A.value + B.value)
const overloop = computed(() => totaal.value > 255)
const antwoord = computed(() => totaal.value % 256)

const klaar = computed(() => Math.min(8, stap.value)) // aantal kolommen af
const huidig = computed(() => (stap.value >= 1 && stap.value <= 8 ? stap.value - 1 : -1))
const bin2 = (n: number) => n.toString(2)
const ord = (k: number) => (k === 0 ? 'rechtse kolom' : `${k + 1}e kolom van rechts`)

const tekst = computed(() => {
  const s = stap.value
  if (s === 0) return `Je telt ${A.value} en ${B.value} op, als bytes van acht bits. Je begint rechts, net als bij optellen met pen en papier: kolom voor kolom, en een overdracht gaat naar de kolom links ervan.`
  if (s <= 8) {
    const k = kolommen.value[s - 1]
    const som = `${k.x} + ${k.y}${k.in ? ' + 1 (overdracht)' : ''} = ${k.som}`
    const wat = k.som === 0 ? 'Onder de streep komt een 0.'
      : k.som === 1 ? 'Onder de streep komt een 1.'
      : k.som === 2 ? `Twee is 10 in binair: onder de streep komt een 0 en de 1 gaat als overdracht naar links.`
      : `Drie is 11 in binair: onder de streep komt een 1 en een 1 gaat als overdracht naar links.`
    return `${ord(s - 1)[0].toUpperCase() + ord(s - 1).slice(1)}: ${som}. ${wat}`
  }
  if (overloop.value) {
    return `De laatste kolom geeft nog een overdracht, maar een byte heeft maar acht plekken. Die 1 valt weg (overloop). Het antwoord is ${bin2(antwoord.value).padStart(8, '0')}, dus ${antwoord.value} in plaats van ${totaal.value}.`
  }
  return `Klaar, en er is geen overdracht over. ${bin2(antwoord.value).padStart(8, '0')} is ${antwoord.value}, en dat klopt: ${A.value} + ${B.value} = ${totaal.value}.`
})

// Rekenkolommen van links naar rechts: een extra cel links voor een overdracht die wegvalt.
const cellen = computed(() => {
  const ba = bits(A.value)
  const bb = bits(B.value)
  return Array.from({ length: 9 }, (_, i) => {
    if (i === 0) return { a: '', b: '', r: stap.value === 9 && overloop.value ? '1' : '', extra: true }
    const k = 8 - i // kolomnummer van rechts
    const klaarK = k < klaar.value
    return { a: String(ba[i - 1]), b: String(bb[i - 1]), r: klaarK ? String(kolommen.value[k].bit) : '', extra: false }
  })
})
// Overdracht: de overdracht uit kolom k staat boven kolom k+1 (de cel links ervan).
const overdrachtBoven = computed(() => Array.from({ length: 9 }, (_, i) => {
  // cel i heeft kolomnummer k = 8 - i (cel 0 is k = 8, de extra cel)
  const k = 8 - i
  if (k < 1) return ''
  const rechts = kolommen.value[k - 1]
  return k - 1 < klaar.value && rechts.uit ? '1' : ''
}))
const celK = (i: number) => 8 - i
</script>

<template>
  <div class="bo">
    <div class="bo-raster" role="table" aria-label="Binair optellen">
      <div class="bo-rij bo-over" role="row">
        <span role="rowheader" class="bo-label">overdracht</span>
        <span v-for="(c, i) in cellen" :key="i" role="cell" class="bo-cel" :class="{ 'is-nu': huidig >= 0 && celK(i) === huidig, 'is-extra': c.extra }">{{ overdrachtBoven[i] }}</span>
      </div>
      <div class="bo-rij" role="row">
        <span role="rowheader" class="bo-label">{{ A }}</span>
        <span v-for="(c, i) in cellen" :key="i" role="cell" class="bo-cel" :class="{ 'is-nu': huidig >= 0 && celK(i) === huidig, 'is-extra': c.extra }">{{ c.a }}</span>
      </div>
      <div class="bo-rij bo-onder" role="row">
        <span role="rowheader" class="bo-label">+ {{ B }}</span>
        <span v-for="(c, i) in cellen" :key="i" role="cell" class="bo-cel" :class="{ 'is-nu': huidig >= 0 && celK(i) === huidig, 'is-extra': c.extra }">{{ c.b }}</span>
      </div>
      <div class="bo-rij bo-uit" role="row">
        <span role="rowheader" class="bo-label">{{ stap === 9 ? `= ${antwoord}` : '=' }}</span>
        <span v-for="(c, i) in cellen" :key="i" role="cell" class="bo-cel" :class="{ 'is-nu': huidig >= 0 && celK(i) === huidig, 'is-extra': c.extra, 'is-weg': c.extra && c.r }">{{ c.r }}</span>
      </div>
      <div class="bo-rij bo-noot" role="row">
        <span role="rowheader" class="bo-label" />
        <span role="cell" class="bo-wegtekst" :class="{ 'is-aan': stap === 9 && overloop }">past niet in een byte</span>
        <span role="cell" class="bo-bytetekst">de acht plekken van een byte</span>
      </div>
    </div>
    <p class="bo-tekst">{{ tekst }}</p>
  </div>
</template>

<style scoped>
.bo { width: 880px; max-width: 100%; }
.bo-raster { display: flex; flex-direction: column; gap: 4px; }
.bo-rij { display: grid; grid-template-columns: 110px repeat(9, 1fr); gap: 4px; align-items: center; }
.bo-label { font-weight: 800; font-size: 20px; color: var(--c-ink, #1f1d52); text-align: right; padding-right: 8px; }
.bo-cel { height: 46px; display: grid; place-items: center; font: 800 26px/1 ui-monospace, Menlo, monospace; border-radius: 8px; background: rgb(214 211 232 / 0.35); color: var(--c-forest, #1f1d52); transition: background 300ms ease, box-shadow 300ms ease; }
.bo-over .bo-cel { height: 30px; font-size: 20px; background: transparent; color: #d62828; }
.bo-uit .bo-cel { background: var(--c-sage, #d6d3e8); }
.bo-onder .bo-cel { border-bottom: 3px solid var(--c-forest, #1f1d52); border-radius: 8px 8px 0 0; }
.bo-cel.is-nu { box-shadow: 0 0 0 3px #d62828; }
.bo-cel.is-extra { background: transparent; border: 2px dashed rgb(31 29 82 / 0.2); }
.bo-cel.is-weg { background: #fbd3d3; color: #d62828; text-decoration: line-through; border-color: #d62828; }
.bo-noot { grid-template-columns: 110px 1fr 8fr; }
.bo-wegtekst { font-size: 13px; color: transparent; text-align: center; line-height: 1.1; }
.bo-wegtekst.is-aan { color: #d62828; font-weight: 700; }
.bo-bytetekst { font-size: 13px; color: #5F5D84; text-align: center; border-top: 2px solid #5F5D84; padding-top: 3px; }
.bo-tekst { margin: 10px 0 0; font-size: 20px; line-height: 1.4; min-height: 4.2em; }
@media (max-width: 640px) { .bo-rij { grid-template-columns: 62px repeat(9, 1fr); } .bo-noot { grid-template-columns: 62px 1fr 8fr; } .bo-label { font-size: 15px; } .bo-cel { font-size: 18px; height: 38px; } .bo-tekst { font-size: 17px; } }
@container dia (max-width: 700px) {
  .bo-wegtekst { grid-column: 2 / 7; grid-row: 1; font-size: 16px; text-align: left; white-space: nowrap; }
  .bo-bytetekst { grid-column: 3 / -1; grid-row: 2; font-size: 16px; }
  .bo-noot { grid-template-columns: 62px repeat(9, 1fr); row-gap: 2px; }
}
@container dia (max-width: 700px) {
  .bo-rij, .bo-noot { grid-template-columns: 84px repeat(9, 1fr); }
  .bo-label { font-size: 16px; padding-right: 4px; }
}
</style>
