<script setup lang="ts">
/**
 * Een formulier met twee velden. Klik 0: het tweede label staat even ver van het veld erboven
 * en eronder, dus je weet niet bij welk veld het hoort. Klik 1: het label staat dicht bij
 * zijn eigen veld en er is meer ruimte tussen de paren. Pure functie van $clicks.
 * Zet `clicks: 1` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const beter = computed(() => ($clicks.value ?? 0) >= 1)
</script>

<template>
  <div class="lab" :class="{ 'is-beter': beter }">
    <div class="lab-label">Straat</div>
    <div class="lab-veld" />
    <div class="lab-label">Huisnummer</div>
    <div class="lab-veld" />
  </div>
</template>

<style>
.lab { width: 440px; display: flex; flex-direction: column; background: var(--c-cream); padding: 14px 20px; border-radius: var(--r-sm); box-shadow: inset 0 0 0 2px var(--c-sage); }
.lab-veld { height: 40px; border-radius: 6px; background: #fff; box-shadow: inset 0 0 0 2px var(--c-moss); }
.lab-label { font-size: 22px; font-weight: 700; margin: 24px 0; line-height: 1; transition: margin 0.6s ease; }
.lab.is-beter .lab-label { margin: 34px 0 6px; }
.lab.is-beter .lab-label:first-child { margin-top: 0; }
.lab-label:first-child { margin-top: 0; }
@container dia (max-width: 700px) {
  .lab { width: 100%; box-sizing: border-box; }
}
</style>
