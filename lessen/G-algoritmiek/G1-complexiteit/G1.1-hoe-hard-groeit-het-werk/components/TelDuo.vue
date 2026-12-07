<script setup lang="ts">
/**
 * Twee tellers naast elkaar voor een groep van n spelers.
 * Links: handdrukken (iedereen schudt iedereen de hand), n(n - 1) / 2, een veelhoek met alle lijnen.
 * Rechts: teams (een team is een groepje van 0 tot en met n spelers), 2^n, elk vierkantje is een team.
 * Elke klik voegt één speler toe, van n = 2 (klik 0) tot n = 7 (klik 5).
 * Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 5` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number; begin?: number; max?: number }>(), { at: 1, begin: 2, max: 7 })
const { $clicks } = useSlideContext()
const n = computed(() => Math.min(props.max, props.begin + Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const R = 78
const punten = computed(() =>
  Array.from({ length: n.value }, (_, i) => {
    const hoek = -Math.PI / 2 + (2 * Math.PI * i) / n.value
    return { x: 100 + R * Math.cos(hoek), y: 100 + R * Math.sin(hoek) }
  }),
)
const lijnen = computed(() => {
  const uit: { x1: number; y1: number; x2: number; y2: number }[] = []
  const p = punten.value
  for (let i = 0; i < p.length; i++)
    for (let j = i + 1; j < p.length; j++) uit.push({ x1: p[i].x, y1: p[i].y, x2: p[j].x, y2: p[j].y })
  return uit
})
const handen = computed(() => (n.value * (n.value - 1)) / 2)
const teams = computed(() => 2 ** n.value)
</script>

<template>
  <div class="td">
    <p class="td-n">n = {{ n }} spelers</p>
    <div class="td-kolommen">
      <div class="td-kolom">
        <svg viewBox="0 0 200 200" class="td-svg" aria-hidden="true">
          <line v-for="(l, i) in lijnen" :key="i" :x1="l.x1" :y1="l.y1" :x2="l.x2" :y2="l.y2" class="td-lijn" />
          <circle v-for="(p, i) in punten" :key="i" :cx="p.x" :cy="p.y" r="7" class="td-punt" />
        </svg>
        <p class="td-getal">{{ handen }}</p>
        <p class="td-label">handdrukken</p>
      </div>
      <div class="td-kolom">
        <div class="td-vlak">
          <span v-for="i in teams" :key="i" class="td-team" />
        </div>
        <p class="td-getal">{{ teams }}</p>
        <p class="td-label">teams</p>
      </div>
    </div>
  </div>
</template>

<style>
.td { margin-top: 0; }
.slidev-layout p.td-n { font-size: var(--t-heading); font-weight: 700; margin: 0 0 6px; color: var(--c-forest); }
.td-kolommen { display: grid; grid-template-columns: 1fr 1fr; gap: var(--s-gap); align-items: start; }
.td-kolom { display: flex; flex-direction: column; align-items: flex-start; }
.td-svg { width: 190px; height: 190px; }
.td-lijn { stroke: var(--c-moss); stroke-width: 1.6; }
.td-punt { fill: var(--c-forest); }
.td-vlak {
  width: 200px;
  height: 190px;
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 3px;
}
.td-team { width: 11px; height: 11px; background: var(--c-forest); border-radius: 3px; }
.slidev-layout p.td-getal { font-size: 84px; font-weight: 900; line-height: 1; margin: 10px 0 0; color: var(--c-forest); font-variant-numeric: tabular-nums; }
.slidev-layout p.td-label { font-size: var(--t-heading); font-weight: 700; margin: 2px 0 0; }
</style>
