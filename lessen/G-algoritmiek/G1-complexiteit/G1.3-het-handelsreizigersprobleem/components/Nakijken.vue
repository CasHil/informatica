<script setup lang="ts">
/**
 * Een rondreis nakijken kost n optellingen. Vijf steden (A tot en met E) met de afstanden van het
 * werkblad (niet op schaal). De rondreis A, B, C, D, E, A wordt per klik één kant verder getekend,
 * met het lopende totaal: 11, 15, 28, 31, 43. Klik 6 zet er de vergelijking naast voor 20 steden.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 6` op de slide.
 *
 * Afstanden: AB 11, AC 9, AD 3, AE 12, BC 4, BD 6, BE 13, CD 13, CE 12, DE 3.
 * Rondreis A B C D E A: 11 + 4 + 13 + 3 + 12 = 43. Bij 20 steden: 20 optellingen, 19! / 2 = 60 822 550 204 416 000 rondreizen.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(6, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const namen = ['A', 'B', 'C', 'D', 'E']
const punten = namen.map((_, i) => {
  const hoek = (-90 + i * 72) * (Math.PI / 180)
  return { x: 170 + 120 * Math.cos(hoek), y: 160 + 120 * Math.sin(hoek) }
})
const alle: [number, number][] = []
for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) alle.push([i, j])
const route = [0, 1, 2, 3, 4, 0]
const afstand: Record<string, number> = { '01': 11, '12': 4, '23': 13, '34': 3, '04': 12 }
const kant = (a: number, b: number) => afstand[`${Math.min(a, b)}${Math.max(a, b)}`]
const stukken = computed(() => route.slice(0, -1).map((v, i) => ({
  van: v, naar: route[i + 1], d: kant(v, route[i + 1]), zicht: klik.value > i, nu: klik.value === i + 1,
})))
const gezien = computed(() => stukken.value.filter((s) => s.zicht))
const som = computed(() => gezien.value.reduce((a, s) => a + s.d, 0))
const midden = (a: number, b: number) => ({ x: (punten[a].x + punten[b].x) / 2, y: (punten[a].y + punten[b].y) / 2 })
</script>

<template>
  <div class="nk">
    <svg viewBox="0 0 340 320" class="nk-svg" aria-hidden="true">
      <line v-for="([a, b], i) in alle" :key="i" :x1="punten[a].x" :y1="punten[a].y" :x2="punten[b].x" :y2="punten[b].y" class="nk-los" />
      <template v-for="(s, i) in stukken" :key="i">
        <line v-if="s.zicht" :x1="punten[s.van].x" :y1="punten[s.van].y" :x2="punten[s.naar].x" :y2="punten[s.naar].y" class="nk-kant" :class="{ 'is-nu': s.nu }" />
        <text v-if="s.zicht" :x="midden(s.van, s.naar).x" :y="midden(s.van, s.naar).y" class="nk-getal">{{ s.d }}</text>
      </template>
      <g v-for="(p, i) in punten" :key="i">
        <circle :cx="p.x" :cy="p.y" r="17" class="nk-stad" />
        <text :x="p.x" :y="p.y + 6" class="nk-naam">{{ namen[i] }}</text>
      </g>
    </svg>
    <div class="nk-tekst">
      <p class="nk-som">
        <template v-if="gezien.length === 0">Rondreis A, B, C, D, E, A.</template>
        <template v-else>{{ gezien.map((s) => s.d).join(' + ') }} = {{ som }}</template>
      </p>
      <p v-if="klik >= 5" class="nk-n">Nakijken: <b>5</b> optellingen.</p>
      <p v-if="klik >= 6" class="nk-vs">Bij 20 steden: <b>20</b> optellingen om één rondreis na te kijken. Alle rondreizen proberen: <b>60 822 550 204 416 000</b>.</p>
    </div>
  </div>
</template>

<style>
.nk { display: grid; grid-template-columns: 360px 1fr; gap: 24px; margin-top: 0; align-items: start; }
.nk-svg { width: 360px; height: 340px; }
.nk-los { stroke: var(--c-sage); stroke-width: 1.5; }
.nk-kant { stroke: var(--c-moss); stroke-width: 5; stroke-linecap: round; }
.nk-kant.is-nu { stroke: var(--c-sunflower); }
.nk-stad { fill: var(--c-forest); }
.nk-naam { fill: var(--c-cream); font-size: 20px; font-weight: 900; text-anchor: middle; }
.nk-getal { font-size: 22px; font-weight: 900; fill: var(--c-ink); text-anchor: middle; paint-order: stroke; stroke: var(--c-cream); stroke-width: 5px; }
.slidev-layout p.nk-som { font-size: 34px; font-weight: 900; color: var(--c-forest); margin: 20px 0 0; font-variant-numeric: tabular-nums; }
.slidev-layout p.nk-n { font-size: 28px; margin: 14px 0 0; }
.slidev-layout p.nk-vs { font-size: 26px; margin: 14px 0 0; }
@container dia (max-width: 700px) {
  .nk { grid-template-columns: 1fr; gap: 8px; }
  .nk-svg { max-width: 100%; height: auto; }
  .slidev-layout p.nk-som { margin-top: 4px; }
}
</style>
