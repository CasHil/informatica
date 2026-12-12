<script setup lang="ts">
/**
 * De instructiekaart van K3.1 met één nieuwe instructie erbij: SPRING0 (opcode 10).
 * De tien bekende instructies staan er vanaf het begin. Klik 1 voegt SPRING0 toe, klik 2 laat zien
 * hoe je 1008 leest. Zet `clicks: 2` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)
const rijen = [
  { code: '0', naam: 'STOP', wat: 'de machine houdt op' },
  { code: '1 nn', naam: 'LAAD n', wat: 'A wordt de inhoud van cel n' },
  { code: '2 nn', naam: 'TEL n', wat: 'A wordt A plus de inhoud van cel n' },
  { code: '3 nn', naam: 'AFTREK n', wat: 'A wordt A min de inhoud van cel n' },
  { code: '4 nn', naam: 'BEWAAR n', wat: 'cel n krijgt de inhoud van A' },
  { code: '5 nn', naam: 'SPRING n', wat: 'de teller wordt n' },
  { code: '6 ww', naam: 'LAAD #w', wat: 'A wordt het getal w' },
  { code: '7 ww', naam: 'TEL #w', wat: 'A wordt A plus het getal w' },
  { code: '8 ww', naam: 'AFTREK #w', wat: 'A wordt A min het getal w' },
  { code: '9 nn', naam: 'TOON n', wat: 'de inhoud van cel n komt op het scherm' },
]
</script>

<template>
  <div class="kt">
    <div class="kt-kop"><span>getal</span><span>instructie</span><span>wat gebeurt er</span></div>
    <div v-for="r in rijen" :key="r.naam" class="kt-rij">
      <code class="kt-code">{{ r.code }}</code><code class="kt-naam">{{ r.naam }}</code><span>{{ r.wat }}</span>
    </div>
    <div class="kt-rij kt-nieuw" :class="{ 'is-zichtbaar': klik >= 1, 'is-nieuw': klik >= 1 }">
      <code class="kt-code">10 nn</code><code class="kt-naam">SPRING0 n</code><span>als A nul is: de teller wordt n</span>
    </div>
    <p class="kt-voorbeeld" :style="{ opacity: klik >= 2 ? 1 : 0 }">
      <code>1008</code> is opcode 10 en operand 08: <code>SPRING0 8</code>
    </p>
  </div>
</template>

<style>
.kt { width: 860px; margin-top: 4px; }
.kt-kop, .kt-rij { display: grid; grid-template-columns: 120px 210px 1fr; align-items: center; gap: 12px; }
.kt-kop { font-size: 18px; font-weight: 700; color: var(--c-moss); padding-bottom: 2px; border-bottom: 2px solid var(--c-sage); }
.kt-rij { height: 28px; font-size: 20px; border-radius: var(--r-sm); transition: opacity 0.4s ease, background-color 0.4s ease; }
.kt-rij.kt-nieuw { opacity: 0; }
.kt-rij.kt-nieuw.is-zichtbaar { opacity: 1; }
.kt-rij.is-nieuw { background: var(--c-sunflower); font-weight: 700; }
.slidev-layout .kt-rij code { font-size: 20px; font-weight: 700; background: transparent; padding: 0 8px; }
.slidev-layout .kt-rij .kt-code { color: var(--c-moss); }
.slidev-layout p.kt-voorbeeld { font-size: 22px; margin-top: 4px; transition: opacity 0.4s ease; }
.slidev-layout p.kt-voorbeeld code { font-size: 22px; font-weight: 700; }
@container dia (max-width: 700px) {
  .kt { width: 100%; }
  .kt-kop { display: none; }
  .kt-rij { grid-template-columns: 90px 1fr; height: auto; padding: 2px 0; gap: 0 8px; }
  .kt-rij > span { grid-column: 1 / -1; padding: 0 8px; }
}
</style>
