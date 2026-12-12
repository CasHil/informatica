<script setup lang="ts">
/**
 * Twee gesprekken naast elkaar met dezelfde vragen, voor de ontdekking in I1.1.
 * Per klik komt een vraag met de twee antwoorden. Met `labels` komt er een klik
 * extra waarop zichtbaar wordt wie het programma is. Het beeld hangt alleen af
 * van het kliknummer. Zet `clicks:` op de slide gelijk aan vragen + (labels ? 1 : 0).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  vragen: string[]
  p: string[]
  q: string[]
  /** Namen van de twee kolommen. */
  namen?: [string, string]
  /** Wat er onder elke kolom komt op de laatste klik, bijvoorbeeld ['Programma', 'Mens']. */
  labels?: [string, string]
}>(), { namen: () => ['P', 'Q'] })

const { $clicks } = useSlideContext()
const stap = computed(() => $clicks.value ?? 0)
const toonLabels = computed(() => !!props.labels && stap.value > props.vragen.length)
</script>

<template>
  <div class="gs">
    <div class="gs-kop">
      <span />
      <b>{{ namen[0] }}</b>
      <b>{{ namen[1] }}</b>
    </div>
    <div v-for="(v, i) in vragen" :key="i" class="gs-rij" :class="{ 'is-open': stap > i }">
      <span class="gs-jij">{{ v }}</span>
      <span class="gs-ant">{{ p[i] }}</span>
      <span class="gs-ant">{{ q[i] }}</span>
    </div>
    <div v-if="labels" class="gs-labels" :class="{ 'is-open': toonLabels }">
      <span />
      <span class="gs-label" :class="{ 'is-prog': labels[0] === 'Programma' }">{{ labels[0] }}</span>
      <span class="gs-label" :class="{ 'is-prog': labels[1] === 'Programma' }">{{ labels[1] }}</span>
    </div>
  </div>
</template>

<style>
.gs { display: flex; flex-direction: column; gap: 14px; margin-top: 20px; }
.gs-kop, .gs-rij, .gs-labels {
  display: grid;
  grid-template-columns: 250px 1fr 1fr;
  column-gap: 18px;
  align-items: stretch;
}
.gs-kop b { font-size: 26px; color: var(--c-forest); }
.gs-rij { opacity: 0; transform: translateY(8px); transition: opacity 0.35s ease, transform 0.35s ease; }
.gs-rij.is-open { opacity: 1; transform: none; }
.gs-jij, .gs-ant {
  font-size: 22px;
  line-height: 1.25;
  padding: 10px 14px;
  border-radius: var(--r-sm);
  display: flex;
  align-items: center;
}
.gs-jij { background: var(--c-forest); color: var(--c-cream); font-weight: 700; }
.gs-ant { background: var(--c-sage); color: var(--c-ink); }
.gs-labels { opacity: 0; transition: opacity 0.4s ease; margin-top: 4px; }
.gs-labels.is-open { opacity: 1; }
.gs-label { font-size: 26px; font-weight: 900; color: var(--c-forest); }
.gs-label.is-prog { background: var(--c-sunflower); color: var(--c-ink); border-radius: var(--r-sm); padding: 2px 12px; width: fit-content; }
@container dia (max-width: 700px) {
  .gs-kop, .gs-rij, .gs-labels { grid-template-columns: 1fr 1fr; column-gap: 10px; row-gap: 6px; }
  .gs-jij { grid-column: 1 / -1; }
  .gs-kop > span:first-child, .gs-labels > span:first-child { display: none; }
  .gs-ant { padding: 8px 10px; }
}
</style>
