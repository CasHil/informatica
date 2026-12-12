<script setup lang="ts">
/**
 * De wet van Hick als balken. De toestand is een pure functie van $clicks: klik k toont de
 * balk voor 2^k keuzes (klik 1: 2 opties). Keuzetijd T = a + b * log2(n) met a = 0,2 s en b = 0,15 s: voorbeeldwaarden.
 * Zet `clicks: 6` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const k = computed(() => Math.min(6, $clicks.value ?? 0))
const A = 0.2
const B = 0.15
const ns = [2, 4, 8, 16, 32, 64]
const balken = ns.map((n, i) => ({ n, t: A + B * Math.log2(n), i }))
const fmt = (x: number) => x.toFixed(2).replace('.', ',')
</script>

<template>
  <div class="hick">
    <div class="hick-vlak">
      <div v-for="b in balken" :key="b.n" class="hick-kolom">
        <div v-if="b.i < k" class="hick-balk" :style="{ height: (b.t / 1.2) * 250 + 'px' }">
          <span class="hick-tijd">{{ fmt(b.t) }} s</span>
        </div>
        <div v-else class="hick-leeg" />
        <span class="hick-n">{{ b.n }}</span>
      </div>
    </div>
    <p class="les-bijschrift" style="margin: 46px 0 0; font-size: 22px; color: var(--c-ink)">
      Aantal opties.
      <span v-if="k >= 2">Elke verdubbeling: 0,15 s erbij.</span>
    </p>
  </div>
</template>

<style>
.hick { width: 800px; }
.hick-vlak { display: flex; align-items: flex-end; gap: 22px; height: 290px; border-bottom: 3px solid var(--c-forest); }
.hick-kolom { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; height: 100%; position: relative; }
.hick-balk { width: 100%; background: var(--c-forest); border-radius: 4px 4px 0 0; position: relative; animation: hick-in 0.4s ease-out both; transform-origin: bottom; }
.hick-leeg { height: 0; }
.hick-tijd { position: absolute; top: -34px; left: 0; right: 0; text-align: center; font-size: 22px; font-weight: 800; color: var(--c-forest); }
.hick-n { position: absolute; bottom: -34px; font-size: 24px; font-weight: 800; }
.hick { padding-bottom: 36px; }
@keyframes hick-in { from { transform: scaleY(0); } to { transform: scaleY(1); } }
@media (prefers-reduced-motion: reduce) { .hick-balk { animation: none; } }
@container dia (max-width: 700px) {
  .hick { width: 100%; }
  .hick-vlak { gap: 8px; }
  .hick-tijd { font-size: 17px; }
  .hick-n { font-size: 22px; }
}
</style>
