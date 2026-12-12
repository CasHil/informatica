<script setup lang="ts">
/**
 * Te weinig samples. Een toon van 8 trillingen per seconde (1 seconde in beeld, dus 8 golven)
 * wordt gemeten met 32, 20, 12 en 10 samples per seconde. De lijn verbindt alleen de metingen.
 * Klik 0: de toon zelf. Klik 1: 32 per seconde, de toon klopt. Klik 2: 20, onregelmatig.
 * Klik 3: 12, er lijken 4 golven. Klik 4: 10, er lijken 2 golven: een trager geluid dat niet bestond.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 *
 *   <Alias />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const tarieven = [32, 20, 12, 10]
const golven = [8, 8, 4, 2]
const toon = (t: number) => Math.sin(2 * Math.PI * 8 * t + 0.5)
const W = 640
const H = 260
const x = (t: number) => 14 + t * (W - 28)
const y = (v: number) => H / 2 - v * (H / 2 - 20)
const echt = Array.from({ length: 401 }, (_, i) => `${x(i / 400).toFixed(1)},${y(toon(i / 400)).toFixed(1)}`).join(' ')
const rate = computed(() => (stap.value ? tarieven[stap.value - 1] : 0))
const metingen = computed(() => (rate.value ? Array.from({ length: rate.value + 1 }, (_, k) => ({ t: k / rate.value, v: toon(k / rate.value) })) : []))
const lijn = computed(() => metingen.value.map(m => `${x(m.t).toFixed(1)},${y(m.v).toFixed(1)}`).join(' '))
const oordeel = computed(() => (stap.value === 1 ? 'klopt' : stap.value === 2 ? 'klopt bijna' : stap.value >= 3 ? 'klopt niet' : ''))
</script>

<template>
  <div class="al">
    <svg :viewBox="`0 0 ${W} ${H}`" class="al-svg">
      <line :x1="14" :x2="W - 14" :y1="y(0)" :y2="y(0)" class="al-nul" />
      <polyline :points="echt" class="al-echt" :class="{ 'is-zacht': stap > 0 }" />
      <polyline v-if="stap" :points="lijn" class="al-lijn" />
      <circle v-for="(m, i) in metingen" :key="i" :cx="x(m.t)" :cy="y(m.v)" r="5" class="al-punt" />
    </svg>
    <div class="al-rechts">
      <p class="al-groot">{{ rate || '?' }}</p>
      <p class="les-bijschrift">samples per seconde</p>
      <p v-if="stap" class="al-golven">je ziet <b>{{ golven[stap - 1] }}</b> golven</p>
      <p v-if="oordeel" class="al-oordeel" :class="{ 'is-fout': stap >= 3 }">{{ oordeel }}</p>
    </div>
  </div>
</template>

<style>
.al { display: flex; gap: 24px; align-items: center; margin-top: 6px; }
.al-svg { width: 640px; height: 260px; flex: none; }
.al-nul { stroke: var(--c-moss); stroke-width: 2; }
.al-echt { fill: none; stroke: var(--c-forest); stroke-width: 5; stroke-linejoin: round; transition: stroke 0.3s ease; }
.al-echt.is-zacht { stroke: var(--c-sage); }
.al-lijn { fill: none; stroke: var(--c-forest); stroke-width: 3; stroke-linejoin: round; }
.al-punt { fill: var(--c-sunflower); stroke: var(--c-forest); stroke-width: 2; }
.slidev-layout p.al-groot { font-size: 84px; font-weight: 900; line-height: 0.9; margin: 0; color: var(--c-forest); font-variant-numeric: tabular-nums; }
.al-rechts .les-bijschrift { font-size: 22px; color: var(--c-ink); margin: 6px 0 10px; }
.slidev-layout p.al-golven { font-size: 28px; margin: 0; }
.slidev-layout p.al-oordeel { display: inline-block; font-size: 28px; font-weight: 900; margin: 12px 0 0; padding: 2px 14px; border-radius: var(--r-sm); background: var(--c-sunflower); color: var(--c-ink); }
.slidev-layout p.al-oordeel.is-fout { background: transparent; text-decoration: underline wavy var(--c-sunflower); text-underline-offset: 8px; }
@container dia (max-width: 700px) {
  .al { flex-direction: column; align-items: stretch; gap: 10px; }
  .al-svg { width: 100%; height: auto; aspect-ratio: 640 / 260; }
  .slidev-layout p.al-groot { font-size: 60px; }
}
</style>
