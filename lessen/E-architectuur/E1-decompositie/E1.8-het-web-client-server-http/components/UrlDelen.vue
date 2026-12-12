<script setup lang="ts">
/**
 * Een URL in delen: schema, host en pad. Elke klik laat één deel zien met zijn rol.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 3` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(3, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const delen = [
  { tekst: 'https://', naam: 'schema', rol: 'welke afspraak' },
  { tekst: 'www.example.nl', naam: 'host', rol: 'welke computer' },
  { tekst: '/nieuws/sport.html', naam: 'pad', rol: 'welke pagina' },
]
const zinnen = [
  'Een URL is het adres van één pagina. Wat zit erin?',
  'Het schema: met welke afspraak praat de browser? Bij https wordt het verkeer tussen browser en server versleuteld.',
  'De host: de computer met de website. DNS zoekt hier het adres bij.',
  'Het pad: welke pagina op die computer. Het komt in de eerste regel van het verzoek.',
]
</script>

<template>
  <div class="url">
    <div class="url-rij">
      <div v-for="(d, i) in delen" :key="i" class="url-deel" :class="{ 'is-aan': stap > i, 'is-nu': stap === i + 1 }">
        <div class="url-tekst">{{ d.tekst }}</div>
        <div class="url-naam">{{ d.naam }}</div>
        <div class="url-rol">{{ d.rol }}</div>
      </div>
    </div>
    <p class="url-zin">{{ zinnen[stap] }}</p>
  </div>
</template>

<style>
.url { margin-top: 28px; }
.url-rij { display: flex; align-items: flex-start; }
.url-deel { display: flex; flex-direction: column; align-items: center; }
.url-tekst {
  font-family: var(--f-mono);
  font-size: 30px;
  font-weight: 700;
  padding: 10px 6px;
  border-radius: var(--r-sm);
  background: var(--c-sage);
  color: var(--c-ink);
  transition: background-color 0.4s ease, color 0.4s ease;
  white-space: nowrap;
}
.url-deel.is-aan .url-tekst { background: var(--c-forest); color: var(--c-cream); }
.url-deel.is-nu .url-tekst { background: var(--c-sunflower); color: var(--c-ink); }
.url-naam, .url-rol { opacity: 0; transition: opacity 0.4s ease; text-align: center; }
.url-naam { font-size: 24px; font-weight: 900; color: var(--c-forest); margin-top: 10px; }
.url-rol { font-size: 20px; font-weight: 700; color: var(--c-moss); }
.url-deel.is-aan .url-naam, .url-deel.is-aan .url-rol { opacity: 1; }
.slidev-layout p.url-zin { margin-top: 40px; font-size: 24px; min-height: 2.7em; max-width: 820px; }
@container dia (max-width: 700px) {
  .url { margin-top: 12px; }
  .url-rij { flex-wrap: wrap; row-gap: 10px; }
  .url-tekst { font-size: 22px; }
  .slidev-layout p.url-zin { margin-top: 20px; font-size: 22px; min-height: 4.2em; }
}
</style>
