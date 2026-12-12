<script setup lang="ts">
/**
 * Hoeveel sleutels zijn er nodig? Mensen op een cirkel. Eerst een gedeelde sleutel per tweetal
 * (een lijn per tweetal), dan één sleutelpaar per persoon (geen lijnen), dan 1000 mensen.
 * Eén klik per stap; het beeld hangt alleen af van het kliknummer. Zet `clicks: 6` op de slide.
 *
 * klik 0: 3 mensen, 1: 4, 2: 5, 3: 6, 4: 10, 5: 10 mensen met sleutelparen, 6: 1000 mensen.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(6, $clicks.value ?? 0))
const ns = [3, 4, 5, 6, 10, 10, 1000]
const n = computed(() => ns[klik.value])
const paren = computed(() => klik.value === 5)
const groot = computed(() => klik.value === 6)

const R = 120
const punten = computed(() => {
  const m = groot.value ? 0 : n.value
  return Array.from({ length: m }, (_, i) => {
    const hoek = (2 * Math.PI * i) / m - Math.PI / 2
    return { x: 150 + R * Math.cos(hoek), y: 150 + R * Math.sin(hoek) }
  })
})
const lijnen = computed(() => {
  if (paren.value || groot.value) return []
  const p = punten.value
  const uit: { x1: number; y1: number; x2: number; y2: number }[] = []
  for (let i = 0; i < p.length; i++)
    for (let j = i + 1; j < p.length; j++) uit.push({ x1: p[i].x, y1: p[i].y, x2: p[j].x, y2: p[j].y })
  return uit
})
const gedeeld = computed(() => (n.value * (n.value - 1)) / 2)
const tekst = (x: number) => (x >= 10000 ? x.toLocaleString('nl-NL').replace(/\./g, '\u00a0') : String(x))
</script>

<template>
  <div class="sn">
    <svg viewBox="0 0 300 300" class="sn-plaat">
      <line
        v-for="(l, i) in lijnen" :key="i"
        :x1="l.x1" :y1="l.y1" :x2="l.x2" :y2="l.y2" class="sn-lijn"
      />
      <g v-for="(p, i) in punten" :key="'p' + i">
        <circle :cx="p.x" :cy="p.y" r="11" class="sn-punt" :class="{ 'is-paar': paren }" />
        <text v-if="paren" :x="p.x" :y="p.y + 4" class="sn-slot">P</text>
      </g>
      <text v-if="groot" x="150" y="150" class="sn-groot">1000 mensen</text>
    </svg>
    <div class="sn-rechts">
      <div class="sn-rij">
        <span class="sn-label">Mensen</span>
        <span class="sn-getal">{{ tekst(n) }}</span>
      </div>
      <div class="sn-rij" :class="{ 'is-uit': paren }">
        <span class="sn-label">Gedeelde sleutels, een per tweetal</span>
        <span class="sn-getal is-veel">{{ tekst(gedeeld) }}</span>
      </div>
      <div class="sn-rij" :class="{ 'is-uit': klik < 5 }">
        <span class="sn-label">Sleutelparen, een per persoon</span>
        <span class="sn-getal">{{ tekst(n) }}</span>
      </div>
      <p class="sn-noot" :class="{ 'is-uit': klik !== 5 }">P is een sleutelpaar. Het open slot staat in een openbaar boek.</p>
    </div>
  </div>
</template>

<style>
.sn { display: grid; grid-template-columns: 330px 1fr; gap: 24px; align-items: center; margin-top: 6px; width: 880px; }
.sn-plaat { width: 330px; height: 330px; }
.sn-lijn { stroke: var(--c-sage); stroke-width: 1.6; }
.sn-punt { fill: var(--c-forest); transition: all 0.3s ease; }
.sn-punt.is-paar { fill: var(--c-sunflower); stroke: var(--c-forest); stroke-width: 2; }
.sn-slot { font-size: 12px; font-weight: 900; text-anchor: middle; fill: var(--c-ink); }
.sn-groot { font-size: 28px; font-weight: 900; text-anchor: middle; fill: var(--c-moss); }
.sn-rij { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; padding: 8px 0; border-bottom: 2px solid var(--c-sage); transition: opacity 0.4s ease; }
.sn-rij.is-uit { opacity: 0; }
.sn-label { font-size: 22px; }
.sn-getal { font-size: 40px; font-weight: 900; color: var(--c-forest); }
.sn-getal.is-veel { color: var(--c-moss); }
.sn-noot { font-size: 20px; margin-top: 10px; transition: opacity 0.4s ease; }
.sn-noot.is-uit { opacity: 0; }
@container dia (max-width: 700px) {
  .sn { grid-template-columns: 1fr; width: 100%; gap: 8px; justify-items: center; }
  .sn-plaat { width: min(100%, 300px); height: auto; }
  .sn-rechts { width: 100%; }
  .sn-slot { font-size: 16px; }
  .sn-label { font-size: 20px; }
  .sn-getal { font-size: 32px; }
}
</style>
