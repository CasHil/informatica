<script setup lang="ts">
/**
 * Muntenopbrengst over 100 trekkingen voor drie manieren van kiezen, uit het
 * Python-programma op de volgende slide (random.seed(212)). Eén klik per lijn:
 * 1 nooit verkennen, 2 soms verkennen (20%), 3 alleen verkennen. Het beeld hangt
 * alleen af van het kliknummer. Zet `clicks: 3` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

/** Totaal aantal munten na 0, 10, 20, ... 100 trekkingen. */
const REEKSEN = [
  { naam: 'nooit verkennen', kleur: 'var(--c-moss)', y: [0, 5, 8, 11, 13, 17, 17, 20, 25, 27, 30], gem: 30 },
  { naam: 'soms verkennen', kleur: 'var(--c-sunflower)', y: [0, 2, 5, 10, 17, 23, 29, 37, 44, 50, 57], gem: 57 },
  { naam: 'alleen verkennen', kleur: 'var(--c-ink)', y: [0, 6, 10, 15, 20, 27, 34, 38, 44, 48, 52], gem: 50 },
]
const { $clicks } = useSlideContext()
const n = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), 3))

const W = 520, H = 300, L = 46, R = 14, T = 12, B = 38
const px = (i: number) => L + (i / 10) * (W - L - R)
const py = (v: number) => H - B - (v / 60) * (H - T - B)
const pad = (y: number[]) => y.map((v, i) => `${px(i)},${py(v)}`).join(' ')
</script>

<template>
  <div class="vb">
    <svg :viewBox="`0 0 ${W} ${H}`" class="vb-plot" role="img" aria-label="Muntenopbrengst per manier van kiezen">
      <line :x1="L" :y1="py(0)" :x2="W - R" :y2="py(0)" class="vb-as" />
      <line :x1="L" :y1="py(0)" :x2="L" :y2="py(60)" class="vb-as" />
      <text v-for="t in [0, 20, 40, 60]" :key="'y' + t" :x="L - 8" :y="py(t) + 5" class="vb-tik" text-anchor="end">{{ t }}</text>
      <text v-for="t in [0, 5, 10]" :key="'x' + t" :x="px(t)" :y="py(0) + 24" class="vb-tik" text-anchor="middle">{{ t * 10 }}</text>
      <text :x="W - R" :y="H - 4" class="vb-tik" text-anchor="end">trekkingen</text>
      <polyline
        v-for="(r, i) in REEKSEN"
        :key="i"
        :points="pad(r.y)"
        class="vb-lijn"
        :class="{ 'is-zichtbaar': n > i }"
        :style="{ stroke: r.kleur }"
      />
    </svg>
    <div class="vb-leg">
      <div v-for="(r, i) in REEKSEN" :key="i" class="vb-regel" :class="{ 'is-zichtbaar': n > i }">
        <span class="vb-kleur" :style="{ background: r.kleur }" />
        <span class="vb-naam">{{ r.naam }}</span>
        <b>{{ r.y[10] }} munten</b>
        <span class="vb-gem">gemiddeld {{ r.gem }}</span>
      </div>
    </div>
  </div>
</template>

<style>
.vb { display: grid; grid-template-columns: 520px 1fr; gap: 28px; align-items: center; }
.vb-plot { width: 520px; height: auto; }
.vb-as { stroke: var(--c-moss); stroke-width: 2; }
.vb-tik { fill: var(--c-moss); font-size: 14px; font-family: var(--f-sans); }
.vb-lijn { fill: none; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; opacity: 0; transition: opacity 0.4s; }
.vb-lijn.is-zichtbaar { opacity: 1; }
.vb-leg { display: flex; flex-direction: column; gap: 14px; font-size: 22px; }
.vb-regel { display: grid; grid-template-columns: 20px 1fr; gap: 2px 10px; opacity: 0; transition: opacity 0.4s; }
.vb-regel.is-zichtbaar { opacity: 1; }
.vb-kleur { width: 18px; height: 18px; border-radius: 50%; align-self: center; grid-row: 1 / 4; }
.vb-naam { font-weight: 700; color: var(--c-forest); }
.vb-regel b { grid-column: 2; font-size: 28px; font-variant-numeric: tabular-nums; }
.vb-gem { grid-column: 2; color: var(--c-moss); font-size: 18px; margin-top: -4px; }
@container dia (max-width: 700px) {
  .vb { grid-template-columns: 1fr; gap: 12px; }
  .vb-plot { width: 100%; }
  .vb-tik { font-size: 19px; }
}
</style>
