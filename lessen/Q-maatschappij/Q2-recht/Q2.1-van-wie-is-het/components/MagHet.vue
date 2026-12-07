<script setup lang="ts">
/**
 * Vier situaties naast elkaar, drie vragen als kolommen. Elke klik laat één kolom zien,
 * van links naar rechts; klik 4 toont de uitkomst. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const kolommen = ['Van wie is het?', 'Toestemming van de maker?', 'Een uitzondering?', 'Mag het?']
const rijen = [
  { geval: 'Noors tekening op een andere site', cel: ['Van Noor', 'Nee, niet gevraagd', 'Geen', 'Mag niet'], goed: false },
  { geval: 'Twee zinnen uit de krant', cel: ['Van de schrijver', 'Niet gevraagd', 'Ja: citaat met bron', 'Mag'], goed: true },
  { geval: 'Programma zonder licentie in je app', cel: ['Van de maker', 'Nee, geen licentie', 'Geen', 'Mag niet'], goed: false },
  { geval: 'Foto met CC BY, naam erbij', cel: ['Van de fotograaf', 'Ja, in de licentie', 'Niet nodig', 'Mag'], goed: true },
]
const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)
</script>

<template>
  <div class="mh">
    <div class="mh-rij mh-kop">
      <div class="mh-geval" />
      <div v-for="(k, j) in kolommen" :key="j" class="mh-cel" :class="{ 'is-zichtbaar': klik >= j + 1 }">{{ k }}</div>
    </div>
    <div v-for="(r, i) in rijen" :key="i" class="mh-rij">
      <div class="mh-geval">{{ r.geval }}</div>
      <div
        v-for="(c, j) in r.cel"
        :key="j"
        class="mh-cel"
        :class="{
          'is-zichtbaar': klik >= j + 1,
          'is-uitkomst': j === 3,
          'is-goed': j === 3 && r.goed,
          'is-fout': j === 3 && !r.goed,
          'is-nieuw': klik === j + 1,
        }"
      >{{ c }}</div>
    </div>
  </div>
</template>

<style>
.mh { display: flex; flex-direction: column; gap: 10px; margin-top: 8px; }
.mh-rij { display: grid; grid-template-columns: 230px repeat(4, 1fr); gap: 10px; align-items: stretch; }
.mh-geval { font-size: 19px; font-weight: 700; line-height: 1.2; display: flex; align-items: center; }
.mh-cel {
  font-size: 18px; line-height: 1.2; padding: 8px 10px; border-radius: var(--r-sm);
  background: var(--c-sage); color: var(--c-ink); min-height: 66px; display: flex; align-items: center;
  opacity: 0; transition: opacity 0.35s ease;
}
.mh-kop .mh-cel { background: transparent; min-height: 0; padding: 0 2px; font-size: 16px; font-weight: 700; color: var(--c-moss); text-transform: uppercase; letter-spacing: 0.03em; }
.mh-cel.is-zichtbaar { opacity: 1; }
.mh-cel.is-nieuw:not(.mh-kop .mh-cel) { box-shadow: inset 0 0 0 3px var(--c-sunflower); }
.mh-cel.is-uitkomst { font-weight: 800; }
.mh-cel.is-goed { background: var(--c-forest); color: var(--c-cream); }
.mh-cel.is-fout { background: var(--c-sunflower); color: var(--c-ink); }
@media (prefers-reduced-motion: reduce) { .mh-cel { transition: none; } }
</style>
