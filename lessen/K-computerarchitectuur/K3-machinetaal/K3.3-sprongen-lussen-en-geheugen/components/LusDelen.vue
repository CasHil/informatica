<script setup lang="ts">
/**
 * De vier delen van een lus, naast elkaar in machinetaal (met de getallen) en in Python (K3.3).
 * Klik 1 toont het deel test, klik 2 aftellen, klik 3 werk, klik 4 terug. Eerder getoonde delen blijven gekleurd.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const k = computed(() => $clicks.value ?? 0)

const machine: [number, number, string, number][] = [
  [0, 113, 'LAAD 13', 1], [1, 1008, 'SPRING0 8', 1],
  [2, 314, 'AFTREK 14', 2], [3, 413, 'BEWAAR 13', 2],
  [4, 112, 'LAAD 12', 3], [5, 215, 'TEL 15', 3], [6, 412, 'BEWAAR 12', 3],
  [7, 500, 'SPRING 0', 4], [8, 0, 'STOP', 0],
]
const python: [string, number][] = [
  ['while aantal != 0:', 1],
  ['    aantal = aantal - 1', 2],
  ['    uitkomst = uitkomst + getal', 3],
  ['    # terug naar while: onzichtbaar', 4],
]
const namen = ['', 'test', 'aftellen', 'werk', 'terug']
const klasse = (d: number) => (d === 0 || d > k.value ? '' : `is-d${d}`) + (d === k.value ? ' is-nu' : '')
</script>

<template>
  <div class="ld">
    <div class="ld-kol">
      <div v-for="r in machine" :key="r[0]" class="ld-rij" :class="klasse(r[3])">
        <span class="ld-adres">{{ r[0] }}</span><span class="ld-getal">{{ r[1] }}</span><code>{{ r[2] }}</code>
      </div>
    </div>
    <div class="ld-kol ld-py">
      <div v-for="r in python" :key="r[0]" class="ld-rij" :class="klasse(r[1])">
        <code>{{ r[0] }}</code>
      </div>
      <p class="ld-naam">{{ k > 0 ? namen[k] : '' }}</p>
    </div>
  </div>
</template>

<style>
.ld { display: flex; gap: 40px; width: 868px; margin-top: 4px; }
.ld-kol { display: grid; gap: 4px; align-content: start; width: 380px; }
.ld-py { width: 450px; }
.ld-rij { display: flex; align-items: center; gap: 12px; height: 34px; border-radius: var(--r-sm); padding: 0 10px; box-shadow: inset 0 0 0 2px var(--c-sage); transition: background-color 0.3s ease; }
.ld-adres { width: 24px; font-weight: 700; color: var(--c-moss); font-size: 20px; }
.ld-getal { width: 66px; font-family: var(--f-mono); font-size: 21px; font-weight: 700; }
.slidev-layout .ld-rij code { background: transparent; font-size: 21px; font-weight: 700; padding: 0; white-space: pre; }
.ld-rij.is-d1 { background: var(--c-sunflower); --c-moss: var(--c-ink); --c-muted: var(--c-ink); }
.ld-rij.is-d2 { background: var(--c-sage); }
.ld-rij.is-d3 { background: var(--c-moss); color: var(--c-cream); }
.ld-rij.is-d4 { background: var(--c-forest); color: var(--c-cream); }
.ld-rij.is-d3 .ld-adres, .ld-rij.is-d4 .ld-adres { color: var(--c-sage); }
.ld-rij.is-nu { box-shadow: 0 0 0 4px var(--c-sunflower); }
.slidev-layout p.ld-naam { font-size: var(--t-heading); font-weight: 700; color: var(--c-forest); margin-top: 14px; min-height: 1.4em; }
@container dia (max-width: 700px) {
  .ld { flex-direction: column; gap: 16px; width: 100%; }
  .ld-kol, .ld-py { width: 100%; box-sizing: border-box; }
}
</style>
