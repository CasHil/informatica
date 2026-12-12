<script setup lang="ts">
/**
 * Raad het patroon: een interactief spel dat de docent bedient. De docent kiest een
 * verborgen patroon (een reguliere expressie). De klas noemt woorden; de docent typt ze
 * in. Elk woord komt in de kolom "past" of "past niet", op basis van het hele woord.
 * Met "Toon patroon" laat de docent het patroon zien, met "Volgend patroon" begint
 * de volgende ronde. Dit onderdeel hangt niet aan het kliknummer: bedien het in het
 * venster dat de klas ziet.
 *
 *   <PatroonSpel :patronen="['ba+!?', '(ha)+']" />
 */
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{ patronen?: string[] }>(), {
  patronen: () => ['ba+!?', '(ha)+'],
})

const nr = ref(0)
const woord = ref('')
const lijst = ref<{ w: string; past: boolean }[]>([])
const getoond = ref(false)

const geheim = computed(() => props.patronen[nr.value] ?? props.patronen[0])
const regex = computed(() => new RegExp(`^(?:${geheim.value})$`))
const past = computed(() => lijst.value.filter(x => x.past))
const pastNiet = computed(() => lijst.value.filter(x => !x.past))

function toets(w: string) {
  if (!lijst.value.some(x => x.w === w)) lijst.value.push({ w, past: regex.value.test(w) })
}
function voegToe() {
  const w = woord.value.trim()
  if (w) toets(w)
  woord.value = ''
}
function volgend() {
  nr.value = (nr.value + 1) % props.patronen.length
  lijst.value = []
  getoond.value = false
  woord.value = ''
}
function wis() {
  lijst.value = []
  getoond.value = false
}
const toonWoord = (w: string) => (w === '' ? '(leeg)' : w)
</script>

<template>
  <div class="ps2" @keydown.stop @keyup.stop>
    <div class="ps2-balk">
      <input
        v-model="woord"
        class="ps2-invoer"
        placeholder="woord, Enter"
        aria-label="Woord"
        @keydown.enter="voegToe"
      >
      <button class="les-knop" @click="voegToe">Toets</button>
      <button class="les-knop is-stil" @click="toets('')">Leeg woord</button>
      <button class="les-knop is-stil" @click="getoond = !getoond">{{ getoond ? 'Verberg patroon' : 'Toon patroon' }}</button>
      <button class="les-knop is-stil" @click="volgend">Volgend patroon</button>
      <button class="les-knop is-stil" @click="wis">Wis</button>
    </div>
    <div class="ps2-kolommen">
      <div>
        <h3 class="ps2-kop">Past</h3>
        <div class="ps2-lijst">
          <span v-for="x in past" :key="x.w" class="ps2-chip is-past">{{ toonWoord(x.w) }}</span>
        </div>
      </div>
      <div>
        <h3 class="ps2-kop">Past niet</h3>
        <div class="ps2-lijst">
          <span v-for="x in pastNiet" :key="x.w" class="ps2-chip is-niet">{{ toonWoord(x.w) }}</span>
        </div>
      </div>
    </div>
    <p v-if="getoond" class="ps2-geheim">{{ geheim }}</p>
  </div>
</template>

<style>
.ps2-balk { display: flex; gap: 10px; align-items: center; margin-top: 4px; }
.ps2-invoer {
  font-family: var(--f-mono);
  font-size: 24px;
  padding: 6px 12px;
  width: 250px;
  border: 0;
  border-radius: var(--r-sm);
  background: var(--c-cream);
  box-shadow: inset 0 0 0 2px var(--c-forest);
  color: var(--c-ink);
}
.ps2-balk .les-knop { font-size: 16px; padding: 6px 10px; white-space: nowrap; }
.ps2-kolommen { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-top: 18px; }
.slidev-layout h3.ps2-kop { font-size: 24px; margin: 0 0 10px; color: var(--c-forest); }
.ps2-lijst { display: flex; flex-wrap: wrap; gap: 10px; min-height: 190px; align-content: flex-start; }
.ps2-chip {
  font-family: var(--f-mono);
  font-size: 26px;
  font-weight: 700;
  padding: 4px 14px;
  border-radius: var(--r-sm);
}
.ps2-chip.is-past { background: var(--c-sunflower); color: var(--c-ink); }
.ps2-chip.is-niet { background: transparent; color: var(--c-forest); box-shadow: inset 0 0 0 2px var(--c-moss); text-decoration: line-through; }
.slidev-layout p.ps2-geheim {
  font-family: var(--f-mono);
  font-size: 40px;
  font-weight: 700;
  color: var(--c-forest);
  margin: 6px 0 0;
}
@container dia (max-width: 700px) {
  .ps2-balk { flex-wrap: wrap; }
  .ps2-invoer { width: 100%; box-sizing: border-box; min-height: 44px; }
  .ps2-balk .les-knop { min-height: 40px; }
  .ps2-kolommen { gap: 16px; }
  .slidev-layout p.ps2-geheim { font-size: 30px; overflow-wrap: anywhere; }
}
</style>
