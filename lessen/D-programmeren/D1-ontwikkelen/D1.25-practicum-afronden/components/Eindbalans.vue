<script setup lang="ts">
/**
 * De eindbalans van de uitleenlijst: links de eisen met bij elke eis het bewijs (een test)
 * en de stand, rechts het scherm bij één keer echt gebruiken. Alle tests zijn goed,
 * en toch blijkt bij gebruik dat eis K3 niet gehaald is: geen test deed afvinken en tellen.
 * Klik 1: wat het scherm zegt. Klik 2: de eis is niet gehaald. Klik 3: hersteld en opnieuw getest.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <Eindbalans />        zet `clicks: 3` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 3))

const eisen = [
  { nr: 'K1', tekst: 'voegt een spul toe', bewijs: 'test 4' },
  { nr: 'K2', tekst: 'toont alle spullen met een nummer', bewijs: 'test 1' },
  { nr: 'K3', tekst: 'zegt hoeveel één persoon van mij heeft', bewijs: 'test 2 en 3' },
  { nr: 'U1', tekst: 'hoofdletters maken niet uit', bewijs: 'test 5' },
  { nr: 'U2', tekst: 'vinkt af wat terug is', bewijs: 'test 6' },
]
const rijen = computed(() => eisen.map((e) => {
  if (e.nr !== 'K3') return { ...e, stand: 'goed', soort: '' }
  if (stap.value === 0) return { ...e, stand: 'goed', soort: '' }
  if (stap.value === 1) return { ...e, stand: 'goed?', soort: 'is-twijfel' }
  if (stap.value === 2) return { ...e, stand: 'niet gehaald', soort: 'is-mis' }
  return { ...e, bewijs: 'test 2, 3 en 7', stand: 'hersteld', soort: 'is-hersteld' }
}))
const zinnen = [
  'Alles goed. Dan gebruik ik het één keer echt: Noor brengt de rekenmachine terug. Wat moet er staan?',
  'Er staat 2. Noor heeft er nog maar één van mij.',
  'Elke test was goed. Maar geen test deed afvinken en daarna tellen.',
  'Tijd over: herstellen, een test erbij, alle tests opnieuw. Geen tijd: melden als bekend gebrek.',
]
</script>

<template>
  <div class="eb">
    <div class="eb-tabel">
      <div class="eb-rij is-kop"><span>eis</span><span>Het programma …</span><span>bewijs</span><span>stand</span></div>
      <div v-for="e in rijen" :key="e.nr" class="eb-rij" :class="e.soort">
        <span class="eb-nr">{{ e.nr }}</span>
        <span>{{ e.tekst }}</span>
        <span class="eb-bewijs">{{ e.bewijs }}</span>
        <span class="eb-stand">{{ e.stand }}</span>
      </div>
    </div>
    <div class="eb-rechts">
      <div class="eb-kop">Eén keer echt gebruiken</div>
      <div class="eb-scherm">
        <div>keuze: <b>a</b></div>
        <div>Welk nummer is terug? <b>1</b></div>
        <div>keuze: <b>p</b></div>
        <div>Wie? <b>Noor</b></div>
        <div class="eb-uit" :class="{ 'is-aan': stap >= 1 }">Noor heeft <b>{{ stap >= 3 ? 1 : 2 }}</b> spullen van mij</div>
      </div>
      <div class="eb-moet" :class="{ 'is-aan': stap >= 1 }">moet zijn: 1</div>
    </div>
    <p class="eb-zeg">{{ zinnen[stap] }}</p>
  </div>
</template>

<style>
.eb { display: grid; grid-template-columns: minmax(0, 1fr) 286px; gap: 8px 26px; align-items: start; }
.eb-rij {
  display: grid;
  grid-template-columns: 40px 1fr 104px 100px;
  gap: 8px;
  align-items: center;
  padding: 7px 8px;
  font-size: 17px;
  line-height: 1.25;
  border-bottom: 1px solid var(--c-sage);
  border-radius: 4px;
  transition: background-color 0.3s ease;
}
.eb-rij.is-kop { font-size: 15px; font-weight: 900; color: var(--c-moss); padding-top: 0; }
.eb-nr { font-weight: 900; color: var(--c-forest); }
.eb-bewijs { font-size: 15px; color: var(--c-moss); font-weight: 700; }
.eb-stand { font-size: 16px; font-weight: 900; color: var(--c-moss); }
.eb-rij.is-twijfel { background: var(--c-sunflower); }
.eb-rij.is-twijfel .eb-stand, .eb-rij.is-twijfel .eb-bewijs, .eb-rij.is-twijfel .eb-nr { color: var(--c-ink); }
.eb-rij.is-mis { background: var(--c-forest); color: var(--c-cream); }
.eb-rij.is-mis .eb-nr, .eb-rij.is-mis .eb-bewijs { color: var(--c-cream); }
.eb-rij.is-mis .eb-stand { color: var(--c-sunflower); }
.eb-rij.is-hersteld { background: var(--c-sage); }
.eb-rij.is-hersteld .eb-stand, .eb-rij.is-hersteld .eb-bewijs { color: var(--c-ink); }
.eb-kop { font-size: 15px; font-weight: 900; color: var(--c-moss); margin-bottom: 6px; }
.eb-scherm {
  font-family: var(--f-mono);
  font-size: 15px;
  line-height: 1.5;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm);
  padding: 10px 12px;
}
.eb-scherm b { color: var(--c-sunflower); }
.eb-uit { margin-top: 6px; opacity: 0; transition: opacity 0.3s ease; }
.eb-uit.is-aan { opacity: 1; }
.eb-moet { font-size: 18px; font-weight: 900; color: var(--c-forest); margin-top: 8px; opacity: 0; transition: opacity 0.3s ease; }
.eb-moet.is-aan { opacity: 1; }
.slidev-layout p.eb-zeg {
  grid-column: 1 / -1;
  font-size: 22px;
  line-height: 1.3;
  margin: 8px 0 0;
  max-width: none;
  min-height: 2.7em;
}
</style>

<style>
@container dia (max-width: 700px) {
  .eb { grid-template-columns: minmax(0, 1fr); }
  .eb-rij.is-kop { display: none; }
  .eb-rij { grid-template-columns: 34px minmax(0, 1fr) auto; gap: 2px 8px; }
  .eb-rij > span:nth-child(2) { grid-column: 2 / -1; }
  .eb-rij > .eb-nr { grid-row: 1 / span 2; align-self: start; }
  .eb-bewijs { grid-column: 2; font-size: 16px; }
  .eb-stand { grid-column: 3; text-align: right; }
  .eb-kop, .eb-scherm { font-size: 16px; }
}
</style>
