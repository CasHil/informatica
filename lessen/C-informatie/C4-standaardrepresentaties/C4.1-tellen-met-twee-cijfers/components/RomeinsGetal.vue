<script setup lang="ts">
/**
 * Hetzelfde getal in drie schrijfwijzen naast elkaar: Romeins, decimaal en binair. Bij decimaal en
 * binair bepaalt de plek wat een teken waard is (plekwaarden lichten op), bij Romeins heeft elk
 * teken een vaste waarde die je optelt (en soms aftrekt, zoals bij IV). De component zegt zelf in
 * een zin wat er bij elke stap gebeurt. Zet `clicks: 3` op de slide.
 *
 *   <RomeinsGetal :getal="14" />
 *
 * - `getal`: het getal van 1 tot en met 255 waarmee je begint.
 * - `kiesbaar`: toon een schuifbalk en knoppen waarmee je zelf een ander getal kiest (standaard aan).
 *
 * Stap 0: de drie schrijfwijzen. Stap 1: de plekwaarden van decimaal en binair. Stap 2: de
 * tekenwaarden van Romeins. Stap 3: wat ze met elkaar gemeen hebben en waarom een computer binair kiest.
 */
import { computed, ref, watch } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ getal?: number; kiesbaar?: boolean }>(), { getal: 14, kiesbaar: true })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(3, Math.max(0, $clicks.value ?? 0)))

const klem = (x: number) => Math.min(255, Math.max(1, Math.round(Number(x) || 1)))
const n = ref(klem(props.getal))
watch(() => props.getal, (v) => { n.value = klem(v) })
const kies = [4, 9, 14, 19, 44, 99, 255]

const TEKEN: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }
const REGELS: [string, number][] = [
  ['M', 1000], ['CM', 900], ['D', 500], ['CD', 400], ['C', 100], ['XC', 90], ['L', 50],
  ['XL', 40], ['X', 10], ['IX', 9], ['V', 5], ['IV', 4], ['I', 1],
]
interface Groep { tekst: string; waarde: number; aftrek: boolean }
const groepen = computed<Groep[]>(() => {
  let rest = n.value
  const uit: Groep[] = []
  for (const [tekst, waarde] of REGELS) {
    while (rest >= waarde) {
      uit.push({ tekst, waarde, aftrek: tekst.length === 2 })
      rest -= waarde
    }
  }
  return uit
})
const romeins = computed(() => groepen.value.map(g => g.tekst).join(''))
const uitleg = (g: Groep) => (g.aftrek ? `${TEKEN[g.tekst[1]]} − ${TEKEN[g.tekst[0]]} = ${g.waarde}` : String(g.waarde))

const cijfers = computed(() => String(n.value).split('').map((c, i, a) => ({ cijfer: Number(c), plek: 10 ** (a.length - 1 - i) })))
const bits = computed(() => Array.from({ length: 8 }, (_, i) => ({ bit: (n.value >> (7 - i)) & 1, plek: 2 ** (7 - i) })))
const binair = computed(() => n.value.toString(2))
const eersteEen = computed(() => bits.value.findIndex(b => b.bit === 1))

const somRomeins = computed(() => groepen.value.map(g => g.waarde).join(' + '))
const somDecimaal = computed(() => cijfers.value.map(c => c.cijfer * c.plek).join(' + '))
const somBinair = computed(() => bits.value.filter(b => b.bit).map(b => b.plek).join(' + '))

const zeg = computed(() => {
  switch (stap.value) {
    case 0:
      return `Dit is hetzelfde getal, ${n.value}, op drie manieren geschreven: Romeins ${romeins.value}, decimaal ${n.value} en binair ${binair.value}.`
    case 1:
      return 'Bij decimaal en binair bepaalt de plek wat een teken waard is. Decimaal: elke plek is tien keer zo veel als de plek rechts ervan. Binair: elke plek is twee keer zo veel. Tel de waarden van de lichte plekken op.'
    case 2:
      return 'Romeins werkt anders: elk teken is altijd evenveel waard, op welke plek het ook staat. Je telt de tekens op. Staat een kleiner teken vóór een groter teken, dan trek je het af (IV is 5 min 1).'
    default:
      return `Een plekstelsel schrijft elk getal met maar een paar soorten tekens en heeft een 0. Binair heeft er maar twee, aan en uit, precies wat een schakelaar in een computer kan. Romeins heeft 7 soorten tekens, geen 0, en rekenen ermee is lastig.`
  }
})
</script>

<template>
  <div class="rg">
    <div v-if="kiesbaar" class="rg-kies">
      <label class="rg-label">Getal
        <input v-model.number="n" type="range" min="1" max="255" step="1" aria-label="Kies een getal" @click.stop @input="n = klem(n)">
      </label>
      <div class="rg-knoppen">
        <button v-for="k in kies" :key="k" class="les-knop is-stil" :class="{ 'is-gekozen': n === k }" @click.stop="n = k">{{ k }}</button>
      </div>
    </div>

    <div class="rg-kolommen">
      <section class="rg-kol">
        <h4>Romeins</h4>
        <p class="rg-groot">{{ romeins }}</p>
        <div v-if="stap >= 2" class="rg-rij">
          <div v-for="(g, i) in groepen" :key="i" class="rg-cel is-aan">
            <b>{{ g.tekst }}</b>
            <small>{{ uitleg(g) }}</small>
          </div>
        </div>
        <p v-if="stap >= 2" class="rg-som">{{ somRomeins }} = <b>{{ n }}</b></p>
      </section>

      <section class="rg-kol">
        <h4>Decimaal <span>(tien cijfers)</span></h4>
        <p class="rg-groot">{{ n }}</p>
        <div v-if="stap >= 1" class="rg-rij">
          <div v-for="(c, i) in cijfers" :key="i" class="rg-cel is-aan">
            <b>{{ c.cijfer }}</b>
            <small>× {{ c.plek }}</small>
          </div>
        </div>
        <p v-if="stap >= 1" class="rg-som">{{ somDecimaal }} = <b>{{ n }}</b></p>
      </section>

      <section class="rg-kol">
        <h4>Binair <span>(twee cijfers)</span></h4>
        <p class="rg-groot rg-mono">{{ binair }}</p>
        <div v-if="stap >= 1" class="rg-rij rg-bits">
          <div v-for="(b, i) in bits" :key="i" class="rg-cel" :class="{ 'is-aan': b.bit === 1, 'is-voor': i < eersteEen }">
            <b>{{ b.bit }}</b>
            <small>{{ b.plek }}</small>
          </div>
        </div>
        <p v-if="stap >= 1" class="rg-som">{{ somBinair }} = <b>{{ n }}</b></p>
      </section>
    </div>

    <p v-if="stap >= 3" class="rg-tel">
      Tekens voor dit getal: Romeins {{ romeins.length }}, decimaal {{ String(n).length }}, binair {{ binair.length }}.
      Soorten tekens: Romeins 7, decimaal 10, binair 2.
    </p>
    <p class="rg-zeg">{{ zeg }}</p>
  </div>
</template>

<style>
.rg { margin-top: 6px; }
.rg-kies { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 18px; margin-bottom: 10px; }
.rg-label { display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: 18px; }
.rg-label input { width: 220px; }
.rg-knoppen { display: flex; flex-wrap: wrap; gap: 6px; }
.rg-knoppen .les-knop { padding: 4px 12px; font-size: 16px; min-width: 0; }
.rg-knoppen .les-knop.is-gekozen { background: var(--c-sunflower); color: var(--c-ink); }
.rg-kolommen { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 14px; align-items: start; }
.rg-kol { background: var(--c-track); border-radius: var(--r-sm); padding: 10px 14px 12px; min-width: 0; }
.slidev-layout .rg-kol h4 { margin: 0; font-size: 20px; font-weight: 800; color: var(--c-forest); }
.rg-kol h4 span { font-weight: 500; font-size: 15px; color: var(--c-moss); }
.slidev-layout p.rg-groot { font-size: 46px; font-weight: 900; line-height: 1.1; margin: 4px 0 8px; color: var(--c-ink); overflow-wrap: anywhere; }
.slidev-layout p.rg-mono { font-family: var(--f-mono); font-size: 40px; }
.rg-rij { display: flex; flex-wrap: wrap; gap: 4px; }
.rg-cel {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  min-width: 34px; padding: 3px 6px; border-radius: 6px;
  background: var(--c-cream); color: var(--c-muted); border: 1px solid transparent;
  transition: background-color 0.3s, color 0.3s;
}
.rg-cel b { font-size: 24px; line-height: 1.1; }
.rg-cel small { font-size: 13px; line-height: 1.2; font-variant-numeric: tabular-nums; white-space: nowrap; }
.rg-cel.is-aan { background: var(--c-sunflower); color: var(--c-ink); }
.rg-cel.is-voor { border: 1px dashed var(--c-muted); }
.rg-bits { flex-wrap: nowrap; gap: 3px; }
.rg-bits .rg-cel { flex: 1 1 0; min-width: 0; padding: 3px 0; }
.rg-bits .rg-cel small { font-size: 11px; }
.slidev-layout p.rg-som { font-size: 18px; margin: 8px 0 0; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
.slidev-layout p.rg-tel { font-size: 16px; font-weight: 700; color: var(--c-moss); margin: 8px 0 0; }
.slidev-layout p.rg-zeg { font-size: 18px; margin: 6px 0 0; min-height: 3.4em; line-height: 1.3; }
@media (prefers-reduced-motion: reduce) { .rg-cel { transition: none; } }
@container dia (max-width: 700px) {
  .rg-label input { width: 180px; height: 34px; }
  .rg-knoppen .les-knop { min-height: 34px; min-width: 34px; }
  .rg-kol h4 span { font-size: 16px; }
  .rg-cel small, .rg-bits .rg-cel small { font-size: 16px; }
}
</style>
