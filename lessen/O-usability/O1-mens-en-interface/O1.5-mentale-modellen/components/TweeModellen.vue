<script setup lang="ts">
/**
 * Twee modellen in iemands hoofd die allebei verklaren wat die persoon al zag,
 * maar die iets anders voorspellen. Per klik komt een waarneming bij.
 * Zet `clicks: 2` op de slide: klik 0 toont de eerste waarneming.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const rijen = [
  { tekst: 'Je zet de thermostaat hoger: de ketel gaat aan', a: true, b: true },
  { tekst: 'De kamer wordt warmer', a: true, b: true },
  { tekst: 'Je meet hoe snel het gaat bij 30 en bij 20', a: false, b: true, let: true },
]
const { $clicks } = useSlideContext()
const n = computed(() => Math.min(rijen.length, Math.max(0, $clicks.value ?? 0) + 1))
</script>

<template>
  <div class="tm">
    <div class="tm-kop">
      <span />
      <b>Kraanmodel<br /><small>hoger is meer warmte</small></b>
      <b>Aan-uit-model<br /><small>de ketel loopt tot de kamer de instelling haalt</small></b>
    </div>
    <div v-for="(r, i) in rijen" :key="i" class="tm-rij" :class="{ 'is-uit': i >= n, 'is-let': r.let }">
      <span class="tm-tekst">{{ r.tekst }}</span>
      <span class="tm-teken" :class="r.a ? 'is-ja' : 'is-nee'">{{ r.a ? 'klopt' : 'klopt niet' }}</span>
      <span class="tm-teken" :class="r.b ? 'is-ja' : 'is-nee'">{{ r.b ? 'klopt' : 'klopt niet' }}</span>
    </div>
  </div>
</template>

<style>
.tm { display: flex; flex-direction: column; gap: 14px; margin-top: 6px; }
.tm-kop, .tm-rij { display: grid; grid-template-columns: 440px 1fr 1fr; gap: 16px; align-items: center; }
.tm-kop b { font-size: 24px; line-height: 1.15; }
.tm-kop small { font-size: 17px; font-weight: 400; color: var(--c-moss); }
.tm-rij { padding: 10px 0; border-top: 2px solid var(--c-sage); transition: opacity 0.3s; }
.tm-rij.is-uit { opacity: 0; }
.tm-tekst { font-size: 24px; }
.tm-teken { font-size: 26px; font-weight: 700; border-radius: var(--r-sm); padding: 6px 12px; text-align: center; }
.tm-teken.is-ja { background: var(--c-sage); color: var(--c-forest); }
.tm-teken.is-nee { background: var(--c-sunflower); color: var(--c-ink); }
.tm-rij.is-let .tm-tekst { font-weight: 700; }
@media (prefers-reduced-motion: reduce) { .tm-rij { transition: none; } }
@container dia (max-width: 700px) {
  .tm-kop, .tm-rij { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 8px 12px; }
  .tm-kop > span { display: none; }
  .tm-tekst { grid-column: 1 / -1; font-size: 22px; }
  .tm-teken { font-size: 22px; }
  .tm-kop b { font-size: 22px; }
}
</style>
