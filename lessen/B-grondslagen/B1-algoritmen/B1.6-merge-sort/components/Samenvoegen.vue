<script setup lang="ts">
/**
 * Twee gesorteerde rijen samenvoegen tot één gesorteerde rij, één klik per stap.
 * Onder `links` wijst i naar het eerste getal dat nog niet gebruikt is, onder `rechts` j.
 * Elke stap vergelijkt die twee en zet de kleinste achter in `uitkomst`. Is één rij op,
 * dan gaat de rest van de andere rij er in één stap zonder vergelijken achter.
 * De namen zijn dezelfde als in de functie `samenvoegen` uit de les.
 * Het beeld hangt alleen af van het kliknummer.
 *
 * Zet `clicks:` op de slide op het aantal vergelijkingen plus één (de rest).
 * Voor de standaardrijen zijn dat er 8.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  links?: number[]
  rechts?: number[]
  at?: number
}>(), {
  links: () => [4, 9, 12, 20],
  rechts: () => [3, 7, 15, 18],
  at: 1,
})

interface Beeld {
  i: number
  j: number
  uitkomst: number[]
  /** Welke kant net is gebruikt: 'l', 'r', of null. */
  net: 'l' | 'r' | 'rest' | null
  vergelijkingen: number
  gedachte: string
}

const beelden = computed<Beeld[]>(() => {
  const L = props.links
  const R = props.rechts
  const uit: Beeld[] = []
  let i = 0
  let j = 0
  let v = 0
  const uitkomst: number[] = []
  uit.push({ i, j, uitkomst: [], net: null, vergelijkingen: 0,
    gedachte: 'Allebei gesorteerd. i en j wijzen naar het eerste getal. De uitkomst is nog leeg.' })
  while (i < L.length && j < R.length) {
    v++
    if (L[i] <= R[j]) {
      uitkomst.push(L[i])
      const tekst = `${L[i]} of ${R[j]}? ${L[i]} is kleiner: erachter in de uitkomst, i wordt ${i + 1}.`
      i++
      uit.push({ i, j, uitkomst: [...uitkomst], net: 'l', vergelijkingen: v, gedachte: tekst })
    }
    else {
      uitkomst.push(R[j])
      const tekst = `${L[i]} of ${R[j]}? ${R[j]} is kleiner: erachter in de uitkomst, j wordt ${j + 1}.`
      j++
      uit.push({ i, j, uitkomst: [...uitkomst], net: 'r', vergelijkingen: v, gedachte: tekst })
    }
  }
  const rest = i < L.length ? L.slice(i) : R.slice(j)
  const kant = i < L.length ? 'links' : 'rechts'
  const op = i < L.length ? 'Rechts' : 'Links'
  uitkomst.push(...rest)
  uit.push({ i: L.length, j: R.length, uitkomst: [...uitkomst], net: 'rest', vergelijkingen: v,
    gedachte: `${op} is op. De rest van ${kant} (${rest.join(' ')}) gaat er zonder vergelijken achter.` })
  return uit
})

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), beelden.value.length - 1))
const beeld = computed(() => beelden.value[stap.value])
const totaal = computed(() => props.links.length + props.rechts.length)
const stageBreedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
// Smal scherm: smallere cellen, zodat acht vakjes in een rij passen (op 960 breed: 60).
const vak = computed(() => (stageBreedte.value < 700 ? 50 : 60))
</script>

<template>
  <div class="sv" :style="{ '--sv-cel': `${vak}px` }">
    <div class="sv-rij">
      <span class="sv-naam">links</span>
      <div class="sv-vakken">
        <div v-for="(w, k) in links" :key="k" class="sv-cel">
          <div class="sv-vak" :class="{ 'is-op': k < beeld.i, 'is-wijs': k === beeld.i && beeld.j < rechts.length }">{{ w }}</div>
          <span class="sv-index">{{ k }}</span>
        </div>
        <div class="sv-wijzer" :class="{ 'is-uit': beeld.i >= links.length }" :style="{ left: `${Math.min(beeld.i, links.length - 1) * vak + vak / 2 - 4}px` }">
          i = {{ beeld.i }}
        </div>
      </div>
    </div>
    <div class="sv-rij">
      <span class="sv-naam">rechts</span>
      <div class="sv-vakken">
        <div v-for="(w, k) in rechts" :key="k" class="sv-cel">
          <div class="sv-vak" :class="{ 'is-op': k < beeld.j, 'is-wijs': k === beeld.j && beeld.i < links.length }">{{ w }}</div>
          <span class="sv-index">{{ k }}</span>
        </div>
        <div class="sv-wijzer" :class="{ 'is-uit': beeld.j >= rechts.length }" :style="{ left: `${Math.min(beeld.j, rechts.length - 1) * vak + vak / 2 - 4}px` }">
          j = {{ beeld.j }}
        </div>
      </div>
    </div>
    <div class="sv-rij is-uitkomst">
      <span class="sv-naam">uitkomst</span>
      <div class="sv-vakken">
        <div v-for="k in totaal" :key="k" class="sv-cel">
          <div
            class="sv-vak"
            :class="{
              'is-leeg': k > beeld.uitkomst.length,
              'is-nieuw': beeld.net === 'rest' ? k > beelden[stap - 1]?.uitkomst.length : k === beeld.uitkomst.length && beeld.net !== null,
            }"
          >
            {{ beeld.uitkomst[k - 1] ?? '' }}
          </div>
        </div>
      </div>
    </div>
    <p class="sv-gedachte">{{ beeld.gedachte }}</p>
    <p class="les-bijschrift sv-tel">Vergelijkingen: <strong>{{ beeld.vergelijkingen }}</strong></p>
  </div>
</template>

<style>
.sv { margin-top: 6px; }
.sv-rij { display: grid; grid-template-columns: 160px 1fr; align-items: start; margin-bottom: 8px; }
.sv-rij.is-uitkomst { margin-top: 6px; }
.sv-naam { font-size: var(--t-heading); font-weight: 700; padding-top: 10px; font-family: var(--f-mono); }
.sv-vakken { position: relative; display: flex; padding-bottom: 26px; }
.sv-rij.is-uitkomst .sv-vakken { padding-bottom: 0; }
.sv-cel { width: var(--sv-cel, 60px); display: flex; flex-direction: column; align-items: center; }
.sv-vak {
  width: calc(var(--sv-cel, 60px) - 8px);
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--r-sm);
  background: var(--c-sage);
  color: var(--c-ink);
  font-size: 22px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  transition: opacity 0.3s ease, background-color 0.3s ease;
}
.sv-vak.is-op { background: transparent; color: #5F5D84; text-decoration: line-through; outline: 2px dashed #5F5D84; outline-offset: -2px; }
.sv-vak.is-wijs { background: var(--c-forest); color: var(--c-cream); }
.sv-vak.is-leeg { background: transparent; box-shadow: inset 0 0 0 2px var(--c-sage); }
.sv-vak.is-nieuw { background: var(--c-sunflower); }
.sv-index { font-size: 14px; color: var(--c-moss); margin-top: 2px; }
.sv-wijzer {
  position: absolute;
  top: 66px;
  font-size: 16px;
  font-weight: 700;
  color: var(--c-forest);
  white-space: nowrap;
  transform: translateX(-30%);
  transition: left 0.4s cubic-bezier(0.65, 0, 0.35, 1), opacity 0.3s ease;
}
.sv-wijzer.is-uit { color: #5F5D84; text-decoration: line-through; }
.slidev-layout p.sv-gedachte { font-size: var(--t-body); min-height: 1.4em; margin: 10px 0 0; max-width: 848px; }
.slidev-layout p.sv-tel { margin-top: 2px; font-size: 24px; color: var(--c-ink); }
.sv-tel strong { color: var(--c-forest); font-variant-numeric: tabular-nums; }
@container dia (max-width: 700px) {
  .sv-rij { grid-template-columns: 1fr; }
  .sv-naam { padding-top: 0; font-size: 22px; }
  .sv-index { font-size: 16px; }
  .sv-wijzer { top: 70px; }
}
</style>
