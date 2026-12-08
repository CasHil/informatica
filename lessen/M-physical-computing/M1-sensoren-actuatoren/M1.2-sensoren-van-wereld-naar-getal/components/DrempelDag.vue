<script setup lang="ts">
/**
 * Een dag aan lichtmetingen (24 getallen, één per uur) als staafjes. Met `metDrempel` kun je een
 * grens kiezen: staafjes onder de grens kleuren geel (daar zou het lampje aan gaan) en onder de
 * grafiek staat hoeveel uur dat is. De docent bedient de schuif; het beeld hangt alleen af van de
 * stand van de schuif, niet van het kliknummer.
 *
 * <DrempelDag />                       alleen de metingen, zonder grens
 * <DrempelDag :met-drempel="true" />   met schuif en telling
 */
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{
  dag?: number[]
  metDrempel?: boolean
  start?: number
}>(), {
  dag: () => [2, 2, 2, 2, 3, 10, 35, 80, 130, 170, 200, 215, 220, 95, 210, 190, 150, 100, 60, 30, 12, 6, 3, 2],
  metDrempel: false,
  start: 100,
})

const drempel = ref(props.start)
const max = 255
const breed = 840
const hoog = 240
const stap = computed(() => breed / props.dag.length)
const aan = computed(() => props.dag.map((v) => v < drempel.value))
const aantalAan = computed(() => aan.value.filter(Boolean).length)
const yVan = (v: number) => hoog - (v / max) * hoog
</script>

<template>
  <div class="dd">
    <svg :viewBox="`0 0 ${breed} ${hoog + 36}`" :width="breed" :height="hoog + 36">
      <g v-for="(v, i) in dag" :key="i">
        <rect
          :x="i * stap + 3" :y="yVan(v)" :width="stap - 6" :height="hoog - yVan(v)"
          :fill="metDrempel && aan[i] ? 'var(--c-sunflower)' : 'var(--c-forest)'"
        />
        <text v-if="i % 3 === 0" :x="i * stap + stap / 2" :y="hoog + 24" text-anchor="middle" class="dd-as">{{ i }}u</text>
      </g>
      <line v-if="metDrempel" x1="0" :x2="breed" :y1="yVan(drempel)" :y2="yVan(drempel)"
            stroke="var(--c-moss)" stroke-width="3" stroke-dasharray="10 6" />
      <text v-for="(v, i) in dag" :key="'g' + i" :x="i * stap + stap / 2" :y="yVan(v) - 4" text-anchor="middle" class="dd-getal">{{ v }}</text>
    </svg>
    <div v-if="metDrempel" class="dd-regel">
      <label class="dd-schuif">
        <span>grens: <b>{{ drempel }}</b></span>
        <input type="range" min="0" :max="max" v-model.number="drempel" @click.stop />
      </label>
      <p class="dd-aan">lamp aan: <b>{{ aantalAan }}</b> van 24 uur</p>
    </div>
  </div>
</template>

<style>
.dd { margin-top: 4px; }
.dd svg { display: block; }
.dd-as { font-family: var(--f-sans); font-size: 16px; fill: var(--c-moss); font-weight: 700; }
.dd-getal { font-family: var(--f-sans); font-size: 13px; fill: var(--c-ink); font-weight: 700; paint-order: stroke; stroke: var(--c-cream); stroke-width: 5px; stroke-linejoin: round; }
.dd-regel { display: flex; align-items: center; gap: 40px; margin-top: 4px; }
.dd-schuif { display: flex; align-items: center; gap: 14px; font-size: 22px; }
.dd-schuif input { width: 300px; accent-color: var(--c-forest); }
.slidev-layout p.dd-aan { margin: 0; font-size: 24px; }
</style>
