<script setup lang="ts">
/**
 * Hoe vaak komt elke letter voor? Staafdiagram van 417 letters Nederlandse tekst.
 * `fases` zegt welke beelden achter elkaar komen; elke klik gaat naar de volgende.
 *   plain        de tekst zelf
 *   hussel       dezelfde tekst met een gehusseld alfabet (zelfde hoogtes, andere letters)
 *   sleutelwoord dezelfde tekst met sleutelwoord HERFST (de pieken zijn weg)
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks:` op het aantal fases min 1.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  fases?: ('plain' | 'hussel' | 'sleutelwoord')[]
}>(), { fases: () => ['plain', 'hussel'] })

const DATA = {
  plain: [36, 4, 4, 18, 90, 2, 14, 12, 25, 15, 10, 24, 8, 41, 19, 5, 0, 21, 18, 32, 4, 3, 4, 0, 0, 8],
  hussel: [41, 2, 0, 3, 8, 14, 0, 19, 4, 10, 18, 4, 21, 15, 32, 4, 8, 24, 0, 25, 18, 5, 90, 36, 4, 12],
  sleutelwoord: [12, 10, 9, 8, 28, 14, 13, 10, 30, 25, 28, 32, 9, 8, 11, 12, 8, 11, 20, 17, 17, 21, 21, 20, 12, 11],
}
const TITEL = {
  plain: 'De tekst zelf',
  hussel: 'Gehusseld alfabet',
  sleutelwoord: 'Sleutelwoord HERFST',
}
const { $clicks } = useSlideContext()
const nr = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), props.fases.length - 1))
const fase = computed(() => props.fases[nr.value])
const reeks = computed(() => DATA[fase.value])
const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
const top = computed(() => reeks.value.indexOf(Math.max(...reeks.value)))
</script>

<template>
  <div class="bk">
    <p class="bk-titel">{{ TITEL[fase] }} <span class="bk-n">417 letters</span></p>
    <div class="bk-rij">
      <div v-for="(l, i) in letters" :key="l" class="bk-kolom">
        <div class="bk-staaf" :class="{ 'is-top': i === top && fase !== 'sleutelwoord' }" :style="{ height: `${(reeks[i] / 90) * 250}px` }" />
        <span class="bk-letter">{{ l }}</span>
      </div>
    </div>
  </div>
</template>

<style>
.bk { margin-top: 8px; }
.slidev-layout p.bk-titel { font-size: var(--t-heading); font-weight: 700; margin: 0 0 6px; }
.bk-n { font-size: var(--t-caption); font-weight: 300; color: var(--c-moss); margin-left: 12px; }
.bk-rij { display: flex; gap: 4px; align-items: flex-end; height: 282px; }
.bk-kolom { display: flex; flex-direction: column; align-items: center; justify-content: flex-end; width: 24px; }
.bk-staaf { width: 22px; background: var(--c-forest); border-radius: 3px 3px 0 0; transition: height 0.45s cubic-bezier(0.33, 1, 0.68, 1); min-height: 2px; }
.bk-staaf.is-top { background: var(--c-sunflower); }
.bk-letter { font-family: var(--f-mono); font-size: 18px; margin-top: 2px; }
@media (prefers-reduced-motion: reduce) { .bk-staaf { transition: none; } }
@container dia (max-width: 700px) {
  .bk-rij { gap: 1px; }
  .bk-kolom { width: auto; flex: 1; min-width: 0; }
  .bk-staaf { width: 100%; }
  .bk-letter { font-size: 16px; }
}
</style>
