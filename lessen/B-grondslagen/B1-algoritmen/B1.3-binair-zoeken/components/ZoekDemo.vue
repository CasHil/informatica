<script setup lang="ts">
/**
 * Ontdekopdracht: een gesorteerde rij dichte vakjes en één getal om te vinden.
 * De klas zegt welk vakje open moet; de teller laat zien hoeveel er nodig waren.
 * Met de knoppen kan de docent lineair en binair zoeken laten afspelen.
 */
import { computed, onBeforeUnmount, ref, inject, type Ref } from 'vue'
// Speed of the explorer on /vis/ pages (always 1 in the deck).
const snelheid = inject<Ref<number>>(Symbol.for('vis-snelheid'), ref(1))

const props = withDefaults(defineProps<{ aantal?: number }>(), { aantal: 31 })

const waarden = ref<number[]>([])
const doel = ref(0)
const open = ref<Set<number>>(new Set())
const hulp = ref(false)
const bezig = ref(false)
let timers: ReturnType<typeof setTimeout>[] = []

function nieuweRonde() {
  stop()
  const lijst: number[] = []
  let v = 1 + Math.floor(Math.random() * 4)
  for (let i = 0; i < props.aantal; i++) {
    lijst.push(v)
    v += 1 + Math.floor(Math.random() * 5)
  }
  waarden.value = lijst
  // Niet uit de eerste vijf: daar wint lineair zoeken, en dat verwart de vergelijking.
  doel.value = lijst[5 + Math.floor(Math.random() * (lijst.length - 5))]
  open.value = new Set()
}
function dicht() {
  stop()
  open.value = new Set()
}
function stop() {
  timers.forEach(clearTimeout)
  timers = []
  bezig.value = false
}
function openVak(i: number) {
  if (gevonden.value) return
  open.value = new Set([...open.value, i])
}
function speel(volgorde: number[]) {
  dicht()
  bezig.value = true
  volgorde.forEach((i, n) => {
    timers.push(setTimeout(() => {
      openVak(i)
      if (n === volgorde.length - 1) bezig.value = false
    }, 350 * (n + 1) / snelheid.value))
  })
}
function lineair() {
  const volgorde: number[] = []
  for (let i = 0; i < waarden.value.length; i++) {
    volgorde.push(i)
    if (waarden.value[i] === doel.value) break
  }
  speel(volgorde)
}
function binair() {
  const volgorde: number[] = []
  let laag = 0
  let hoog = waarden.value.length - 1
  while (laag <= hoog) {
    const midden = Math.floor((laag + hoog) / 2)
    volgorde.push(midden)
    if (waarden.value[midden] === doel.value) break
    if (waarden.value[midden] < doel.value) laag = midden + 1
    else hoog = midden - 1
  }
  speel(volgorde)
}

const gevonden = computed(() => [...open.value].some(i => waarden.value[i] === doel.value))
/** Grenzen van het stuk waar het doel nog kan liggen, afgeleid uit de open vakjes. */
const grens = computed(() => {
  let links = -1
  let rechts = waarden.value.length
  for (const i of open.value) {
    if (waarden.value[i] < doel.value) links = Math.max(links, i)
    if (waarden.value[i] > doel.value) rechts = Math.min(rechts, i)
  }
  return { links, rechts }
})
function valtWeg(i: number) {
  if (!hulp.value || open.value.has(i)) return false
  return i <= grens.value.links || i >= grens.value.rechts
}

nieuweRonde()
onBeforeUnmount(stop)
</script>

<template>
  <div class="zoek">
    <div class="zoek-kop">
      <span class="zoek-doel">Zoek <strong>{{ doel }}</strong></span>
      <span class="zoek-teller">
        <strong>{{ open.size }}</strong> {{ open.size === 1 ? 'vakje' : 'vakjes' }} geopend
        <span v-if="gevonden" class="zoek-klaar">gevonden</span>
      </span>
    </div>
    <div class="zoek-rij">
      <button
        v-for="(w, i) in waarden"
        :key="i"
        class="zoek-vak"
        :class="{
          'is-open': open.has(i),
          'is-doel': open.has(i) && w === doel,
          'is-weg': valtWeg(i),
        }"
        :disabled="bezig"
        :aria-label="`vakje ${i + 1}`"
        @click.stop="openVak(i)"
      >
        <span>{{ open.has(i) ? w : '' }}</span>
      </button>
    </div>
    <div class="zoek-knoppen">
      <button class="les-knop" @click.stop="nieuweRonde">Nieuwe ronde</button>
      <button class="les-knop is-stil" @click.stop="dicht">Alles dicht</button>
      <button class="les-knop is-stil" :disabled="bezig" @click.stop="lineair">Speel lineair af</button>
      <button class="les-knop is-stil" :disabled="bezig" @click.stop="binair">Speel binair af</button>
      <label class="zoek-hulp" @click.stop>
        <input v-model="hulp" type="checkbox"> Toon wat wegvalt
      </label>
    </div>
  </div>
</template>

<style>
.zoek { margin-top: 6px; }
.zoek-kop {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: var(--t-body-lg);
  margin-bottom: 18px;
}
.zoek-doel strong {
  font-weight: 900;
  font-size: 56px;
  color: var(--c-forest);
  margin-left: 0.15em;
  font-variant-numeric: tabular-nums;
}
.zoek-teller strong {
  font-weight: 900;
  font-size: 42px;
  color: var(--c-forest);
  font-variant-numeric: tabular-nums;
}
.zoek-klaar {
  background: var(--c-sunflower);
  color: var(--c-ink);
  font-weight: 700;
  border-radius: var(--r-sm);
  padding: 0 0.3em;
  margin-left: 0.4em;
}
.zoek-rij {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  gap: 3px;
}
.zoek-vak {
  height: 96px;
  border: 0;
  border-radius: 4px;
  background: var(--c-forest);
  color: var(--c-ink);
  font-family: var(--f-sans);
  font-size: 15px;
  font-weight: 700;
  padding: 0;
  cursor: pointer;
  transition: background-color 0.25s ease, opacity 0.35s ease, transform 0.25s ease;
}
.zoek-vak:hover:not(.is-open) { background: var(--c-moss); }
.zoek-vak.is-open {
  background: var(--c-sage);
  transform: translateY(-6px);
}
.zoek-vak.is-doel { background: var(--c-sunflower); }
.zoek-vak.is-weg { background: transparent; color: var(--c-muted); outline: 2px dashed var(--c-muted); outline-offset: -2px; }
.zoek-knoppen {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 26px;
}
.zoek-hulp {
  font-size: 18px;
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}
.zoek-hulp input { width: 18px; height: 18px; accent-color: var(--c-forest); }
@container dia (max-width: 700px) {
  .zoek-rij { grid-auto-flow: row; grid-template-columns: repeat(11, 1fr); grid-auto-columns: auto; gap: 6px; }
  .zoek-vak { height: 52px; font-size: 16px; }
  .zoek-knoppen { flex-wrap: wrap; margin-top: 18px; }
  .zoek-hulp { margin-left: 0; min-height: 34px; }
  .zoek-hulp input { width: 34px; height: 34px; }
}
</style>
