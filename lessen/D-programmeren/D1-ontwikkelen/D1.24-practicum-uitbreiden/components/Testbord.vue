<script setup lang="ts">
/**
 * De tests van de uitleenlijst na de eerste uitbreiding (hoofdletters maken niet uit).
 * Vier tests uit les 2 waren goed, de nieuwe test is ook goed. Onder de tabel staat de ene
 * regel die veranderd is. Klik 1: alle tests opnieuw, en een oude test is nu fout.
 * Klik 2: waarom. Klik 3: de regel is hersteld en alle tests zijn opnieuw goed.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <Testbord />        zet `clicks: 3` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 3))

const tests = [
  { nr: 1, typ: 'l', verwacht: 'drie regels, genummerd', goed: 'drie regels', fout: '' },
  { nr: 2, typ: 'p, Noor', verwacht: '2', goed: '2', fout: '0' },
  { nr: 3, typ: 'p, Sam', verwacht: '0', goed: '0', fout: '' },
  { nr: 4, typ: 't, fiets, Sam, l', verwacht: 'een vierde regel', goed: 'vier regels', fout: '' },
  { nr: 5, typ: 'p, noor', verwacht: '2', goed: '2', fout: '', nieuw: true },
]
const rijen = computed(() => tests.map((t) => {
  const mis = (stap.value === 1 || stap.value === 2) && t.fout !== ''
  const wanneer = stap.value === 0 ? (t.nieuw ? 'net getest' : 'in les 2') : 'opnieuw'
  return { ...t, mis, uit: mis ? t.fout : t.goed, wanneer }
}))
const regel = computed(() => stap.value >= 3
  ? 'if spul["wie"].lower() == wie.lower():'
  : 'if spul["wie"].lower() == wie:')
const zinnen = [
  'De uitbreiding werkt: test 5 is goed. Welke tests voer je nu nog uit?',
  'Alle tests opnieuw. Test 2 was goed in les 2 en is nu fout.',
  'Links staat nu altijd kleine letters. Rechts staat wat de gebruiker typte.',
  'Beide kanten in kleine letters. Alle vijf de tests opnieuw: goed.',
]
</script>

<template>
  <div class="tb">
    <div class="tb-tabel">
      <div class="tb-rij is-kop"><span>test</span><span>wat ik typ</span><span>verwacht</span><span>uitkomst</span><span>getest</span></div>
      <div v-for="t in rijen" :key="t.nr" class="tb-rij" :class="{ 'is-nieuw': t.nieuw, 'is-mis': t.mis }">
        <span class="tb-nr">{{ t.nr }}</span>
        <span class="tb-mono">{{ t.typ }}</span>
        <span>{{ t.verwacht }}</span>
        <span><b class="tb-uit">{{ t.uit }}</b></span>
        <span class="tb-wanneer">{{ t.mis ? 'fout' : 'goed' }}, {{ t.wanneer }}</span>
      </div>
    </div>
    <div class="tb-code">
      <span class="tb-bij">Veranderd in <code>tel_spullen</code>:</span>
      <span class="tb-regel" :class="{ 'is-goed': stap >= 3 }">{{ regel }}</span>
      <span v-if="stap === 2" class="tb-uitleg">"noor" == "Noor" is False</span>
    </div>
    <p class="tb-zeg">{{ zinnen[stap] }}</p>
  </div>
</template>

<style>
.tb { margin-top: 0; }
.tb-rij {
  display: grid;
  grid-template-columns: 52px 210px 250px 150px 1fr;
  gap: 8px;
  align-items: center;
  padding: 5px 10px;
  font-size: 18px;
  border-bottom: 1px solid var(--c-sage);
  border-radius: 4px;
  transition: background-color 0.3s ease;
}
.tb-rij.is-kop { font-size: 15px; font-weight: 900; color: var(--c-moss); padding-top: 0; }
.tb-rij.is-nieuw { background: #EDE5D0; }
.tb-rij.is-mis { background: var(--c-forest); color: var(--c-cream); }
.tb-nr { font-weight: 900; }
.tb-mono { font-family: var(--f-mono); font-size: 16px; }
.tb-uit { font-family: var(--f-mono); font-size: 16px; font-weight: 700; }
.tb-rij.is-mis .tb-uit { color: var(--c-sunflower); }
.tb-wanneer { font-size: 16px; font-weight: 700; color: var(--c-moss); }
.tb-rij.is-mis .tb-wanneer { color: var(--c-sunflower); }
.tb-code { display: flex; align-items: center; gap: 12px; margin-top: 14px; flex-wrap: nowrap; min-height: 36px; }
.tb-bij { font-size: 16px; font-weight: 700; color: var(--c-moss); }
.slidev-layout .tb-bij code { font-size: 15px; }
.tb-regel {
  font-family: var(--f-mono);
  font-size: 18px;
  background: var(--c-sunflower);
  color: var(--c-ink);
  border-radius: 4px;
  padding: 4px 10px;
  white-space: nowrap;
  transition: background-color 0.3s ease;
}
.tb-regel.is-goed { background: var(--c-sage); }
.tb-uitleg { font-family: var(--f-mono); font-size: 16px; white-space: nowrap; }
.slidev-layout p.tb-zeg {
  font-size: 22px;
  line-height: 1.3;
  margin: 12px 0 0;
  max-width: none;
  min-height: 1.4em;
}
</style>

<style>
/* Telefoon: elke test wordt een kaartje met de kolomnamen ervoor. */
@container dia (max-width: 700px) {
  .tb-rij.is-kop { display: none; }
  .tb-rij { grid-template-columns: 34px minmax(0, 1fr); gap: 2px 8px; font-size: 18px; padding: 8px 10px; }
  .tb-rij > span:not(.tb-nr) { grid-column: 2; overflow-wrap: anywhere; }
  .tb-nr { grid-row: 1 / span 4; align-self: start; }
  .tb-rij > span:nth-child(2)::before { content: 'typ: '; }
  .tb-rij > span:nth-child(3)::before { content: 'verwacht: '; }
  .tb-rij > span:nth-child(4)::before { content: 'uitkomst: '; }
  .tb-rij > span:nth-child(2)::before, .tb-rij > span:nth-child(3)::before, .tb-rij > span:nth-child(4)::before { font-family: var(--f-sans, inherit); font-size: 16px; font-weight: 700; color: var(--c-moss); }
  .tb-rij.is-mis > span::before { color: var(--c-sunflower) !important; }
  .tb-mono, .tb-uit { font-size: 16px; }
  .tb-code { flex-wrap: wrap; }
  .tb-regel, .tb-uitleg { white-space: normal; overflow-wrap: anywhere; font-size: 16px; }
  .slidev-layout .tb-bij code { font-size: 16px; }
}
</style>
