<script setup lang="ts">
/**
 * Ontdekspel: drie automaten, een beperkt aantal trekkingen, zoveel mogelijk munten.
 * De klas kiest, de docent drukt. De uitkomsten liggen vast: de n-de trekking van een
 * automaat geeft altijd dezelfde uitkomst. Dat maakt de les herhaalbaar en narekenbaar.
 * Er zijn twee sets automaten (andere volgorde van beste en slechtste), zodat de klas
 * in ronde 2 niet kan onthouden welke automaat goed was.
 * Dit onderdeel hangt niet aan het kliknummer: bedien het in het venster dat de klas ziet.
 */
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{ trekkingen?: number }>(), { trekkingen: 12 })

/** 30 vaste uitkomsten per automaat (1 = munt). Echte kansen: set 1 is 30, 50 en 70%, set 2 is 70, 30 en 50%. */
const SETS: { uit: number[][]; kans: string[] }[] = [
  {
    uit: [
      [1, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 0, 1, 0],
      [0, 1, 1, 0, 1, 0, 0, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 0, 1, 1, 0, 1, 0, 0, 0, 1, 0, 1],
      [0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 0, 0, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1],
    ],
    kans: ['30%', '50%', '70%'],
  },
  {
    uit: [
      [1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1],
      [0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 0, 1, 1, 1, 0],
      [1, 0, 0, 0, 1, 1, 0, 0, 1, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1],
    ],
    kans: ['70%', '30%', '50%'],
  },
]
const NAMEN = ['A', 'B', 'C']

const set = ref(0)
const trekken = ref<number[]>([]) // geschiedenis: welke automaat is getrokken, in volgorde
const toon = ref(false)

const uitkomsten = computed(() => {
  const teller = [0, 0, 0]
  return trekken.value.map(m => SETS[set.value].uit[m][teller[m]++])
})
const perAutomaat = computed(() =>
  [0, 1, 2].map(m => trekken.value
    .map((x, i) => (x === m ? uitkomsten.value[i] : -1))
    .filter(u => u >= 0)))
const munten = computed(() => uitkomsten.value.reduce((s, u) => s + u, 0))
const over = computed(() => props.trekkingen - trekken.value.length)

function trek(m: number) {
  if (over.value > 0) trekken.value = [...trekken.value, m]
}
function opnieuw() {
  trekken.value = []
  toon.value = false
}
function nieuweSet() {
  set.value = (set.value + 1) % SETS.length
  opnieuw()
}
</script>

<template>
  <div class="aut">
    <div class="aut-kop">
      <span><strong>{{ munten }}</strong> munten</span>
      <span>nog <strong>{{ over }}</strong> trekkingen</span>
    </div>
    <div class="aut-rij">
      <div v-for="m in 3" :key="m" class="aut-kol">
        <button class="aut-knop" :disabled="over === 0" @click.stop="trek(m - 1)">
          <span class="aut-letter">{{ NAMEN[m - 1] }}</span>
          <span>trek</span>
        </button>
        <div class="aut-munten">
          <span
            v-for="(u, i) in perAutomaat[m - 1]"
            :key="i"
            class="aut-munt"
            :class="{ 'is-munt': u === 1 }"
          >{{ u === 1 ? '1' : '' }}</span>
        </div>
        <div class="aut-som">
          {{ perAutomaat[m - 1].reduce((s, u) => s + u, 0) }} van {{ perAutomaat[m - 1].length }}
          <span v-if="toon" class="aut-kans">kans {{ SETS[set].kans[m - 1] }}</span>
        </div>
      </div>
    </div>
    <div class="aut-knoppen">
      <button class="les-knop is-stil" @click.stop="opnieuw">Opnieuw, dezelfde automaten</button>
      <button class="les-knop is-stil" @click.stop="nieuweSet">Nieuwe automaten</button>
      <label class="aut-hulp" @click.stop>
        <input v-model="toon" type="checkbox"> Toon de echte kansen
      </label>
    </div>
  </div>
</template>

<style>
.aut { margin-top: 4px; }
.aut-kop { display: flex; justify-content: space-between; font-size: var(--t-body-lg); margin-bottom: 14px; }
.aut-kop strong { font-weight: 900; font-size: 48px; color: var(--c-forest); font-variant-numeric: tabular-nums; }
.aut-rij { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.aut-kol { display: flex; flex-direction: column; gap: 10px; }
.aut-knop {
  font-family: var(--f-sans); display: flex; align-items: center; justify-content: center; gap: 14px;
  background: var(--c-forest); color: var(--c-cream); border: 0; border-radius: var(--r-sm);
  font-size: 26px; font-weight: 700; padding: 10px 0; cursor: pointer;
}
.aut-knop:hover { background: var(--c-moss); }
.aut-knop:disabled { opacity: 0.35; cursor: default; }
.aut-letter { font-size: 44px; font-weight: 900; color: var(--c-sunflower); }
.aut-munten { display: flex; flex-wrap: wrap; gap: 6px; min-height: 76px; align-content: flex-start; }
.aut-munt {
  width: 32px; height: 32px; border-radius: 50%; box-sizing: border-box;
  border: 2px solid var(--c-moss); display: inline-flex; align-items: center; justify-content: center;
  font-size: 18px; font-weight: 900; color: var(--c-ink);
}
.aut-munt.is-munt { background: var(--c-sunflower); border-color: var(--c-ink); }
.aut-som { font-size: 24px; color: var(--c-forest); font-weight: 700; }
.aut-kans { background: var(--c-sunflower); color: var(--c-ink); border-radius: var(--r-sm); padding: 0 0.4em; margin-left: 0.4em; }
.aut-knoppen { display: flex; gap: 14px; align-items: center; margin-top: 14px; }
.aut-hulp { font-size: 20px; color: var(--c-forest); cursor: pointer; }
@container dia (max-width: 700px) {
  .aut-rij { gap: 12px; }
  .aut-knoppen { flex-wrap: wrap; gap: 10px 14px; }
  .aut-knoppen .les-knop { min-height: 38px; }
  .aut-hulp { display: flex; align-items: center; gap: 10px; }
  .aut-hulp input { width: 34px; height: 34px; margin: 0; }
}
</style>
