<script setup lang="ts">
/**
 * Een dag van 00:00 tot 24:00. Back-up elke nacht om 02:00, storing om 16:00, het herstel duurt 4 uur.
 * Klik 1: de storing. Klik 2: het dataverlies (14 uur). Klik 3: de hersteltijd (4 uur).
 * Klik 4: met een back-up elk uur is het dataverlies hoogstens 1 uur.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(4, $clicks.value ?? 0))
const x = (uur: number) => `${(uur / 24) * 100}%`
const b = (van: number, tot: number) => ({ left: x(van), width: `${((tot - van) / 24) * 100}%` })
const uren = [0, 4, 8, 12, 16, 20, 24]
</script>

<template>
  <div class="tl">
    <div class="tl-as">
      <span v-for="u in uren" :key="u" class="tl-tik" :style="{ left: x(u) }">{{ String(u).padStart(2, '0') }}:00</span>
      <span class="tl-punt is-backup" :style="{ left: x(2) }" />
      <span class="tl-label is-backup" :style="{ left: x(2) }">back-up 02:00</span>
      <span class="tl-punt is-storing" :class="{ 'is-uit': klik < 1 }" :style="{ left: x(16) }" />
      <span class="tl-label is-storing" :class="{ 'is-uit': klik < 1 }" :style="{ left: x(16) }">storing 16:00</span>
    </div>
    <div class="tl-balk is-verlies" :class="{ 'is-uit': klik < 2 }" :style="b(2, 16)">dataverlies: 14 uur werk weg</div>
    <div class="tl-balk is-herstel" :class="{ 'is-uit': klik < 3 }" :style="b(16, 20)">4 uur stil</div>
    <div class="tl-balk is-uur" :class="{ 'is-uit': klik < 4 }" :style="b(15, 16)" />
    <span class="tl-uurtekst" :class="{ 'is-uit': klik < 4 }" :style="{ left: x(16.4) }">1 uur dataverlies</span>
    <p class="tl-noot" :class="{ 'is-uit': klik < 4 }">Met een back-up elk uur verlies je hoogstens 1 uur werk. Dat kost meer opslag en rekentijd.</p>
  </div>
</template>

<style>
.tl { position: relative; width: 840px; height: 270px; margin-top: 10px; }
.tl-as { position: absolute; top: 60px; left: 0; width: 100%; height: 4px; background: var(--c-sage); }
.tl-tik { position: absolute; top: 12px; transform: translateX(-50%); font-size: 15px; color: var(--c-moss); }
.tl-tik:first-of-type { transform: none; }
.tl-punt { position: absolute; top: -8px; width: 20px; height: 20px; margin-left: -10px; border-radius: 50%; transition: opacity 0.4s ease; }
.tl-punt.is-backup { background: var(--c-forest); }
.tl-punt.is-storing { background: var(--c-sunflower); box-shadow: 0 0 0 3px var(--c-ink); }
.tl-label { position: absolute; top: -48px; transform: translateX(-50%); font-size: 20px; font-weight: 700; white-space: nowrap; transition: opacity 0.4s ease; }
.tl-label.is-storing { top: -48px; }
.tl-punt.is-uit, .tl-label.is-uit, .tl-balk.is-uit, .tl-noot.is-uit { opacity: 0; }
.tl-balk { position: absolute; padding: 6px 10px; font-size: 20px; font-weight: 700; border-radius: var(--r-sm); white-space: nowrap; overflow: hidden; transition: opacity 0.4s ease; }
.tl-balk.is-verlies { top: 100px; background: var(--c-sunflower); }
.tl-balk.is-herstel { top: 100px; background: var(--c-sage); }
.tl-balk.is-uur { top: 160px; height: 20px; background: var(--c-forest); }
.tl-uurtekst { position: absolute; top: 156px; font-size: 20px; font-weight: 700; white-space: nowrap; transition: opacity 0.4s ease; }
.tl-uurtekst.is-uit { opacity: 0; }
.tl-noot { position: absolute; top: 190px; font-size: 22px; transition: opacity 0.4s ease; }
@container dia (max-width: 700px) {
  .tl { width: 100%; height: 340px; }
  .tl-tik { font-size: 16px; }
  .tl-tik:nth-of-type(7) { transform: translateX(-100%); }
  .tl-label { font-size: 16px; }
  .tl-balk { font-size: 16px; padding: 4px 6px; white-space: normal; line-height: 1.15; overflow: visible; }
  .tl-uurtekst { font-size: 16px; }
  .tl-noot { font-size: 18px; top: 200px; }
}
</style>
