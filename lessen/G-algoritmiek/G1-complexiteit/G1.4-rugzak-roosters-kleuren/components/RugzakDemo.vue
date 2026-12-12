<script setup lang="ts">
/**
 * De rugzak vullen, bediend door de docent: klik op een voorwerp om het in of uit
 * de rugzak te doen. Je ziet het gewicht, de waarde en hoeveel rugzakken je al hebt
 * geprobeerd. "Toon de beste" laat de beste rugzak zien (alle combinaties
 * doorgerekend). Geen kliknummer: bedien het in het venster dat de klas ziet.
 *
 *   <RugzakDemo />                 (standaardspullen, 10 kg)
 */
import { computed, ref } from 'vue'

interface Ding { naam: string; kg: number; punten: number }

const props = withDefaults(defineProps<{
  spullen?: Ding[]
  maximum?: number
}>(), {
  spullen: () => [
    { naam: 'tent', kg: 4, punten: 9 },
    { naam: 'slaapzak', kg: 3, punten: 7 },
    { naam: 'kookset', kg: 2, punten: 5 },
    { naam: 'eten', kg: 3, punten: 8 },
    { naam: 'waterfles', kg: 2, punten: 6 },
    { naam: 'regenjas', kg: 1, punten: 4 },
    { naam: 'camera', kg: 1, punten: 5 },
    { naam: 'boek', kg: 2, punten: 3 },
  ],
  maximum: 10,
})

const erin = ref<boolean[]>(props.spullen.map(() => false))
const geprobeerd = ref(0)
const beste = ref(0)
const toonBeste = ref(false)

const gewicht = computed(() => props.spullen.reduce((s, d, i) => s + (erin.value[i] ? d.kg : 0), 0))
const waarde = computed(() => props.spullen.reduce((s, d, i) => s + (erin.value[i] ? d.punten : 0), 0))
const teZwaar = computed(() => gewicht.value > props.maximum)

const optimum = computed(() => {
  const n = props.spullen.length
  let bw = -1
  let bc = 0
  for (let c = 0; c < 2 ** n; c++) {
    let g = 0
    let w = 0
    for (let i = 0; i < n; i++) if (c & (1 << i)) { g += props.spullen[i].kg; w += props.spullen[i].punten }
    if (g <= props.maximum && w > bw) { bw = w; bc = c }
  }
  return { waarde: bw, set: props.spullen.map((_, i) => !!(bc & (1 << i))) }
})

function wissel(i: number) {
  const nieuw = [...erin.value]
  nieuw[i] = !nieuw[i]
  erin.value = nieuw
  toonBeste.value = false
  geprobeerd.value++
  if (gewicht.value <= props.maximum && waarde.value > beste.value) beste.value = waarde.value
}
function leeg() { erin.value = props.spullen.map(() => false); toonBeste.value = false }
function laatBeste() { erin.value = optimum.value.set; toonBeste.value = true }
function nieuw() { leeg(); geprobeerd.value = 0; beste.value = 0 }
</script>

<template>
  <div class="rz">
    <div class="rz-spullen">
      <button
        v-for="(d, i) in spullen"
        :key="d.naam"
        class="rz-ding"
        :class="{ 'is-erin': erin[i] }"
        @click.stop="wissel(i)"
      >
        <b>{{ d.naam }}</b>
        <span>{{ d.kg }} kg, {{ d.punten }} punten</span>
      </button>
    </div>
    <div class="rz-rechts">
      <div class="rz-balk">
        <div class="rz-vul" :class="{ 'is-te-zwaar': teZwaar }" :style="{ width: Math.min(100, (gewicht / maximum) * 100) + '%' }" />
      </div>
      <p class="rz-regel">Gewicht: <b>{{ gewicht }}</b> van {{ maximum }} kg <span v-if="teZwaar" class="rz-mark">te zwaar</span></p>
      <p class="rz-regel">Waarde: <b>{{ waarde }}</b> punten</p>
      <p class="les-bijschrift">Beste rugzak die past, tot nu toe: {{ beste }} punten, na {{ geprobeerd }} klikken</p>
      <p v-if="toonBeste" class="rz-regel">De beste van alle {{ 2 ** spullen.length }} rugzakken: <b>{{ optimum.waarde }}</b> punten</p>
      <div class="rz-knoppen">
        <button class="les-knop is-stil" @click.stop="leeg">Leeg</button>
        <button class="les-knop" @click.stop="laatBeste">Toon de beste</button>
        <button class="les-knop is-stil" @click.stop="nieuw">Opnieuw beginnen</button>
      </div>
    </div>
  </div>
</template>

<style>
.rz { display: grid; grid-template-columns: 430px 1fr; gap: 36px; margin-top: 4px; }
.rz-spullen { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; align-content: start; }
.rz-ding {
  font-family: var(--f-sans);
  text-align: left;
  background: transparent;
  color: var(--c-ink);
  border: 0;
  box-shadow: inset 0 0 0 2px var(--c-sage);
  border-radius: var(--r-sm);
  padding: 8px 12px;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  font-size: 22px;
}
.rz-ding span { font-size: 18px; font-weight: 300; }
.rz-ding.is-erin { background: var(--c-forest); color: var(--c-cream); box-shadow: none; }
.rz-balk { height: 26px; background: var(--c-sage); border-radius: var(--r-sm); overflow: hidden; }
.rz-vul { height: 100%; background: var(--c-forest); transition: width 0.25s ease; }
.rz-vul.is-te-zwaar { background: var(--c-sunflower); }
.slidev-layout p.rz-regel { font-size: 28px; margin: 10px 0 0; }
.rz-mark { background: var(--c-sunflower); color: var(--c-ink); border-radius: var(--r-sm); padding: 0 0.25em; font-weight: 700; }
.rz-knoppen { display: flex; gap: 10px; margin-top: 16px; flex-wrap: wrap; }
@container dia (max-width: 700px) {
  .rz { grid-template-columns: 1fr; gap: 16px; }
  .rz .les-knop { min-height: 36px; }
}
</style>
