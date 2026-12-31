<script setup lang="ts">
/**
 * Fitrun test twee versies met 200 gebruikers per versie. Klik 0 toont alleen de twee versies;
 * elke klik voegt één maat toe (balken voor A en B). Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 3` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const maten = [
  { naam: 'Abonnee na dag 8', eenheid: 'van 200', a: 124, b: 82, max: 200 },
  { naam: 'Cijfer na 30 dagen (10 gebruikers per versie)', eenheid: 'van 5', a: 2.9, b: 3.8, max: 5 },
  { naam: 'Abonnee na dag 60', eenheid: 'van 200', a: 54, b: 62, max: 200 },
]

const { $clicks } = useSlideContext()
const c = computed(() => Math.min(3, Math.max(0, $clicks.value ?? 0)))
</script>

<template>
  <div class="mt">
    <div class="mt-kop">
      <span />
      <div><b>A</b><span>Stil abonnement na de proefweek</span></div>
      <div><b>B</b><span>Melding op dag 6, opzeggen één tik</span></div>
    </div>
    <template v-for="(m, i) in maten" :key="i">
      <div v-if="c >= i + 1" class="mt-rij" :class="{ 'is-nu': c === i + 1 }">
        <div class="mt-naam">{{ m.naam }}</div>
        <div v-for="v in ['a', 'b']" :key="v" class="mt-balk">
          <span class="mt-vlak">
            <i :class="v === 'a' ? 'is-a' : 'is-b'" :style="{ width: `${((m as any)[v] / m.max) * 100}%` }" />
          </span>
          <b>{{ String((m as any)[v]).replace('.', ',') }}</b>
        </div>
      </div>
    </template>
  </div>
</template>

<style>
.mt { display: flex; flex-direction: column; gap: 14px; margin-top: 8px; }
.mt-kop, .mt-rij { display: grid; grid-template-columns: 250px 1fr 1fr; gap: 24px; align-items: center; }
.mt-kop div { display: flex; flex-direction: column; }
.mt-kop b { font-size: 36px; color: var(--c-forest); line-height: 1; }
.mt-kop span { font-size: 18px; color: var(--c-moss); line-height: 1.2; }
.mt-rij { background: var(--c-track); border-radius: var(--r-sm); padding: 14px 16px; animation: mt-in 0.35s ease both; }
.mt-rij.is-nu { box-shadow: inset 0 0 0 3px var(--c-sunflower); }
.mt-naam { font-size: 20px; font-weight: 700; color: var(--c-forest); line-height: 1.2; }
.mt-balk { display: flex; align-items: center; gap: 12px; }
.mt-vlak { flex: 1; height: 30px; background: var(--c-cream); border-radius: 4px; overflow: hidden; display: block; }
.mt-vlak i { display: block; height: 100%; }
.mt-vlak i.is-a { background: var(--c-forest); }
.mt-vlak i.is-b { background: var(--c-sunflower); }
.mt-balk b { font-size: 30px; min-width: 64px; text-align: right; font-variant-numeric: tabular-nums; color: var(--c-forest); }
@keyframes mt-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .mt-rij { animation: none; } }
@container dia (max-width: 700px) {
.mt-kop, .mt-rij { grid-template-columns: 1fr 1fr; gap: 8px 16px; }
.mt-kop > span { display: none; }
.mt-naam { grid-column: 1 / -1; }
.mt-balk b { font-size: 26px; min-width: 48px; }
}
</style>
