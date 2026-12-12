<script setup lang="ts">
/**
 * Eén functie afmaken en los testen. Links de code van tel_spullen, rechts de proefgegevens
 * en de testtabel. De tests staan er vóór de uitkomsten: eerst verwachten, dan uitvoeren.
 * Klik 1: de tests. Klik 2: de uitkomsten (twee kloppen niet). Klik 3: de regel met de fout.
 * Klik 4: de fout is hersteld en alle tests zijn opnieuw gedaan.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <FunctieTest />        zet `clicks: 4` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 4))

const regels = computed(() => [
  'def tel_spullen(spullen, wie):',
  '    aantal = 0',
  '    for spul in spullen:',
  '        if spul["wie"] == wie:',
  '            aantal = aantal + 1',
  stap.value >= 4 ? '    return aantal' : '        return aantal',
])
const proef = [
  { wat: 'rekenmachine', wie: 'Noor' },
  { wat: 'oplader', wie: 'Daan' },
  { wat: 'boek', wie: 'Noor' },
]
const tests = [
  { soort: 'gewoon geval', roep: 'tel_spullen(spullen, "Noor")', verwacht: '2', fout: '1' },
  { soort: 'randgeval: niemand', roep: 'tel_spullen(spullen, "Sam")', verwacht: '0', fout: '0' },
  { soort: 'randgeval: lege lijst', roep: 'tel_spullen([], "Noor")', verwacht: '0', fout: 'None' },
]
const rijen = computed(() => tests.map(t => {
  const uit = stap.value >= 4 ? t.verwacht : stap.value >= 2 ? t.fout : ''
  return { ...t, uit, goed: uit === t.verwacht }
}))
const zinnen = [
  'De functie is getypt. Voer ik nu meteen het hele programma uit?',
  'Eerst de tests: een gewoon geval en twee randgevallen. Wat verwacht ik?',
  'Uitvoeren. Eén test klopt, twee niet.',
  'De rest werkte al, dus de fout zit hier. None: de return wordt niet bereikt.',
  'De return staat nu onder de lus. Alle drie de tests opnieuw: goed.',
]
</script>

<template>
  <div class="ft">
    <div class="ft-code">
      <div
        v-for="(r, i) in regels" :key="i" class="ft-regel"
        :class="{ 'is-fout': i === 5 && stap === 3, 'is-goed': i === 5 && stap === 4 }"
      ><span class="ft-nr">{{ i + 1 }}</span><span class="ft-tekst">{{ r }}</span></div>
    </div>
    <div class="ft-rechts">
      <div class="ft-kop">Proefgegevens in <code>spullen</code></div>
      <div class="ft-proef">
        <span v-for="p in proef" :key="p.wat">{{ p.wat }}: <b>{{ p.wie }}</b></span>
      </div>
      <div class="ft-tabel" :class="{ 'is-open': stap >= 1 }">
        <div class="ft-rij is-kop"><span>test</span><span>verwacht</span><span>uitkomst</span></div>
        <div v-for="t in rijen" :key="t.roep" class="ft-rij">
          <span><i>{{ t.soort }}</i><code>{{ t.roep }}</code></span>
          <span class="ft-w">{{ t.verwacht }}</span>
          <span class="ft-u" :class="{ 'is-goed': t.uit && t.goed, 'is-mis': t.uit && !t.goed }">{{ t.uit }}</span>
        </div>
      </div>
    </div>
    <p class="ft-zeg">{{ zinnen[stap] }}</p>
  </div>
</template>

<style>
.ft { display: grid; grid-template-columns: 396px minmax(0, 1fr); gap: 10px 24px; align-items: start; }
.ft-code {
  font-family: var(--f-mono);
  font-size: 19px;
  line-height: 1.55;
  background: #EDE5D0;
  border-radius: var(--r-sm);
  padding: 12px 10px;
}
.ft-regel { display: flex; white-space: pre; border-radius: 4px; transition: background-color 0.3s ease; }
.ft-regel.is-fout { background: var(--c-sunflower); }
.ft-regel.is-goed { background: var(--c-sage); }
.ft-nr { width: 22px; color: var(--c-forest); font-size: 13px; padding-top: 3px; flex: none; }
.ft-kop { font-size: 15px; font-weight: 700; color: var(--c-moss); margin-bottom: 4px; }
.slidev-layout .ft-kop code { font-size: 14px; }
.ft-proef { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }
.ft-proef span {
  font-size: 15px;
  padding: 3px 9px;
  border-radius: var(--r-sm);
  background: var(--c-sage);
  white-space: nowrap;
}
.ft-proef b { font-weight: 900; }
.ft-tabel { opacity: 0; transition: opacity 0.35s ease; }
.ft-tabel.is-open { opacity: 1; }
.ft-rij {
  display: grid;
  grid-template-columns: 1fr 74px 78px;
  gap: 8px;
  align-items: center;
  padding: 7px 0;
  border-bottom: 1px solid var(--c-sage);
  font-size: 16px;
}
.ft-rij.is-kop { font-weight: 900; color: var(--c-moss); font-size: 15px; }
.ft-rij i { display: block; font-style: normal; font-size: 14px; font-weight: 700; color: var(--c-moss); line-height: 1.2; }
.slidev-layout .ft-rij code { font-size: 14px; background: transparent; padding: 0; white-space: nowrap; }
.ft-w, .ft-u { font-family: var(--f-mono); font-size: 18px; font-weight: 700; }
.ft-u { padding: 1px 8px; border-radius: 4px; justify-self: start; min-height: 1.4em; }
.ft-u.is-goed { background: var(--c-sage); color: var(--c-ink); }
.ft-u.is-mis { background: var(--c-forest); color: var(--c-sunflower); }
.slidev-layout p.ft-zeg {
  grid-column: 1 / -1;
  font-size: 22px;
  line-height: 1.3;
  margin: 10px 0 0;
  max-width: none;
  min-height: 2.7em;
}
</style>

<style>
@container dia (max-width: 700px) {
  .ft { grid-template-columns: minmax(0, 1fr); }
  .ft-code { font-size: 16px; overflow-x: auto; }
  .ft-nr { font-size: 16px; padding-top: 0; }
  .ft-kop, .slidev-layout .ft-kop code, .ft-proef span, .ft-rij.is-kop, .ft-rij i, .slidev-layout .ft-rij code { font-size: 16px; }
  .ft-rij { grid-template-columns: minmax(0, 1fr) 58px 64px; font-size: 16px; }
  .slidev-layout .ft-rij code { white-space: pre-wrap; overflow-wrap: anywhere; display: block; }
  .ft-w, .ft-u { font-size: 16px; }
  .ft-proef span { white-space: normal; }
}
</style>
