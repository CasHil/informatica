<script setup lang="ts">
/**
 * De grootte van een ongecomprimeerd plaatje: breedte × hoogte × bytes per pixel.
 * Links een rechthoek met de afmetingen, rechts de som in stappen. Klik 1: aantal pixels.
 * Klik 2: maal de bytes per pixel. Klik 3: in megabytes (1 MB = 1 000 000 bytes). 
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 3` op de slide.
 *
 *   <Beeldgrootte :breedte="1920" :hoogte="1080" :bytes="3" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ breedte?: number; hoogte?: number; bytes?: number; at?: number }>(), {
  breedte: 1920,
  hoogte: 1080,
  bytes: 3,
  at: 1,
})
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(3, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const fmt = (n: number) => n.toLocaleString('nl-NL').replace(/\./g, ' ')
const pixels = computed(() => props.breedte * props.hoogte)
const totaal = computed(() => pixels.value * props.bytes)
const mb = computed(() => (totaal.value / 1_000_000).toLocaleString('nl-NL', { maximumFractionDigits: 1 }))
const vorm = computed(() => ({ width: '300px', height: `${Math.round(300 * props.hoogte / props.breedte)}px` }))
</script>

<template>
  <div class="bg">
    <div class="bg-links">
      <div class="bg-vlak" :style="vorm"><span>{{ fmt(breedte) }} × {{ fmt(hoogte) }}</span></div>
      <p class="les-bijschrift">{{ bytes }} bytes per pixel</p>
    </div>
    <div class="bg-sommen">
      <p class="bg-regel" :class="{ 'is-aan': stap >= 1 }">{{ fmt(breedte) }} × {{ fmt(hoogte) }} = <b>{{ fmt(pixels) }}</b> pixels</p>
      <p class="bg-regel" :class="{ 'is-aan': stap >= 2 }">{{ fmt(pixels) }} × {{ bytes }} = <b>{{ fmt(totaal) }}</b> bytes</p>
      <p class="bg-regel is-groot" :class="{ 'is-aan': stap >= 3 }">ongeveer <b>{{ mb }} MB</b></p>
    </div>
  </div>
</template>

<style>
.bg { display: flex; gap: 48px; align-items: flex-start; margin-top: 10px; }
.bg-links { width: 300px; flex: none; }
.bg-vlak { display: flex; align-items: center; justify-content: center; background: var(--c-sage); box-shadow: inset 0 0 0 3px var(--c-forest); border-radius: 4px; font-size: 24px; font-weight: 700; color: var(--c-forest); }
.bg-links .les-bijschrift { margin-top: 10px; }
.bg-sommen { flex: 1; }
.slidev-layout p.bg-regel { font-size: 30px; margin: 0 0 22px; opacity: 0; transition: opacity 0.3s ease; }
.slidev-layout p.bg-regel.is-aan { opacity: 1; }
.bg-regel b { color: var(--c-forest); font-variant-numeric: tabular-nums; }
.slidev-layout p.bg-regel.is-groot { font-size: 52px; font-weight: 900; margin-top: 34px; }
@container dia (max-width: 700px) {
  .bg { flex-direction: column; gap: 14px; }
  .bg-links { width: 300px; max-width: 100%; }
  .bg-sommen { width: 100%; }
  .slidev-layout p.bg-regel { font-size: 26px; margin-bottom: 12px; overflow-wrap: anywhere; }
  .slidev-layout p.bg-regel.is-groot { font-size: 40px; margin-top: 18px; }
}
</style>
