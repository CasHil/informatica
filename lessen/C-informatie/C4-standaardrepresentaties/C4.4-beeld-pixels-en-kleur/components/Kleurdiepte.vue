<script setup lang="ts">
/**
 * Kleurdiepte: hoeveel bits per pixel, hoeveel tinten. Een gearceerde bol (licht van linksboven)
 * wordt gemeten in 1, 2, 3, 4 en 8 bits per pixel. Klik 0: nog niets. Klik 1 tot en met 5: de bol met
 * 2, 4, 8, 16 en 256 tinten. De tinten lopen van donkergroen naar crème (kleuren van de brand).
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 5` op de slide.
 *
 *   <Kleurdiepte />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(5, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const bitsLijst = [1, 2, 3, 4, 8]
const n = computed(() => (stap.value ? bitsLijst[stap.value - 1] : 0))
const tinten = computed(() => (n.value ? 2 ** n.value : 0))
const N = 30
const donker = [30, 58, 43]
const licht = [245, 239, 224]
const kleurVan = (niveau: number, max: number) =>
  `rgb(${donker.map((d, i) => Math.round(d + (licht[i] - d) * (niveau / max))).join(',')})`

const cellen = computed(() => {
  if (!n.value) return []
  const max = tinten.value - 1
  const lijst: string[] = []
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const px = (x + 0.5) / N * 2 - 1
      const py = (y + 0.5) / N * 2 - 1
      const r2 = px * px + py * py
      if (r2 > 1) { lijst.push('transparent'); continue }
      const z = Math.sqrt(1 - r2)
      const l = Math.max(0, (-px * 0.5 - py * 0.5 + z * 0.7) / 0.99)
      const helder = Math.min(1, l)
      lijst.push(kleurVan(Math.min(max, Math.floor(helder * tinten.value)), max))
    }
  }
  return lijst
})
const swatches = computed(() => (n.value && n.value <= 4 ? Array.from({ length: tinten.value }, (_, i) => kleurVan(i, tinten.value - 1)) : []))
</script>

<template>
  <div class="kd">
    <div class="kd-bol" :style="{ gridTemplateColumns: `repeat(${N}, 11px)` }">
      <i v-for="(c, i) in cellen" :key="i" :style="{ background: c }" />
    </div>
    <div class="kd-rechts">
      <p v-if="n" class="kd-groot">{{ n }} {{ n === 1 ? 'bit' : 'bits' }}</p>
      <p v-else class="kd-groot">?</p>
      <p class="les-bijschrift">{{ n ? `2 tot de macht ${n} = ${tinten} tinten` : 'per pixel' }}</p>
      <div v-if="swatches.length" class="kd-tinten">
        <i v-for="(c, i) in swatches" :key="i" :style="{ background: c }" />
      </div>
      <div v-else-if="n" class="kd-verloop" />
    </div>
  </div>
</template>

<style>
.kd { display: flex; gap: 48px; align-items: flex-start; margin-top: 4px; }
.kd-bol { display: grid; width: 330px; height: 330px; }
.kd-bol i { display: block; width: 11px; height: 11px; }
.kd-rechts { min-width: 360px; }
.slidev-layout p.kd-groot { font-size: 72px; font-weight: 900; line-height: 1; margin: 6px 0 8px; color: var(--c-forest); }
.kd-rechts .les-bijschrift { font-size: 26px; color: var(--c-ink); margin: 0 0 22px; }
.kd-tinten { display: flex; flex-wrap: wrap; gap: 4px; width: 330px; }
.kd-tinten i { display: block; width: 36px; height: 36px; border-radius: 4px; box-shadow: inset 0 0 0 2px var(--c-forest); }
.kd-verloop { width: 330px; height: 36px; border-radius: 4px; background: linear-gradient(to right, rgb(30,58,43), rgb(245,239,224)); box-shadow: inset 0 0 0 2px var(--c-forest); }
@container dia (max-width: 700px) {
  .kd { flex-direction: column; gap: 14px; }
  .kd-bol { width: 100%; max-width: 330px; height: auto; aspect-ratio: 1; grid-template-columns: repeat(30, 1fr) !important; }
  .kd-bol i { width: auto; height: auto; aspect-ratio: 1; }
  .kd-rechts { min-width: 0; width: 100%; }
  .kd-tinten, .kd-verloop { width: 100%; max-width: 330px; }
  .slidev-layout p.kd-groot { font-size: 56px; }
  .kd-rechts .les-bijschrift { font-size: 22px; }
}
</style>
