<script setup lang="ts">
/**
 * Eén handeling in vier versies naast elkaar. Klik 1 tot en met 4 laat een versie zien;
 * klik 5 toont of er zonder toestemming is binnengedrongen, klik 6 of er schade is,
 * klik 7 het gevolg. Het beeld hangt alleen af van het kliknummer. Zet `clicks: 7` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const versies = [
  { tekst: 'Sam kijkt naar het open scherm. Hij raakt niets aan.', binnen: 'Nee', schade: 'Nee', gevolg: 'Geen binnendringen' },
  { tekst: 'Sam raadt Daans wachtwoord en leest zijn chats.', binnen: 'Ja', schade: 'Nee', gevolg: 'Strafbaar' },
  { tekst: 'Sam raadt het wachtwoord, ziet een gat in de beveiliging en vertelt het Daan.', binnen: 'Ja', schade: 'Nee', gevolg: 'Nog steeds binnendringen' },
  { tekst: 'Sam raadt het wachtwoord en wist Daans huiswerk.', binnen: 'Ja', schade: 'Ja', gevolg: 'Strafbaar, en schade betalen' },
]
const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)
</script>

<template>
  <div class="vv">
    <div v-for="(v, i) in versies" :key="i" class="vv-kaart" :class="{ 'is-zichtbaar': klik >= i + 1, 'is-nieuw': klik === i + 1 }">
      <div class="vv-nr">Versie {{ i + 1 }}</div>
      <div class="vv-tekst">{{ v.tekst }}</div>
      <div class="vv-rij" :class="{ 'is-zichtbaar': klik >= 5 }">
        <span class="vv-label">Binnengedrongen zonder toestemming?</span>
        <span class="vv-waarde" :class="v.binnen === 'Ja' ? 'is-ja' : 'is-nee'">{{ v.binnen }}</span>
      </div>
      <div class="vv-rij" :class="{ 'is-zichtbaar': klik >= 6 }">
        <span class="vv-label">Schade?</span>
        <span class="vv-waarde" :class="v.schade === 'Ja' ? 'is-ja' : 'is-nee'">{{ v.schade }}</span>
      </div>
      <div class="vv-gevolg" :class="{ 'is-zichtbaar': klik >= 7 }">{{ v.gevolg }}</div>
    </div>
  </div>
</template>

<style>
.vv { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 10px; align-items: stretch; }
.vv-kaart {
  display: flex; flex-direction: column; gap: 10px; padding: 12px; border-radius: var(--r-sm);
  background: var(--c-sage); color: var(--c-ink); opacity: 0; transform: translateY(8px);
  transition: opacity 0.35s ease, transform 0.35s ease; min-height: 330px;
}
.vv-kaart.is-zichtbaar { opacity: 1; transform: none; }
.vv-kaart.is-nieuw { box-shadow: inset 0 0 0 3px var(--c-sunflower); }
.vv-nr { font-size: 15px; font-weight: 700; color: var(--c-forest); text-transform: uppercase; letter-spacing: 0.04em; }
.vv-tekst { font-size: 20px; font-weight: 700; line-height: 1.2; }
.vv-rij, .vv-gevolg { opacity: 0; transition: opacity 0.35s ease; }
.vv-rij.is-zichtbaar, .vv-gevolg.is-zichtbaar { opacity: 1; }
.vv-rij { display: flex; flex-direction: column; gap: 3px; font-size: 15px; line-height: 1.2; }
.vv-waarde { align-self: flex-start; font-size: 17px; font-weight: 800; padding: 1px 12px; border-radius: 99px; }
.vv-waarde.is-ja { background: var(--c-sunflower); color: var(--c-ink); }
.vv-waarde.is-nee { background: var(--c-forest); color: var(--c-cream); }
.vv-gevolg { margin-top: auto; font-size: 19px; font-weight: 800; line-height: 1.15; background: var(--c-forest); color: var(--c-cream); border-radius: var(--r-sm); padding: 8px 10px; }
@media (prefers-reduced-motion: reduce) { .vv-kaart, .vv-rij, .vv-gevolg { transition: none; } }
@container dia (max-width: 700px) {
.vv { grid-template-columns: repeat(2, 1fr); }
.vv-kaart { min-height: 0; }
.vv-nr { font-size: 16px; }
.vv-rij { font-size: 16px; }
}
</style>
