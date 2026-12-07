<script setup lang="ts">
/**
 * K2.1: één poortsymbool met twee ingangsdraden en één uitgangsdraad, zonder waarden.
 *
 *   <Poort soort="AND" />   (soort: AND, OR, NOT of NAND; `naam` toont de naam eronder)
 */
import { computed } from 'vue'
import { BREED, HOOG, ingangY, rondje, uitX, vorm, type Soort } from './poort'

const props = withDefaults(defineProps<{ soort: Soort; naam?: boolean }>(), { naam: false })
const ing = computed(() => ingangY(props.soort, props.soort === 'NOT' ? 1 : 2))
const x0 = 40
const w = computed(() => x0 + uitX(props.soort) + 40)
</script>

<template>
  <div class="pt">
    <svg :viewBox="`0 0 ${w} ${HOOG}`" :width="w * 1.6" :height="HOOG * 1.6">
      <line v-for="(y, i) in ing" :key="i" x1="0" :y1="y" :x2="x0" :y2="y" class="pt-draad" />
      <g :transform="`translate(${x0},0)`">
        <path :d="vorm[soort]" class="pt-vorm" />
        <circle v-if="rondje(soort)" :cx="soort === 'NOT' ? 55 : 57" cy="28" r="5" class="pt-vorm" />
      </g>
      <line :x1="x0 + uitX(soort)" y1="28" :x2="w" y2="28" class="pt-draad" />
    </svg>
    <div v-if="naam" class="pt-naam">{{ soort }}</div>
  </div>
</template>

<style>
.pt { text-align: center; }
.pt-vorm { fill: var(--c-sage); stroke: var(--c-forest); stroke-width: 3; }
.pt-draad { stroke: var(--c-forest); stroke-width: 3; }
.pt-naam { font-weight: 700; font-size: 24px; color: var(--c-forest); }
</style>
