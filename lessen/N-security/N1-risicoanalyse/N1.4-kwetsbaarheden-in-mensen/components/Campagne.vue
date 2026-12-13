<script setup lang="ts">
/**
 * Een nepbericht, bedacht voor de les, gaat naar een klein en een groot bedrijf. Elke medewerker
 * klikt met kans 5 procent. Elke klik van de docent is één nieuw bericht (een nieuwe
 * "campagne"); de stippen die klikten kleuren geel, daaronder staat hoe vaak er
 * minstens één klikte. De uitkomsten zijn vooraf met een vaste seed getrokken, dus
 * het beeld hangt alleen van het kliknummer af: terugstappen en springen werkt.
 *
 * Zet `clicks: 8` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

// Per campagne: de plekken (index) die klikten. Python random, seed 136, kans 0,05.
const GROOT: number[][] = [
  [7, 22, 39, 47, 82], [2, 40, 54, 55, 94], [9, 45, 58], [10, 26, 54, 55, 92],
  [17, 23, 50, 74, 76], [13, 49, 73, 87], [43, 50, 89], [1, 2, 17, 18, 55, 88],
]
const KLEIN: number[][] = [[], [3, 9], [7], [], [], [3], [], []]

const { $clicks } = useSlideContext()
const k = computed(() => Math.min(8, Math.max(0, $clicks.value ?? 0)))
const nu = computed(() => (k.value > 0 ? k.value - 1 : -1))
const klikGroot = computed(() => new Set(nu.value >= 0 ? GROOT[nu.value] : []))
const klikKlein = computed(() => new Set(nu.value >= 0 ? KLEIN[nu.value] : []))
const telGroot = computed(() => GROOT.slice(0, k.value).filter((g) => g.length > 0).length)
const telKlein = computed(() => KLEIN.slice(0, k.value).filter((g) => g.length > 0).length)
</script>

<template>
  <div class="cp">
    <div class="cp-deel">
      <p class="cp-naam">Kleine bakkerij: 10 mensen</p>
      <div class="cp-rij">
        <span v-for="i in 10" :key="i" class="cp-stip" :class="{ 'is-klik': klikKlein.has(i - 1) }" />
      </div>
      <p class="cp-tel">
        <b>{{ k === 0 ? '' : `${klikKlein.size} klikten` }}</b>
      </p>
      <p class="cp-uit">Minstens één klikte: <b>{{ telKlein }}</b> van {{ k }}</p>
    </div>
    <div class="cp-deel">
      <p class="cp-naam">Grote keten: 100 mensen</p>
      <div class="cp-raster">
        <span v-for="i in 100" :key="i" class="cp-stip cp-klein" :class="{ 'is-klik': klikGroot.has(i - 1) }" />
      </div>
      <p class="cp-tel">
        <b>{{ k === 0 ? '' : `${klikGroot.size} klikten` }}</b>
      </p>
      <p class="cp-uit">Minstens één klikte: <b>{{ telGroot }}</b> van {{ k }}</p>
    </div>
  </div>
</template>

<style>
.cp { display: flex; gap: 72px; margin-top: 10px; }
.slidev-layout p.cp-naam { font-size: var(--t-heading); font-weight: 700; margin: 0 0 10px; }
.cp-rij { display: flex; gap: 5px; flex-wrap: wrap; width: 340px; }
.cp-raster { display: grid; grid-template-columns: repeat(10, 22px); gap: 5px; }
.cp-stip {
  width: 22px; height: 22px; border-radius: 50%;
  background: var(--c-sage);
  transition: background 0.25s;
}
.cp-stip.is-klik { background: var(--c-sunflower); box-shadow: 0 0 0 3px var(--c-forest); }
.slidev-layout p.cp-tel { font-size: var(--t-body); margin: 6px 0 0; height: 30px; }
.slidev-layout p.cp-uit { font-size: var(--t-body); margin: 4px 0 0; }
.cp-uit b { color: var(--c-forest); font-size: 1.2em; }
@media (prefers-reduced-motion: reduce) { .cp-stip { transition: none; } }
@container dia (max-width: 700px) {
  .cp { flex-direction: column; gap: 24px; }
  .cp-rij { width: 100%; }
}
</style>
