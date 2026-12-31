<script setup lang="ts">
/**
 * Een verhaal met meer schakels is minder waarschijnlijk. Elke schakel heeft 80% kans, als de vorige gebeurt.
 * Elke klik voegt een schakel toe; onder de keten staat de kans op het hele verhaal (het product).
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 5` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const n = computed(() => Math.min(5, Math.max(0, $clicks.value ?? 0)))
const P = 0.8
const kans = computed(() => (n.value === 0 ? 1 : P ** n.value))
const procent = computed(() => Math.round(kans.value * 100))
</script>

<template>
  <div class="kk">
    <div class="kk-keten">
      <template v-for="i in 5" :key="i">
        <span v-if="i > 1" class="kk-pijl" :class="{ 'is-aan': n >= i }">→</span>
        <span class="kk-schakel" :class="{ 'is-aan': n >= i }">
          <b>{{ i }}</b><i v-if="n >= i">80%</i>
        </span>
      </template>
    </div>
    <div class="kk-balk"><div class="kk-vul" :style="{ width: procent + '%' }" /></div>
    <div class="kk-uit">
      <template v-if="n === 0">Kans op het hele verhaal: ?</template>
      <template v-else>Kans op het hele verhaal: <b>{{ procent }}%</b></template>
    </div>
  </div>
</template>

<style>
.kk { display: flex; flex-direction: column; gap: 22px; margin-top: 18px; }
.kk-keten { display: flex; align-items: center; gap: 8px; }
.kk-schakel { width: 120px; height: 90px; border: 3px dashed var(--c-muted); border-radius: var(--r-sm); display: flex; flex-direction: column; align-items: center; justify-content: center; color: var(--c-muted); }
.kk-schakel b { font-size: 30px; font-weight: 900; }
.kk-schakel i { font-style: normal; font-size: 22px; font-weight: 700; }
.kk-schakel.is-aan { background: var(--c-forest); border: 3px solid var(--c-forest); color: var(--c-cream); }
.kk-pijl { font-size: 28px; color: var(--c-muted); }
.kk-pijl.is-aan { color: var(--c-forest); }
.kk-balk { height: 36px; border: 3px solid var(--c-forest); border-radius: var(--r-sm); overflow: hidden; }
.kk-vul { height: 100%; background: var(--c-sunflower); transition: width 0.4s ease; }
.kk-uit { font-size: 28px; color: var(--c-forest); }
.kk-uit b { font-weight: 900; font-size: 34px; }
@media (prefers-reduced-motion: reduce) { .kk-vul { transition: none; } }
</style>
