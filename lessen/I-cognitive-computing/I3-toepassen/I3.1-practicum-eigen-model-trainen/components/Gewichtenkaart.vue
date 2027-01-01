<script setup lang="ts">
/**
 * Het model leert welke vakjes tellen. Een raster van 5 bij 5 toont het gewicht van elk
 * vakje op vijf momenten van het trainen (gemeten met leer.py op de zes voorbeelden
 * uit voorbeelden.txt: drie keer T, drie keer L). Blauw trekt naar T, geel naar L.
 * Eén klik per moment; het beeld hangt alleen af van het kliknummer. Zet `clicks: 4`.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const momenten = [{"ronde": 0, "w": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], "fout": 0.5, "goed": 3}, {"ronde": 1, "w": [0.04, 0.13, 0.13, 0.13, 0.13, -0.13, 0.04, 0.13, 0.04, 0.0, -0.13, 0.0, 0.13, 0.0, 0.0, -0.13, -0.04, 0.13, 0.0, 0.0, -0.13, -0.13, -0.05, -0.13, -0.09], "fout": 0.288, "goed": 6}, {"ronde": 3, "w": [0.08, 0.26, 0.26, 0.26, 0.26, -0.26, 0.08, 0.26, 0.08, 0.0, -0.26, 0.0, 0.26, 0.0, 0.0, -0.26, -0.07, 0.26, 0.0, 0.0, -0.26, -0.26, -0.1, -0.26, -0.17], "fout": 0.141, "goed": 6}, {"ronde": 10, "w": [0.14, 0.42, 0.42, 0.42, 0.42, -0.44, 0.13, 0.42, 0.13, 0.0, -0.44, 0.0, 0.42, 0.0, 0.0, -0.44, -0.13, 0.42, 0.0, 0.0, -0.44, -0.44, -0.16, -0.44, -0.29], "fout": 0.048, "goed": 6}, {"ronde": 200, "w": [0.29, 0.84, 0.84, 0.84, 0.84, -0.89, 0.24, 0.84, 0.24, 0.0, -0.89, 0.0, 0.84, 0.0, 0.0, -0.89, -0.25, 0.84, 0.0, 0.0, -0.89, -0.89, -0.33, -0.89, -0.56], "fout": 0.002, "goed": 6}] as { ronde: number; w: number[]; fout: number; goed: number }[]
const { $clicks } = useSlideContext()
const nr = computed(() => Math.min(momenten.length - 1, Math.max(0, $clicks.value ?? 0)))
const nu = computed(() => momenten[nr.value])
const kleur = (w: number) => {
  const a = Math.min(1, Math.abs(w) / 0.9)
  return w >= 0 ? `rgba(10, 29, 71, ${a})` : `rgba(43, 123, 189, ${a})`
}
</script>

<template>
  <div class="gk">
    <div class="gk-raster">
      <div
        v-for="(w, i) in nu.w" :key="i" class="gk-vak"
        :style="{ background: kleur(w) }"
      >
        <span :class="{ 'is-licht': w > 0.45 }">{{ w.toFixed(1).replace(".", ",") }}</span>
      </div>
    </div>
    <div class="gk-info">
      <p class="gk-getal">{{ nu.ronde }}</p>
      <p class="gk-label">{{ nu.ronde === 1 ? 'ronde getraind' : 'rondes getraind' }}</p>
      <p class="gk-regel">Gemiddelde fout: <b>{{ nu.fout.toFixed(2).replace(".", ",") }}</b></p>
      <p class="gk-regel">Goed: <b>{{ nu.goed }} van 6</b></p>
      <p class="gk-regel gk-uitleg">Donker trekt naar T. Blauw trekt naar L.</p>
    </div>
  </div>
</template>

<style>
.gk { display: flex; gap: 56px; align-items: flex-start; margin-top: 8px; }
.gk-raster { display: grid; grid-template-columns: repeat(5, 74px); gap: 5px; }
.gk-vak {
  width: 74px; height: 74px; border-radius: var(--r-sm); background-clip: padding-box;
  box-shadow: inset 0 0 0 2px var(--c-sage);
  display: flex; align-items: center; justify-content: center;
  font-size: 20px; font-weight: 700; color: var(--c-ink);
  transition: background 0.3s;
}
.gk-vak .is-licht { color: var(--c-cream); }
.slidev-layout p.gk-getal { font-size: 120px; font-weight: 900; line-height: 0.9; margin: 0; color: var(--c-forest); font-variant-numeric: tabular-nums; }
.slidev-layout p.gk-label { font-size: 26px; font-weight: 700; margin: 4px 0 24px; }
.slidev-layout p.gk-regel { font-size: 24px; margin: 6px 0; }
.slidev-layout p.gk-uitleg { font-size: 22px; color: var(--c-moss); margin-top: 20px; }
@container dia (max-width: 700px) {
  .gk { flex-direction: column; gap: 16px; }
}
</style>
