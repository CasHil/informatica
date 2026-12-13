<script setup lang="ts">
/**
 * Eenrichtingsverkeer: twee priemgetallen vermenigvuldigen is weinig werk, het product weer
 * ontbinden is veel werk. Eén klik per rij (priemgetallen van 2, 4, 6 en 8 cijfers), de laatste
 * klik laat zien wat bij 300 cijfers gebeurt. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 4` op de slide. De balken staan op een schaal waarbij elke lijn 10 keer zoveel is.
 * De aantallen zijn nagerekend met Python (zie het lesplan): pogingen = kleinste priemgetal min 1.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const rijen = [
  { k: 2, n: '2491', mult: 4, pogingen: 46 },
  { k: 4, n: '1 022 117', mult: 16, pogingen: 1008 },
  { k: 6, n: '10 002 200 057', mult: 36, pogingen: 100002 },
  { k: 8, n: 'n heeft 15 cijfers', mult: 64, pogingen: 10000018 },
]
const MAX = 7
const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(4, $clicks.value ?? 0))
const breedte = (x: number) => `${Math.max(2, (Math.log10(x) / MAX) * 100)}%`
const tekst = (x: number) => x.toLocaleString('nl-NL')
</script>

<template>
  <div class="er">
    <div class="er-sleutel">
      <span><i class="er-blok is-mult" />vermenigvuldigen: cijferstappen</span>
      <span><i class="er-blok is-ont" />ontbinden: pogingen</span>
    </div>
    <div
      v-for="(r, i) in rijen" :key="i" class="er-rij"
      :class="{ 'is-uit': klik < i, 'is-nu': klik === i }"
    >
      <div class="er-naam"><b>{{ r.k }} cijfers per priemgetal</b><span>{{ r.n }}</span></div>
      <div class="er-banen">
        <div class="er-baan">
          <span class="er-balk is-mult" :style="{ width: breedte(r.mult) }" />
          <span class="er-getal">{{ tekst(r.mult) }}</span>
        </div>
        <div class="er-baan">
          <span class="er-balk is-ont" :style="{ width: breedte(r.pogingen) }" />
          <span class="er-getal">{{ tekst(r.pogingen) }}</span>
        </div>
      </div>
    </div>
    <p class="er-noot" :class="{ 'is-uit': klik < 4 }">
      Bij priemgetallen van 300 cijfers: 10<sup>300</sup> pogingen. Het heelal is 4 × 10<sup>17</sup> seconden oud.
    </p>
  </div>
</template>

<style>
.er { width: 860px; margin-top: 4px; }
.er-sleutel { display: flex; gap: 32px; font-size: 18px; color: var(--c-moss); margin-bottom: 10px; }
.er-blok { display: inline-block; width: 18px; height: 12px; margin-right: 8px; border-radius: 3px; }
.er-blok.is-mult, .er-balk.is-mult { background: var(--c-sage); }
.er-blok.is-ont, .er-balk.is-ont { background: var(--c-forest); }
.er-rij { display: grid; grid-template-columns: 290px 1fr; gap: 16px; align-items: center; margin-bottom: 8px; transition: opacity 0.4s ease; }
.er-rij.is-uit { opacity: 0; }
.er-naam { display: flex; flex-direction: column; line-height: 1.15; }
.er-naam b { font-size: 22px; color: var(--c-forest); }
.er-naam span { font-size: 18px; font-family: var(--f-mono); color: var(--c-moss); }
.er-banen { display: flex; flex-direction: column; gap: 4px; position: relative;
  background: repeating-linear-gradient(to right, transparent 0, transparent calc(100% / 7 - 1px), rgba(74, 72, 128, 0.25) calc(100% / 7 - 1px), rgba(74, 72, 128, 0.25) calc(100% / 7)); }
.er-baan { display: flex; align-items: center; height: 22px; }
.er-balk { display: block; height: 100%; border-radius: 3px; transition: width 0.4s ease; }
.er-getal { font-size: 18px; font-weight: 700; margin-left: 8px; color: var(--c-ink); white-space: nowrap; }
.er-rij.is-nu .er-baan:last-child .er-getal { background: var(--c-sunflower); padding: 0 6px; border-radius: var(--r-sm); }
.slidev-layout p.er-noot { font-size: 20px; margin-top: 12px; color: var(--c-forest); font-weight: 700; transition: opacity 0.4s ease; }
.er-noot.is-uit { opacity: 0; }
@container dia (max-width: 700px) {
  .er { width: 100%; }
  .er-sleutel { flex-wrap: wrap; gap: 4px 20px; }
  .er-rij { grid-template-columns: 1fr; gap: 2px; margin-bottom: 14px; }
  .er-naam { flex-direction: row; flex-wrap: wrap; gap: 4px 12px; align-items: baseline; }
}
</style>
