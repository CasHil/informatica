<script setup lang="ts">
/**
 * Resolutie: hetzelfde gezichtje opgebouwd uit 4 × 4, 8 × 8, 16 × 16, 32 × 32 en 64 × 64 pixels.
 * Een pixel is donker als het midden ervan op het gezicht ligt; bij 8 × 8 is het de bitmap van de ontdekking. Klik 0: 4 × 4. Klik 4: 64 × 64.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 *
 *   <Resolutie />
 */
import { computed, onMounted, ref, watch } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const maten = [4, 8, 16, 32, 64]
const n = computed(() => maten[stap.value])
const canvas = ref<HTMLCanvasElement | null>(null)
const S = 320
const GEZICHT8 = '0011110001000010101001011000000110100101100110010100001000111100'

function donker(x: number, y: number) {
  const dx = x - 0.5
  const dy = y - 0.5
  const r = Math.hypot(dx, dy)
  if (Math.abs(r - 0.42) < 0.045) return true
  if (Math.hypot(x - 0.35, y - 0.38) < 0.07) return true
  if (Math.hypot(x - 0.65, y - 0.38) < 0.07) return true
  return r > 0.2 && r < 0.29 && dy > 0.1 && Math.abs(dx) < 0.22
}
function teken() {
  const c = canvas.value
  if (!c) return
  const g = c.getContext('2d')!
  const k = n.value
  g.clearRect(0, 0, S, S)
  g.fillStyle = '#FBF7EC'
  g.fillRect(0, 0, S, S)
  g.fillStyle = '#1F1D52'
  const p = S / k
  for (let j = 0; j < k; j++) {
    for (let i = 0; i < k; i++) {
      const aan = k === 8 ? GEZICHT8[j * 8 + i] === '1' : donker((i + 0.5) / k, (j + 0.5) / k)
      if (aan) g.fillRect(i * p, j * p, p + 0.5, p + 0.5)
    }
  }
}
onMounted(teken)
watch(n, teken)
</script>

<template>
  <div class="rs">
    <canvas ref="canvas" :width="S" :height="S" class="rs-doek" />
    <div class="rs-rechts">
      <p class="rs-groot">{{ n }} × {{ n }}</p>
      <p class="les-bijschrift">{{ n * n }} pixels</p>
    </div>
  </div>
</template>

<style>
.rs { display: flex; gap: 56px; align-items: center; margin-top: 4px; }
.rs-doek { width: 320px; height: 320px; box-shadow: 0 0 0 3px var(--c-forest); border-radius: 4px; }
.slidev-layout p.rs-groot { font-size: 80px; font-weight: 900; line-height: 1; margin: 0 0 8px; color: var(--c-forest); font-variant-numeric: tabular-nums; }
.rs-rechts .les-bijschrift { font-size: 30px; color: var(--c-ink); margin: 0; }
@container dia (max-width: 700px) {
  .rs { flex-direction: column; align-items: flex-start; gap: 14px; }
  .rs-doek { max-width: 100%; height: auto; aspect-ratio: 1; }
  .slidev-layout p.rs-groot { font-size: 56px; }
  .rs-rechts .les-bijschrift { font-size: 24px; }
}
</style>
