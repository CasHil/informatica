<script setup lang="ts">
/**
 * Twee breuken naast elkaar die nooit ophouden: 1/3 in decimalen en 1/10 in bits.
 * Elke klik komen er cijfers bij. Het beeld hangt alleen af van het kliknummer. Zet `clicks: 6`.
 *
 *   <Herhaling />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(6, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const decimaal = computed(() => '3'.repeat(stap.value * 2))
const groepen = computed(() => Array.from({ length: stap.value }, () => '0011'))
const zeg = computed(() => [
  'Twee breuken. Kun je ze exact opschrijven?',
  'Je schrijft cijfers achter de komma, steeds meer.',
  'Er komt geen einde aan: je blijft 3 schrijven.',
  'Bij 1/10 in bits herhaalt 0011 zich ook steeds.',
  'Met meer bits kom je dichterbij, maar nooit precies.',
  'Een computer bewaart een vast aantal bits.',
  'Dus hij rondt af, en 0,1 wordt een net iets andere waarde.',
][stap.value])
</script>

<template>
  <div class="hh">
    <div class="hh-kol">
      <p class="hh-kop">1/3 in decimalen</p>
      <p class="hh-getal">0,<span>{{ decimaal }}</span><span v-if="stap > 0" class="hh-punt">...</span></p>
    </div>
    <div class="hh-kol">
      <p class="hh-kop">1/10 in bits</p>
      <p class="hh-getal">0,<span v-if="stap > 0">0</span><span v-for="(g, i) in groepen" :key="i" class="hh-groep"> {{ g }}</span><span v-if="stap > 0" class="hh-punt">...</span></p>
    </div>
    <p class="hh-zeg">{{ zeg }}</p>
  </div>
</template>

<style>
.hh { margin-top: 14px; display: grid; grid-template-columns: 1fr; row-gap: 14px; }
.hh-kol { display: grid; grid-template-columns: 1fr; row-gap: 2px; }
.slidev-layout p.hh-kop { font-size: 26px; font-weight: 700; margin: 0; }
.slidev-layout p.hh-getal { font-family: var(--f-mono); font-size: 44px; font-weight: 700; margin: 0; max-width: none; min-height: 1.3em; }
.hh-groep { background: var(--c-sunflower); border-radius: 4px; padding: 0 4px; margin-left: 6px; }
.hh-punt { color: var(--c-moss); }
.slidev-layout p.hh-zeg { font-size: 28px; font-weight: 700; margin: 26px 0 0; min-height: 1.4em; max-width: none; }
@container dia (max-width: 700px) { .slidev-layout p.hh-getal { font-size: 28px; overflow-wrap: anywhere; } .slidev-layout p.hh-kop { font-size: 22px; } .slidev-layout p.hh-zeg { font-size: 22px; } .hh-kol { min-width: 0; } }
</style>
