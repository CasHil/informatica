<script setup lang="ts">
/**
 * Vier maatregelen en de laag waar ze werken. Stap 0: vier kaartjes door elkaar, de klas voorspelt de laag.
 * Stap 1: de kaartjes staan op hun laag. Stap 2: bij elk kaartje staat tegen welke bedreiging het helpt.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 2` op de slide.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(2, $clicks.value ?? 0))

/** laag: 0 toepassingslaag, 1 logische laag, 2 fysieke laag; n: plek binnen die laag. */
const kaarten = [
  { naam: 'Tweede stap bij het inloggen', tegen: 'een geraden of gelekt wachtwoord', laag: 0, n: 0 },
  { naam: 'Updates', tegen: 'misbruik van een fout in een programma', laag: 0, n: 1 },
  { naam: 'Firewall', tegen: 'ongewenste pakketjes en nepverkeer', laag: 1, n: 0 },
  { naam: 'Back-up', tegen: 'verlies, een schijfcrash of een virus', laag: 2, n: 0 },
]
const lagen = ['toepassingslaag', 'logische laag', 'fysieke laag']
const RIJ = 104
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => breedte.value <= 700)
const RIJ_S = 140

function stijl(k: (typeof kaarten)[number], i: number) {
  if (smal.value) {
    const b = (breedte.value - 40) / 2 - 4
    if (stap.value === 0) return { left: `${(i % 2) * (b + 8)}px`, top: `${Math.floor(i / 2) * 76 + 4}px`, height: '66px', width: `${b}px` }
    return { left: `${k.n * (b + 8)}px`, top: `${k.laag * RIJ_S + 30}px`, height: '106px', width: `${b}px` }
  }
  if (stap.value === 0) {
    return { left: `${(i % 2) * 350}px`, top: `${Math.floor(i / 2) * 76 + 8}px`, height: '62px' }
  }
  return { left: `${190 + k.n * 345}px`, top: `${k.laag * RIJ + 6}px`, height: '88px' }
}
</script>

<template>
  <div class="mt" :style="{ height: `${smal ? (stap === 0 ? 160 : 3 * RIJ_S) : 3 * RIJ}px` }">
    <div v-for="(l, i) in lagen" :key="l" class="mt-laag" :style="{ top: `${smal ? i * RIJ_S : i * RIJ + 6}px`, opacity: stap >= 1 ? 1 : 0 }">{{ l }}</div>
    <div v-for="(k, i) in kaarten" :key="k.naam" class="mt-kaart" :style="stijl(k, i)">
      <b>{{ k.naam }}</b>
      <span class="mt-tegen" :class="{ 'is-aan': stap >= 2 }">tegen {{ k.tegen }}</span>
    </div>
  </div>
</template>

<style>
.mt { position: relative; width: 880px; margin-top: 8px; }
.mt-laag {
  position: absolute; left: 0; width: 180px; height: 88px; display: flex; align-items: center;
  font-size: 20px; font-weight: 700; color: var(--c-forest); transition: opacity 0.4s ease;
}
.mt-kaart {
  position: absolute; box-sizing: border-box; width: 335px; padding: 6px 12px; display: flex; flex-direction: column;
  justify-content: center; background: var(--c-sage); border-radius: var(--r-sm); line-height: 1.2;
  transition: left 0.7s cubic-bezier(0.65, 0, 0.35, 1), top 0.7s cubic-bezier(0.65, 0, 0.35, 1), height 0.5s ease;
}
.mt-kaart b { font-size: 21px; color: var(--c-ink); }
.mt-tegen { font-size: 17px; color: var(--c-forest); max-height: 0; opacity: 0; overflow: hidden; transition: opacity 0.4s ease, max-height 0.4s ease; }
.mt-tegen.is-aan { opacity: 1; max-height: 50px; margin-top: 3px; }
@container dia (max-width: 700px) {
  .mt { width: 100%; }
  .mt-laag { height: 26px; width: 100%; font-size: 18px; }
  .mt-kaart b { font-size: 19px; }
  .mt-tegen { font-size: 16px; }
  .mt-tegen.is-aan { max-height: 70px; }
}
</style>
