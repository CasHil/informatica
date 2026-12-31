<script setup lang="ts">
/**
 * Vijf situaties; de klas zegt eerst wat ze zouden willen eisen. Elke klik toont bij de volgende
 * situatie het recht met de naam en het artikel van de AVG. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 5` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const c = computed(() => $clicks.value ?? 0)

const rijen = [
  { s: 'Een webshop heeft een account van je. Wat staat erin?', r: 'Inzage', a: 'art. 15' },
  { s: 'In het systeem staat een verkeerd mailadres bij jou.', r: 'Rectificatie', a: 'art. 16' },
  { s: 'Je hebt je account opgezegd. Je gegevens blijven staan.', r: 'Vergetelheid', a: 'art. 17' },
  { s: 'Je wilt je afspeellijsten meenemen naar een andere dienst.', r: 'Dataportabiliteit', a: 'art. 20' },
  { s: 'Een bedrijf blijft reclame sturen die je niet wilt.', r: 'Bezwaar', a: 'art. 21' },
]
</script>

<template>
  <div class="rs">
    <div v-for="(x, i) in rijen" :key="i" class="rs-rij" :class="{ 'is-open': c > i, 'is-nu': c === i }">
      <span class="rs-nr">{{ i + 1 }}</span>
      <span class="rs-s">{{ x.s }}</span>
      <span class="rs-r">
        <template v-if="c > i"><b>{{ x.r }}</b><i>{{ x.a }}</i></template>
        <template v-else>?</template>
      </span>
    </div>
  </div>
</template>

<style>
.rs { display: flex; flex-direction: column; gap: 4px; margin-top: -8px; }
.rs-rij { display: grid; grid-template-columns: 40px 1fr 290px; gap: 14px; align-items: center; background: var(--c-track); border-radius: var(--r-sm); padding: 5px 14px; }
.rs-rij.is-nu { box-shadow: inset 0 0 0 3px var(--c-sunflower); }
.rs-nr { font-weight: 900; font-size: 26px; color: var(--c-forest); }
.rs-s { font-size: 20px; line-height: 1.2; }
.rs-r { font-size: 24px; text-align: center; color: var(--c-moss); border-radius: 4px; padding: 2px 8px; min-height: 26px; border: 2px dashed var(--c-sage); }
.rs-rij.is-open .rs-r { background: var(--c-forest); color: var(--c-cream); border: 2px solid var(--c-forest); animation: rs-in 0.3s ease both; }
.rs-r b { display: block; font-weight: 900; font-size: 22px; line-height: 1.1; }
.rs-r i { font-style: normal; font-size: 14px; line-height: 1; color: var(--c-sage); }
@keyframes rs-in { from { opacity: 0; transform: scale(0.96); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .rs-rij.is-open .rs-r { animation: none; } }
@container dia (max-width: 700px) {
  .rs { margin-top: 0; gap: 8px; }
  .rs-rij { grid-template-columns: 36px 1fr; gap: 8px 10px; }
  .rs-r { grid-column: 1 / 3; }
  .rs-r i { font-size: 16px; }
}
</style>
