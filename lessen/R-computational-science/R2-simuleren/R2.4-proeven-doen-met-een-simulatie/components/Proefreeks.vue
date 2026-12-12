<script setup lang="ts">
/**
 * Dezelfde instellingen, honderd runs: wat komt eruit? Eén klik.
 * Klik 0: alle 100 runs, geteld per tiental mensen dat ziek is geweest.
 * Klik 1: het gemiddelde erbij.
 * De uitkomsten zijn een echte reeks van `een_run(0)` met `random.seed(3)` (zie het lesplan, Materiaal).
 * Het beeld hangt alleen af van het kliknummer.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max($clicks.value ?? 0, 0), 1))

// aantal runs per tiental: 0 tot 9, 10 tot 19, ... 90 tot 100
const telling = [19, 0, 0, 0, 0, 0, 0, 0, 10, 71]
const gemiddelde = 76.3

const vb = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => vb.value < 700)
const B = computed(() => (smal.value ? 430 : 780))
const H = 330, L = 60, R = 20
const breedte = computed(() => B.value - L - R)
const hoogste = 71
</script>

<template>
  <div class="pr">
    <svg :viewBox="`0 0 ${B} ${H}`" class="pr-svg" role="img" aria-label="Uitkomsten van honderd runs met dezelfde instellingen">
      <line :x1="L" :x2="B - R" :y1="H - 56" :y2="H - 56" class="pr-as" />
      <g v-for="(n, i) in telling" :key="i">
        <rect
          v-if="n > 0"
          :x="L + i * (breedte / 10) + 6" :y="H - 56 - (n / hoogste) * 220"
          :width="breedte / 10 - 12" :height="(n / hoogste) * 220" rx="3" :class="i < 1 ? 'pr-klein' : 'pr-groot'"
        />
        <text v-if="n > 0" :x="L + i * (breedte / 10) + breedte / 20" :y="H - 62 - (n / hoogste) * 220" text-anchor="middle" class="pr-getal">{{ n }}</text>
        <text :x="L + i * (breedte / 10) + breedte / 20" :y="H - 32" text-anchor="middle" class="pr-label">{{ i * 10 }}</text>
      </g>
      <text :x="B - R" :y="H - 6" text-anchor="end" class="pr-label">mensen ziek geweest (per tiental), 100 runs</text>
      <g v-if="stap === 1">
        <line :x1="L + (gemiddelde / 100) * breedte" :x2="L + (gemiddelde / 100) * breedte" :y1="30" :y2="H - 56" class="pr-gem" />
        <text :x="L + (gemiddelde / 100) * breedte - 10" :y="22" text-anchor="end" class="pr-gemtekst">gemiddelde 76,3</text>
      </g>
    </svg>
  </div>
</template>

<style>
.pr { margin-top: 6px; }
.pr-svg { width: 100%; max-height: 340px; display: block; }
.pr-label { font-size: 17px; fill: var(--c-moss); font-family: var(--f-sans); }
.pr-getal { font-size: 18px; font-weight: 700; fill: var(--c-ink); font-family: var(--f-sans); }
.pr-groot { fill: var(--c-forest); }
.pr-klein { fill: var(--c-sunflower); }
.pr-as { stroke: var(--c-sage); stroke-width: 2; }
.pr-gem { stroke: var(--c-moss); stroke-width: 3; stroke-dasharray: 8 6; }
.pr-gemtekst { font-size: 20px; font-weight: 700; fill: var(--c-ink); font-family: var(--f-sans); }
</style>
