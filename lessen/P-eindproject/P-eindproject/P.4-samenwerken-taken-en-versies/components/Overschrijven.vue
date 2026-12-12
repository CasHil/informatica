<script setup lang="ts">
/**
 * Drie leerlingen beginnen met dezelfde versie van één bestand, passen elk één functie aan
 * en slaan na elkaar op in dezelfde map. Het gedeelde bestand is steeds de kopie van wie
 * het laatst opsloeg: het werk van de anderen verdwijnt. Het beeld hangt alleen af van
 * het kliknummer (klik 0 = begin, klik 3 = alles opgeslagen).
 *
 *   <Overschrijven />        zet `clicks: 3` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), 3))

const functies = ['voeg_toe', 'registreer', 'percentage']
const mensen = [
  { naam: 'Sam', rij: 0, kleur: 'sam' },
  { naam: 'Lotte', rij: 1, kleur: 'lotte' },
  { naam: 'Daan', rij: 2, kleur: 'daan' },
]

// De kopie van een mens: alleen de eigen functie is nieuw.
function kopie(m: number) {
  return functies.map((_, i) => (i === mensen[m].rij ? mensen[m].kleur : 'oud'))
}
// Het gedeelde bestand na `stap` keer opslaan: de kopie van de laatste opslager.
const bestand = computed(() => (stap.value === 0 ? functies.map(() => 'oud') : kopie(stap.value - 1)))
const kwijt = computed(() => mensen.slice(0, Math.max(0, stap.value - 1)))
const zinnen = [
  'Sam, Lotte en Daan beginnen met dezelfde versie. Elk past één functie aan.',
  'Sam slaat op. Het bestand heeft zijn wijziging.',
  'Lotte slaat op. Zij begon bij de oude versie. Sams wijziging verdwijnt.',
  'Daan slaat op. Van het werk van Sam en Lotte is niets over.',
]
</script>

<template>
  <div class="ov">
    <div class="ov-mensen">
      <div v-for="(m, i) in mensen" :key="m.naam" class="ov-mens">
        <div class="ov-naam">{{ m.naam }}</div>
        <div v-for="(f, r) in functies" :key="f" class="ov-rij" :class="'k-' + kopie(i)[r]">
          <span>{{ f }}</span>
        </div>
        <div class="ov-status" :class="{ 'is-klaar': stap > i }">{{ stap > i ? 'opgeslagen' : 'nog niet opgeslagen' }}</div>
      </div>
    </div>
    <div class="ov-pijl" aria-hidden="true">opslaan in dezelfde map &#8594;</div>
    <div class="ov-bestand">
      <div class="ov-naam">aanwezigheid.py</div>
      <div v-for="(f, r) in functies" :key="f" class="ov-rij" :class="'k-' + bestand[r]">
        <span>{{ f }}</span>
      </div>
      <div class="ov-status" :class="{ 'is-weg': kwijt.length > 0 }">
        {{ kwijt.length ? 'kwijt: ' + kwijt.map(k => k.naam).join(' en ') : 'één bestand voor iedereen' }}
      </div>
    </div>
    <p class="ov-zeg">{{ zinnen[stap] }}</p>
  </div>
</template>

<style>
.ov { display: grid; grid-template-columns: 1fr 150px 270px; gap: 6px 14px; align-items: center; margin-top: 8px; }
.ov-mensen { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.ov-naam { font-size: 20px; font-weight: 900; color: var(--c-forest); margin-bottom: 6px; }
.ov-rij {
  font-family: var(--f-mono); font-size: 17px; font-weight: 700; line-height: 1;
  padding: 14px 8px; margin-bottom: 8px; border-radius: var(--r-sm);
  box-shadow: inset 0 0 0 2px var(--c-sage); color: var(--c-moss);
  transition: background-color 0.3s ease, color 0.3s ease;
}
.ov-rij.k-sam { background: var(--c-forest); color: var(--c-cream); box-shadow: none; }
.ov-rij.k-lotte { background: var(--c-moss); color: var(--c-cream); box-shadow: none; }
.ov-rij.k-daan { background: var(--c-sunflower); color: var(--c-ink); box-shadow: none; }
.ov-status { font-size: 18px; font-weight: 700; color: var(--c-moss); margin-top: 6px; min-height: 1.3em; }
.ov-status.is-klaar { color: var(--c-forest); }
.ov-status.is-weg { color: var(--c-ink); background: var(--c-sunflower); border-radius: var(--r-sm); padding: 0 6px; display: inline-block; }
.ov-pijl { font-size: 18px; font-weight: 700; color: var(--c-moss); text-align: center; line-height: 1.2; }
.ov-bestand { padding: 12px; border-radius: var(--r-sm); box-shadow: inset 0 0 0 3px var(--c-forest); }
.slidev-layout p.ov-zeg { grid-column: 1 / -1; font-size: 26px; line-height: 1.3; margin: 28px 0 0; max-width: none; min-height: 1.4em; }

/* Telefoon: de drie kopieen boven het gedeelde bestand, pijl ertussen. */
@container dia (max-width: 700px) {
  .ov { grid-template-columns: minmax(0, 1fr); }
  .ov-mensen { gap: 6px; }
  .ov-rij { padding: 12px 4px; font-size: 16px; overflow-wrap: anywhere; }
  .ov-pijl { white-space: normal; }
  .ov-pijl::after { content: ''; }
  .slidev-layout p.ov-zeg { margin-top: 12px; font-size: 22px; }
}
</style>
