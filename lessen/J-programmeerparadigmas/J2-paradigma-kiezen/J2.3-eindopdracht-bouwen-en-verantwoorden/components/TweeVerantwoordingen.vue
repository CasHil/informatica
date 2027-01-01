<script setup lang="ts">
/**
 * Twee verantwoordingen van hetzelfde programma naast elkaar. Klik 0: alleen de twee teksten,
 * de klas kiest. Elke klik toont één rij: heeft de verantwoording dit wel of niet?
 * Zo vindt de klas zelf waar een goede verantwoording aan voldoet.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 5` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const teksten = [
  { naam: 'Sam', tekst: 'Ik koos functioneel, want dat is nieuwer en sneller. Mijn programma werkt. Ik heb het getest.' },
  { naam: 'Noor', tekst: 'Metingen gaan door filteren, omrekenen en middelen, en niets wordt onthouden. Daarom functioneel. Testbaar: elke functie los getest. Begrijpelijk: de stappen staan in volgorde. Nadeel: wie map niet kent, leest het moeilijker. Een lus kon ook, maar dan staan filteren en middelen door elkaar. Zes tests, alle geslaagd.' },
]
const rijen = [
  { vraag: 'Noemt het probleem', sam: false, noor: true },
  { vraag: 'Twee criteria met reden', sam: false, noor: true },
  { vraag: 'Noemt een nadeel', sam: false, noor: true },
  { vraag: 'Noemt een alternatief', sam: false, noor: true },
  { vraag: 'Laat bewijs zien', sam: false, noor: true },
]

const { $clicks } = useSlideContext()
const k = computed(() => Math.min(rijen.length, Math.max(0, $clicks.value ?? 0)))
</script>

<template>
  <div class="tv">
    <div class="tv-kaarten">
      <div v-for="t in teksten" :key="t.naam" class="tv-kaart">
        <h3>{{ t.naam }}</h3>
        <p>{{ t.tekst }}</p>
      </div>
    </div>
    <div class="tv-rijen">
      <div class="tv-kop"><span /><span>Sam</span><span>Noor</span></div>
      <div v-for="(r, i) in rijen" :key="r.vraag" class="tv-rij" :class="{ 'is-aan': i < k, 'is-nu': i === k - 1 }">
        <span class="tv-vraag">{{ r.vraag }}</span>
        <span class="tv-merk" :class="r.sam ? 'is-goed' : 'is-fout'">{{ r.sam ? '✓' : '✗' }}</span>
        <span class="tv-merk" :class="r.noor ? 'is-goed' : 'is-fout'">{{ r.noor ? '✓' : '✗' }}</span>
      </div>
    </div>
  </div>
</template>

<style>
.tv { display: grid; grid-template-columns: 1.55fr 1fr; gap: 24px; align-items: start; margin-top: 4px; }
.tv-kaarten { display: grid; grid-template-columns: 1fr 1.6fr; gap: 12px; }
.tv-kaart { border-radius: var(--r-sm); padding: 8px 12px 12px; box-shadow: inset 0 0 0 2px var(--c-sage); }
.tv-kaart h3 { font-size: 22px; margin: 0 0 4px; color: var(--c-forest); }
.slidev-layout .tv-kaart p { font-size: 17px; line-height: 1.3; margin: 0; }
.tv-rijen { display: flex; flex-direction: column; gap: 6px; }
.tv-rij {
  display: grid; grid-template-columns: 1fr 46px 46px; align-items: center; gap: 8px;
  padding: 6px 10px; border-radius: var(--r-sm); background: var(--c-sage);
  background: var(--c-cream); outline: 2px dashed var(--c-muted); outline-offset: -2px; transition: background-color 0.3s ease;
}
.tv-rij.is-aan { background: var(--c-sage); outline: none; }
.tv-rij.is-nu { background: var(--c-sunflower); }
.tv-vraag { font-size: 18px; line-height: 1.15; font-weight: 700; }
.tv-merk { font-size: 24px; font-weight: 900; text-align: center; opacity: 0; }
.tv-rij.is-aan .tv-merk { opacity: 1; }
.tv-kop { display: grid; grid-template-columns: 1fr 46px 46px; gap: 8px; padding: 0 10px; font-size: 16px; font-weight: 700; color: var(--c-moss); text-align: center; }
.tv-merk.is-goed { color: var(--c-forest); }
.tv-merk.is-fout { color: var(--c-ink); }
@container dia (max-width: 700px) {
  .tv { grid-template-columns: minmax(0, 1fr); gap: 14px; }
  .tv-kaarten { grid-template-columns: minmax(0, 1fr); }
}
@media (prefers-reduced-motion: reduce) { .tv-rij { transition: none; } }
</style>
