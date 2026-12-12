<script setup lang="ts">
/**
 * Ontdekopdracht: een rij dichte kaarten die door elkaar liggen, en één getal om te vinden.
 * De klas zegt welke kaart om moet; de docent klikt. De teller laat zien hoeveel kaarten
 * er om zijn. Interactief: het beeld hangt niet aan het kliknummer. Bedien het in het
 * venster dat de klas ziet.
 *
 * Drie vaste rondes, zodat het lesplan de antwoorden kan noemen:
 *   ronde 1: 58 ligt op plek 11;  ronde 2: 44 zit er niet in;  ronde 3: 8 ligt op plek 3.
 * Knoppen: Ronde 1, 2, 3 (alles weer dicht), Van voor naar achter (speelt lineair zoeken af),
 * Alles open.
 */
import { computed, onBeforeUnmount, ref, inject, type Ref } from 'vue'
// Speed of the explorer on /vis/ pages (always 1 in the deck).
const snelheid = inject<Ref<number>>(Symbol.for('vis-snelheid'), ref(1))

const rondes = [
  { rij: [42, 17, 85, 6, 73, 29, 91, 50, 12, 64, 38, 58, 3, 77, 21, 96], doel: 58 },
  { rij: [14, 70, 39, 88, 5, 61, 26, 47, 93, 18, 55, 9, 80, 31, 67, 2], doel: 44 },
  { rij: [66, 24, 71, 8, 49, 35, 97, 13, 82, 57, 1, 40, 75, 19, 60, 28], doel: 8 },
]

const ronde = ref(0)
const open = ref<number[]>([])
let timers: ReturnType<typeof setTimeout>[] = []

const rij = computed(() => rondes[ronde.value].rij)
const doel = computed(() => rondes[ronde.value].doel)
const gevonden = computed(() => open.value.some(i => rij.value[i] === doel.value))
const allesOm = computed(() => open.value.length === rij.value.length)

function stop() {
  timers.forEach(clearTimeout)
  timers = []
}
function kies(r: number) {
  stop()
  ronde.value = r
  open.value = []
}
function draai(i: number) {
  if (gevonden.value || open.value.includes(i)) return
  open.value = [...open.value, i]
}
function vanVoor() {
  kies(ronde.value)
  for (let i = 0; i < rij.value.length; i++) {
    timers.push(setTimeout(() => draai(i), 300 * (i + 1) / snelheid.value))
    if (rij.value[i] === doel.value) break
  }
}
function allesOpen() {
  stop()
  open.value = rij.value.map((_, i) => i)
}
onBeforeUnmount(stop)

const status = computed(() => {
  const n = open.value.length
  if (gevonden.value) return `Gevonden na ${n} ${n === 1 ? 'kaart' : 'kaarten'}.`
  if (allesOm.value) return `Alle ${n} kaarten om: ${doel.value} zit er niet in.`
  return n === 0 ? 'Welke kaart moet om?' : `${n} ${n === 1 ? 'kaart' : 'kaarten'} om, nog niet gevonden.`
})
</script>

<template>
  <div class="zk">
    <p class="zk-kop">Zoek <b>{{ doel }}</b></p>
    <div class="zk-rij">
      <button
        v-for="(g, i) in rij"
        :key="`${ronde}-${i}`"
        class="zk-kaart"
        :class="{ 'is-open': open.includes(i), 'is-doel': open.includes(i) && g === doel }"
        @click="draai(i)"
      >
        <span class="zk-getal">{{ open.includes(i) ? g : '' }}</span>
        <span class="zk-plek">{{ i }}</span>
      </button>
    </div>
    <p class="zk-status">{{ status }}</p>
    <div class="zk-knoppen">
      <button v-for="r in 3" :key="r" class="les-knop" :class="{ 'is-stil': ronde !== r - 1 }" @click="kies(r - 1)">Ronde {{ r }}</button>
      <button class="les-knop is-stil" @click="vanVoor">Van voor naar achter</button>
      <button class="les-knop is-stil" @click="allesOpen">Alles open</button>
    </div>
  </div>
</template>

<style>
.zk { margin-top: 8px; }
.slidev-layout p.zk-kop { font-size: 28px; margin: 0 0 14px; }
.zk-kop b { font-weight: 900; color: var(--c-forest); }
.zk-rij { display: grid; grid-template-columns: repeat(16, 1fr); gap: 6px; max-width: 848px; }
.zk-kaart {
  border: 0;
  padding: 0;
  background: none;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: inherit;
}
.zk-getal {
  width: 100%;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--r-sm);
  background: var(--c-forest);
  color: var(--c-ink);
  font-size: 22px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  transition: background-color 0.3s ease, transform 0.3s ease;
}
.zk-kaart.is-open .zk-getal { background: var(--c-sage); }
.zk-kaart.is-doel .zk-getal { background: var(--c-sunflower); transform: translateY(-5px); }
.zk-plek { font-size: 15px; color: var(--c-moss); margin-top: 4px; font-variant-numeric: tabular-nums; }
.slidev-layout p.zk-status { font-size: var(--t-body); margin: 16px 0 12px; min-height: 1.4em; }
.zk-knoppen { display: flex; gap: 10px; flex-wrap: wrap; }
@container dia (max-width: 700px) {
  .zk-rij { grid-template-columns: repeat(8, 1fr); row-gap: 10px; }
  .zk-plek { font-size: 16px; }
}
</style>
