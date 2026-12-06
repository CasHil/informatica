<script setup lang="ts">
/**
 * Een IPv4-adres ontleed: vier getallen, elk van 0 tot en met 255.
 * Klik 1: de vier getallen krijgen een nummer. Klik 2: elk getal is één byte.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 2` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ adres?: string; at?: number }>(), {
  adres: '192.0.2.10',
  at: 1,
})
const delen = computed(() => props.adres.split('.'))
const { $clicks } = useSlideContext()
const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))
</script>

<template>
  <div class="adres">
    <div class="adres-rij">
      <template v-for="(d, i) in delen" :key="i">
        <div class="adres-deel">
          <div class="adres-getal" :class="{ 'is-open': stap >= 1 }">{{ d }}</div>
          <div class="adres-naam" :class="{ 'is-aan': stap >= 1 }">getal {{ i + 1 }}</div>
          <div class="adres-bereik" :class="{ 'is-aan': stap >= 2 }">0 tot en met 255</div>
        </div>
        <div v-if="i < 3" class="adres-punt">.</div>
      </template>
    </div>
    <p class="adres-zin">
      <span v-if="stap === 0">Het adres van een laptop thuis.</span>
      <span v-else-if="stap === 1">Vier getallen, gescheiden door punten.</span>
      <span v-else>Elk getal is één byte: 8 bits, dus 256 mogelijkheden.</span>
    </p>
  </div>
</template>

<style>
.adres { margin-top: 36px; }
.adres-rij { display: flex; align-items: flex-start; gap: 10px; }
.adres-deel { display: flex; flex-direction: column; align-items: center; width: 170px; }
.adres-getal {
  width: 100%;
  text-align: center;
  background: var(--c-sage);
  border-radius: var(--r-sm);
  font-size: 56px;
  font-weight: 900;
  color: var(--c-ink);
  font-variant-numeric: tabular-nums;
  padding: 12px 0;
  transition: background-color 0.4s ease;
}
.adres-getal.is-open { background: var(--c-forest); color: var(--c-cream); }
.adres-punt { font-size: 56px; font-weight: 900; color: var(--c-forest); padding-top: 12px; }
.adres-naam,
.adres-bereik {
  font-size: 20px;
  font-weight: 700;
  color: var(--c-moss);
  margin-top: 8px;
  opacity: 0;
  transition: opacity 0.4s ease;
}
.adres-bereik { margin-top: 2px; }
.adres-naam.is-aan, .adres-bereik.is-aan { opacity: 1; }
.slidev-layout p.adres-zin { margin-top: 36px; font-size: var(--t-body); min-height: 1.4em; }
</style>
