<script setup lang="ts">
/**
 * Eén pixel is drie bytes: rood, groen, blauw. Elke klik toont een pixel: de kleur, de drie bytes
 * (decimaal en als acht bits) en het totaal van 24 bits. Klik 5: hoeveel kleuren dat samen zijn.
 * De kleuren zijn de gegevens zelf. Het beeld hangt alleen af van het kliknummer. Zet `clicks: 5` op de slide.
 *
 *   <Pixelbytes />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(5, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const voorbeelden = [
  { naam: 'rood', rgb: [255, 0, 0] },
  { naam: 'geel', rgb: [255, 255, 0] },
  { naam: 'zonnebloem', rgb: [242, 183, 5] },
  { naam: 'grijs', rgb: [128, 128, 128] },
]
const nu = computed(() => voorbeelden[Math.min(stap.value, 4) - 1] ?? null)
const kleur = computed(() => (nu.value ? `rgb(${nu.value.rgb.join(',')})` : 'transparent'))
const bits = (n: number) => n.toString(2).padStart(8, '0')
const delen = ['rood', 'groen', 'blauw']
const totaal = 256 ** 3
const fmt = (n: number) => n.toLocaleString('nl-NL').replace(/\./g, ' ')
</script>

<template>
  <div class="pb">
    <div class="pb-boven">
      <div class="pb-vlak" :style="{ background: kleur }" />
      <p class="pb-naam">{{ nu ? nu.naam : 'één pixel' }}</p>
    </div>
    <div class="pb-delen">
      <div v-for="(d, i) in delen" :key="i" class="pb-deel">
        <span class="pb-label">{{ d }}</span>
        <b class="pb-getal">{{ nu ? nu.rgb[i] : '?' }}</b>
        <code class="pb-bits">{{ nu ? bits(nu.rgb[i]) : '········' }}</code>
      </div>
    </div>
    <p class="pb-totaal" :class="{ 'is-aan': stap >= 1 }">3 bytes = 24 bits per pixel</p>
    <p class="pb-totaal pb-kleuren" :class="{ 'is-aan': stap >= 5 }">256 × 256 × 256 = {{ fmt(totaal) }} kleuren</p>
  </div>
</template>

<style>
.pb { margin-top: 4px; }
.pb-boven { display: flex; align-items: center; gap: 28px; }
.pb-vlak { width: 170px; height: 80px; border-radius: var(--r-sm); box-shadow: inset 0 0 0 3px var(--c-forest); transition: background-color 0.3s ease; }
.slidev-layout p.pb-naam { font-size: 40px; font-weight: 900; margin: 0; color: var(--c-forest); }
.pb-delen { display: flex; gap: 40px; margin-top: 22px; }
.pb-deel { display: flex; flex-direction: column; gap: 2px; min-width: 240px; }
.pb-label { font-size: 22px; color: var(--c-moss); }
.pb-getal { font-size: 72px; font-weight: 900; line-height: 1; color: var(--c-forest); font-variant-numeric: tabular-nums; }
.slidev-layout .pb-bits { font-family: var(--f-mono); font-size: 26px; background: none; padding: 0; color: var(--c-moss); }
.slidev-layout p.pb-totaal { font-size: 32px; font-weight: 700; margin: 22px 0 0; opacity: 0; transition: opacity 0.3s ease; }
.slidev-layout p.pb-totaal.is-aan { opacity: 1; }
.slidev-layout p.pb-kleuren { margin-top: 8px; }
@container dia (max-width: 700px) {
  .pb-boven { flex-wrap: wrap; gap: 8px 20px; }
  .slidev-layout p.pb-naam { font-size: 32px; }
  .pb-delen { flex-direction: column; gap: 8px; }
  .pb-deel { flex-direction: row; flex-wrap: wrap; align-items: baseline; gap: 2px 14px; min-width: 0; }
  .pb-getal { font-size: 48px; }
  .pb-label { font-size: 18px; min-width: 72px; }
  .slidev-layout .pb-bits { font-size: 22px; }
  .slidev-layout p.pb-totaal { font-size: 24px; margin-top: 14px; }
}
</style>
