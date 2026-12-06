<script setup lang="ts">
/**
 * De gelekte database van een webshop: vier gebruikers en wat er is opgeslagen.
 * Klik 1: de twee gelijke codes lichten op. Klik 2: de vraag naar het wachtwoord.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 2` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(2, $clicks.value ?? 0))

const rijen = [
  { naam: 'Noor', code: 'c7052310ddf1', gelijk: false },
  { naam: 'Sam', code: '9ed1515819de', gelijk: true },
  { naam: 'Daan', code: '9ed1515819de', gelijk: true },
  { naam: 'Yara', code: '9871e0edd0ca', gelijk: false },
]
</script>

<template>
  <div class="lk">
    <div class="lk-kop"><span>gebruiker</span><span>opgeslagen in de database</span></div>
    <div v-for="r in rijen" :key="r.naam" class="lk-rij" :class="{ 'is-gelijk': stap >= 1 && r.gelijk }">
      <b>{{ r.naam }}</b>
      <code>{{ r.code }}</code>
    </div>
    <p class="lk-zin">
      <span v-if="stap === 0">Wat valt je op?</span>
      <span v-else-if="stap === 1">Twee gebruikers hebben dezelfde code.</span>
      <span v-else>Waar staat het wachtwoord? En hoe controleert de site je dan?</span>
    </p>
  </div>
</template>

<style>
.lk { width: 640px; margin-top: 8px; }
.lk-kop { display: flex; gap: 0; font-size: 20px; color: var(--c-moss); margin-bottom: 6px; }
.lk-kop span:first-child { width: 190px; }
.lk-rij {
  display: flex; align-items: center; height: 54px; margin-bottom: 6px; padding: 0 14px;
  background: var(--c-sage); border-radius: var(--r-sm); transition: box-shadow 0.4s ease, background-color 0.4s ease;
}
.lk-rij b { width: 176px; font-size: 26px; color: var(--c-forest); }
.lk-rij code { font-family: var(--f-mono); font-size: 26px; font-weight: 700; background: transparent; padding: 0; }
.lk-rij.is-gelijk { background: var(--c-sunflower); }
.slidev-layout p.lk-zin { font-size: var(--t-body); min-height: 1.4em; margin-top: 12px; }
</style>
