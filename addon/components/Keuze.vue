<script setup lang="ts">
/**
 * Meerkeuzevraag voor controle van begrip met wisbordjes.
 * De leerlingen schrijven een letter op, steken tegelijk op, daarna onthult
 * de docent het antwoord met één klik. Zet `clicks: 1` (of hoger) op de slide.
 *
 * <Keuze :opties="['4', '5', '16', '32']" :goed="1" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  opties: string[]
  /** Index van het goede antwoord, vanaf 0. */
  goed: number
  /** Klik waarop het antwoord verschijnt. */
  at?: number
}>(), { at: 1 })

const { $clicks } = useSlideContext()
const onthuld = computed(() => ($clicks.value ?? 0) >= props.at)
const letters = 'ABCDEF'
</script>

<template>
  <ol class="keuze" :class="{ 'is-onthuld': onthuld }">
    <li
      v-for="(optie, i) in opties"
      :key="i"
      :class="{ 'is-goed': i === goed }"
    >
      <span class="keuze-letter">{{ letters[i] }}</span>
      <span class="keuze-tekst" v-html="optie" />
    </li>
  </ol>
</template>

<style>
.slidev-layout ol.keuze {
  list-style: none;
  padding: 0;
  margin: 26px 0 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px 40px;
  max-width: 820px;
}
.slidev-layout ol.keuze > li {
  display: flex;
  align-items: baseline;
  gap: 14px;
  margin: 0;
  padding: 0;
  font-size: var(--t-body-lg);
  transition: color 0.3s ease;
}
.slidev-layout ol.keuze > li::before,
.slidev-layout ol.keuze > li::marker { content: none; display: none; }
.keuze-letter {
  font-weight: 900;
  color: var(--c-forest);
  min-width: 1.1em;
}
.keuze-tekst { position: relative; }
/* Na het onthullen: de foute antwoorden worden rustiger, maar blijven leesbaar (WCAG AA). */
.keuze.is-onthuld > li:not(.is-goed) .keuze-letter,
.keuze.is-onthuld > li:not(.is-goed) .keuze-tekst { color: #5F5D84; font-weight: 300; }
.keuze.is-onthuld > li:not(.is-goed) .keuze-tekst { text-decoration: line-through; text-decoration-thickness: 1.5px; }
/* Het goede antwoord krijgt de markering van de site (zie styles/merk.css). */
.keuze.is-onthuld > li.is-goed .keuze-tekst {
  background: var(--c-mark, rgb(242 183 5 / 0.5));
  color: var(--c-ink);
  border-radius: 3px;
  padding: 0.05em 0.15em;
  font-weight: 700;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}
</style>
