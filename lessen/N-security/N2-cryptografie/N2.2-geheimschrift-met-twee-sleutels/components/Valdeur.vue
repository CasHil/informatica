<script setup lang="ts">
/**
 * Heen is makkelijk, terug is veel werk, behalve met het geheim (de valdeur).
 * Beeld: een lijst met namen en kluisnummers, gesorteerd op naam. Van naam naar nummer halveer je
 * (B1.3), van nummer naar naam loop je alles door (B1.2). Wie ook de lijst op nummer heeft, heeft de valdeur.
 * Aantallen: hoogstens 6 stappen bij 40 namen en 20 bij een miljoen (halveren), tot 40 en 1 000 000 (doorlopen).
 * Eén klik per stap; het beeld hangt alleen af van het kliknummer. Zet `clicks: 5` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(5, $clicks.value ?? 0))

const rijen = [
  { naam: 'Naam naar nummer', hoe: 'lijst op naam, halveren', kort: 'hoogstens 6', lang: 'hoogstens 20', vanaf: 1, vanafLang: 3 },
  { naam: 'Nummer naar naam', hoe: 'alles doorlopen', kort: 'hoogstens 40', lang: '1 000 000', vanaf: 2, vanafLang: 3 },
  { naam: 'Nummer naar naam, met het geheim', hoe: 'tweede lijst, op nummer', kort: 'hoogstens 6', lang: 'hoogstens 20', vanaf: 4, vanafLang: 4 },
]
</script>

<template>
  <div class="vd">
    <div class="vd-rij vd-kop">
      <span />
      <span>40 namen</span>
      <span>1 miljoen namen</span>
    </div>
    <div
      v-for="(r, i) in rijen" :key="i" class="vd-rij"
      :class="{ 'is-uit': klik < r.vanaf, 'is-deur': i === 2 }"
    >
      <span class="vd-naam"><b>{{ r.naam }}</b><i>{{ r.hoe }}</i></span>
      <span class="vd-getal">{{ r.kort }}</span>
      <span class="vd-getal" :class="{ 'is-uit': klik < r.vanafLang }">{{ r.lang }}</span>
    </div>
    <p class="vd-noot" :class="{ 'is-uit': klik < 5 }">
      Een echt slot gebruikt geen boek maar een som met een geheim. Welke som? Dat komt in een latere les (vwo).
    </p>
  </div>
</template>

<style>
.vd { width: 880px; margin-top: 4px; }
.vd-rij { display: grid; grid-template-columns: 400px 220px 1fr; gap: 12px; align-items: center; padding: 10px 0; border-bottom: 2px solid var(--c-sage); transition: opacity 0.4s ease; }
.vd-rij.is-uit { opacity: 0; }
.vd-kop { font-size: 22px; font-weight: 700; color: var(--c-moss); border-bottom: none; padding-bottom: 0; }
.vd-naam { display: flex; flex-direction: column; font-size: 24px; }
.vd-naam i { font-style: normal; font-size: 19px; color: var(--c-moss); }
.vd-getal { font-size: 30px; font-weight: 900; color: var(--c-forest); transition: opacity 0.4s ease; }
.vd-getal.is-uit { opacity: 0; }
.vd-rij.is-deur { border-left: 6px solid var(--c-sunflower); padding-left: 10px; margin-left: -16px; }
.vd-noot { font-size: 20px; margin-top: 14px; transition: opacity 0.4s ease; }
.vd-noot.is-uit { opacity: 0; }
@container dia (max-width: 700px) {
  .vd { width: 100%; }
  .vd-rij { grid-template-columns: 1.4fr 1fr 1fr; gap: 8px; }
  .vd-naam { font-size: 20px; }
  .vd-naam i { font-size: 16px; }
  .vd-getal { font-size: 22px; }
  .vd-kop { font-size: 18px; }
  .vd-rij.is-deur { margin-left: 0; padding-left: 6px; }
}
</style>
