<script setup lang="ts">
/**
 * Een advies in vier zinnen, opgebouwd per klik: soort, cijfers, advies, wat ik niet zeker weet.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 *
 *   <Advies />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const k = computed(() => Math.min(4, $clicks.value ?? 0))

const regels = [
  { naam: 'Soort', tekst: 'Dit is een kleurprobleem: vakken met dezelfde leerlingen krijgen een ander tijdstip. Alles proberen is te traag.' },
  { naam: 'Cijfers', tekst: 'Bij 5 tijdstippen zijn er 5⁴⁰ roosters, ongeveer 9 × 10²⁷. Bij 10⁹ per seconde duurt dat ongeveer 3 × 10¹¹ jaar.' },
  { naam: 'Advies', tekst: 'Gebruik een gulzige regel: geef elk vak het eerste tijdstip dat nog vrij is. Dat is snel.' },
  { naam: 'Niet zeker', tekst: 'Ik heb niet gemeten hoe goed die regel is, en niet of hij met 5 tijdstippen altijd een rooster vindt.' },
]
</script>

<template>
  <div class="ad">
    <p class="ad-vraag">Daan wil een toetsrooster voor 40 vakken, zonder dat iemand twee toetsen tegelijk heeft.</p>
    <div v-for="(r, i) in regels" :key="i" class="ad-regel" :class="{ 'is-zichtbaar': k > i, 'is-nieuw': k === i + 1 }">
      <span class="ad-nr">{{ i + 1 }}</span>
      <span class="ad-naam">{{ r.naam }}</span>
      <span class="ad-tekst">{{ k > i ? r.tekst : '' }}</span>
    </div>
  </div>
</template>

<style>
.ad { margin-top: 6px; }
.slidev-layout p.ad-vraag { font-size: 24px; font-weight: 700; color: var(--c-moss); margin: 0 0 8px 0; }
.ad-regel {
  display: grid; grid-template-columns: 38px 130px 1fr; align-items: baseline; gap: 12px;
  min-height: 68px; padding: 6px 14px; margin-top: 6px;
  border-radius: var(--r-sm); box-shadow: inset 0 0 0 2px var(--c-sage); opacity: 0.55;
}
.ad-regel.is-zichtbaar { opacity: 1; background: #EDE5D0; box-shadow: none; }
.ad-regel.is-nieuw { background: var(--c-sunflower); }
.ad-nr { font-size: 28px; font-weight: 900; color: var(--c-forest); }
.ad-naam { font-size: 22px; font-weight: 900; color: var(--c-forest); }
.ad-tekst { font-size: 22px; line-height: 1.3; color: var(--c-ink); }
</style>
