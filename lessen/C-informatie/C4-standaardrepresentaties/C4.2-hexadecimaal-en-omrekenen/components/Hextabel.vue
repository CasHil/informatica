<script setup lang="ts">
/**
 * De zestien mogelijke groepjes van vier bits, met hun waarde en hun hexteken.
 * Klik 1 toont de eerste tien (cijfers), klik 2 de laatste zes (letters).
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 2` op de slide.
 *
 *   <Hextabel />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(2, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const SYMBOLEN = '0123456789ABCDEF'
// Vier kolommen van vier getallen, van boven naar beneden: 0 tot 3, 4 tot 7, enzovoort.
const cellen = Array.from({ length: 16 }, (_, i) => {
  const rij = i % 4
  const kolom = Math.floor(i / 4)
  const n = kolom * 4 + rij
  return { n, bits: n.toString(2).padStart(4, '0'), teken: SYMBOLEN[n] }
})
const aan = (n: number) => (n < 10 ? stap.value >= 1 : stap.value >= 2)
</script>

<template>
  <div class="ht">
    <div class="ht-grid">
      <div
        v-for="c in cellen"
        :key="c.n"
        class="ht-cel"
        :style="{ gridColumn: Math.floor(c.n / 4) + 1, gridRow: (c.n % 4) + 1 }"
      >
        <code class="ht-bits">{{ c.bits }}</code>
        <span class="ht-dec">= {{ c.n }}</span>
        <b class="ht-teken" :class="{ 'is-aan': aan(c.n), 'is-letter': c.n >= 10 }">{{ c.teken }}</b>
      </div>
    </div>
  </div>
</template>

<style>
.ht { margin-top: 6px; }
.ht-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px 28px; margin-top: 10px; }
.ht-cel {
  display: grid;
  grid-template-columns: 54px 1fr;
  grid-template-rows: auto auto;
  column-gap: 12px;
  align-items: center;
  height: 78px;
}
.ht-cel > .ht-bits { grid-column: 2; grid-row: 1; }
.ht-cel > .ht-dec { grid-column: 2; grid-row: 2; }
.ht-cel > .ht-teken { grid-column: 1; grid-row: 1 / span 2; }
.slidev-layout .ht-bits { font-family: var(--f-mono); font-size: 28px; font-weight: 700; background: none; padding: 0; }
.ht-dec { font-size: 26px; color: var(--c-moss); font-variant-numeric: tabular-nums; }
.ht-teken {
  font-family: var(--f-mono);
  font-size: 36px;
  width: 54px;
  height: 54px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--r-sm);
  background: var(--c-forest);
  color: var(--c-cream);
  opacity: 0;
  transform: scale(0.85);
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.ht-teken.is-letter { background: var(--c-sunflower); color: var(--c-ink); }
.ht-teken.is-aan { opacity: 1; transform: none; }
@container dia (max-width: 700px) {
  .ht-grid { gap: 10px 8px; }
  .ht-cel { grid-template-columns: 1fr; grid-template-rows: auto auto auto; justify-items: center; height: auto; row-gap: 2px; }
  .ht-cel > .ht-bits, .ht-cel > .ht-dec { grid-column: 1; }
  .ht-cel > .ht-bits { grid-row: 1; }
  .ht-cel > .ht-dec { grid-row: 2; font-size: 20px; }
  .ht-cel > .ht-teken { grid-column: 1; grid-row: 3; }
  .slidev-layout .ht-bits { font-size: 24px; }
}
</style>
