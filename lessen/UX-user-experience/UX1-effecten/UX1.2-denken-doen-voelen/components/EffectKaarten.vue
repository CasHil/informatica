<script setup lang="ts">
/**
 * Negen reacties op één melding van de verzonnen app Taaltik, in drie banen.
 * Klik k (1 tot 9): kaart k verschijnt bovenaan; de klas voorspelt de baan.
 * Klik k + 1: kaart k staat in zijn baan. Klik 10: de laatste kaart staat in zijn baan.
 * Klik 11: de banen krijgen een naam (Denken, Doen, Voelen).
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 11` op de slide.
 *
 * <EffectKaarten />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()

/** baan: 0 = denken, 1 = doen, 2 = voelen */
const KAARTEN = [
  { tekst: 'Ik schrik even', baan: 2 },
  { tekst: 'Ik open de app meteen', baan: 1 },
  { tekst: 'Ik zie dat er 2 uur bij staat', baan: 0 },
  { tekst: 'Ik snap dat mijn reeks weg is als ik niet speel', baan: 0 },
  { tekst: 'Ik word een beetje gestrest', baan: 2 },
  { tekst: 'Ik doe snel nog één oefening', baan: 1 },
  { tekst: 'Ik heb zin om mijn reeks te houden', baan: 2 },
  { tekst: 'Ik zet een wekker voor morgen', baan: 1 },
  { tekst: 'Ik onthoud dat ik elke dag moet oefenen', baan: 0 },
]
const NAMEN = ['Denken', 'Doen', 'Voelen']

const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))
/** Kaart die nu bovenaan staat (nog in te delen), of null. */
const nu = computed(() => stap.value >= 1 && stap.value <= 9 ? stap.value - 1 : null)
/** Aantal kaarten dat al in een baan staat. */
const geplaatst = computed(() => Math.min(Math.max(stap.value - 1, 0), 9))
const benoemd = computed(() => stap.value >= 11)
const banen = computed(() => [0, 1, 2].map(b => KAARTEN.slice(0, geplaatst.value).filter(k => k.baan === b)))
</script>

<template>
  <div class="ek">
    <div class="ek-nu" :class="{ 'is-leeg': nu === null }">
      <span v-if="nu !== null">{{ KAARTEN[nu].tekst }}</span>
      <span v-else-if="stap === 0">Melding van Taaltik: "Noor, je reeks van 12 dagen is bijna weg! Nog 2 uur."</span>
      <span v-else>Alle reacties staan in een groep.</span>
    </div>
    <div class="ek-banen">
      <div v-for="(b, i) in banen" :key="i" class="ek-baan">
        <div class="ek-kop" :class="{ 'is-naam': benoemd }">{{ benoemd ? NAMEN[i] : `Groep ${i + 1}` }}</div>
        <div v-for="(k, j) in b" :key="j" class="ek-kaart" :class="{ 'is-nieuw': !benoemd && j === b.length - 1 && KAARTEN.indexOf(k) === geplaatst - 1 }">
          {{ k.tekst }}
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.ek { margin-top: 10px; }
.ek-nu {
  min-height: 62px;
  padding: 12px 18px;
  font-size: 24px;
  font-weight: 700;
  color: var(--c-cream);
  background: var(--c-forest);
  border-radius: var(--r-sm);
  display: flex;
  align-items: center;
}
.ek-nu.is-leeg { background: var(--c-sage); color: var(--c-forest); font-weight: 300; }
.ek-banen { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-top: 16px; }
.ek-baan { display: flex; flex-direction: column; gap: 10px; min-height: 250px; }
.ek-kop {
  font-size: 22px;
  font-weight: 700;
  color: var(--c-moss);
  border-bottom: 3px solid var(--c-sage);
  padding-bottom: 4px;
}
.ek-kop.is-naam { color: var(--c-forest); border-bottom-color: var(--c-sunflower); font-size: 26px; }
.ek-kaart {
  font-size: 21px;
  line-height: 1.25;
  padding: 8px 12px;
  background: var(--c-sage);
  color: var(--c-ink);
  border-radius: var(--r-sm);
}
.ek-kaart.is-nieuw { background: var(--c-sunflower); }
</style>
