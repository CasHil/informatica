<script setup lang="ts">
/**
 * Van boven naar beneden bouwen: eerst het hoofdprogramma, dan voorlopige functies,
 * dan één functie tegelijk afmaken en los testen. Links het hoofdprogramma, rechts de
 * functies met hun toestand, onderaan wat er op het scherm komt.
 * Het beeld hangt alleen af van het kliknummer.
 *
 * Standen:
 *   0  het hoofdprogramma staat er, geen enkele functie bestaat
 *   1  uitvoeren: NameError
 *   2  drie voorlopige versies: het programma draait
 *   3  geef_oordeel is af en los getest
 *   4  het hele programma opnieuw uitgevoerd
 *   5  stel_vraag is af en los getest
 *   6  speel_quiz is af: het hele programma werkt
 *
 *   <Bouwplaats />              clicks: 2   (stand 0, 1, 2)
 *   <Bouwplaats :start="2" />   clicks: 4   (stand 2 tot en met 6)
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ start?: number }>(), { start: 0 })
const { $clicks } = useSlideContext()
const stand = computed(() => Math.min(6, Math.max(0, props.start + ($clicks.value ?? 0))))

const hoofd = [
  'vragen = [...]',
  'score = speel_quiz(vragen)',
  'oordeel = geef_oordeel(score, len(vragen))',
  'print("Score:", score, "van", len(vragen))',
  'print(oordeel)',
]

type Toestand = 'geen' | 'voorlopig' | 'af'
interface Functie { kop: string; voorlopig: string; afVanaf: number }
const functies: Functie[] = [
  { kop: 'speel_quiz(vragen)', voorlopig: 'return 0', afVanaf: 6 },
  { kop: 'stel_vraag(vraag)', voorlopig: 'return True', afVanaf: 5 },
  { kop: 'geef_oordeel(score, aantal)', voorlopig: 'return "nog niet af"', afVanaf: 3 },
]
function toestand(f: Functie): Toestand {
  if (stand.value >= f.afVanaf) return 'af'
  return stand.value >= 2 ? 'voorlopig' : 'geen'
}
const label = { geen: 'bestaat nog niet', voorlopig: 'voorlopig', af: 'af en getest' }

interface Scherm { kop: string; regels: string[]; fout?: boolean; regel?: number; nu?: string }
const scherm = computed<Scherm>(() => [
  { kop: 'Nog niet uitgevoerd', regels: [] },
  { kop: 'Het programma uitvoeren', regels: ['NameError: name \'speel_quiz\' is not defined'], fout: true, regel: 2 },
  { kop: 'Het programma uitvoeren', regels: ['Score: 0 van 3', 'nog niet af'] },
  { kop: 'Los testen: geef_oordeel', nu: 'geef_oordeel(score, aantal)',
    regels: ['geef_oordeel(3, 3)  →  Alles goed!', 'geef_oordeel(2, 3)  →  Voldoende', 'geef_oordeel(0, 3)  →  Nog even oefenen'] },
  { kop: 'Het programma uitvoeren', regels: ['Score: 0 van 3', 'Nog even oefenen'] },
  { kop: 'Los testen: stel_vraag', nu: 'stel_vraag(vraag)',
    regels: ['Hoeveel bits zitten er in een byte? 8', 'stel_vraag(vragen[0])  →  True'] },
  { kop: 'Het programma uitvoeren', nu: 'speel_quiz(vragen)',
    regels: ['(drie vragen: twee goed, één fout)', 'Score: 2 van 3', 'Voldoende'] },
][stand.value])
</script>

<template>
  <div class="bp">
    <div class="bp-links">
      <div class="bp-titel">Hoofdprogramma</div>
      <div class="bp-code">
        <div
          v-for="(r, i) in hoofd"
          :key="i"
          class="bp-regel"
          :class="{ 'is-fout': scherm.regel === i + 1 }"
        >
          <span class="bp-nr">{{ i + 1 }}</span><span>{{ r }}</span>
        </div>
      </div>
      <div class="bp-titel bp-ruimte">{{ scherm.kop }}</div>
      <div class="bp-scherm" :class="{ 'is-fout': scherm.fout }">
        <div v-for="(r, i) in scherm.regels" :key="`${stand}-${i}`">{{ r }}</div>
        <div v-if="!scherm.regels.length">&nbsp;</div>
      </div>
    </div>
    <div class="bp-rechts">
      <div class="bp-titel">Functies</div>
      <div
        v-for="f in functies"
        :key="f.kop"
        class="bp-functie"
        :class="[`is-${toestand(f)}`, { 'is-nu': scherm.nu === f.kop }]"
      >
        <div class="bp-kop">{{ f.kop }}</div>
        <div class="bp-lijf">
          <span v-if="toestand(f) === 'voorlopig'" class="bp-mono">{{ f.voorlopig }}</span>
          <span class="bp-label">{{ label[toestand(f)] }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.bp {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  gap: 28px;
  margin-top: 6px;
}
.bp-titel { font-size: 17px; font-weight: 700; color: var(--c-moss); margin-bottom: 4px; }
.bp-ruimte { margin-top: 14px; }
.bp-code, .bp-scherm {
  font-family: var(--f-mono);
  font-size: 18px;
  line-height: 1.5;
  border-radius: var(--r-sm);
  white-space: pre;
}
.bp-code { background: var(--c-track); padding: 8px 0; font-size: 17px; }
.bp-regel { display: flex; border-left: 5px solid transparent; transition: background-color 0.3s ease; }
.bp-regel.is-fout { background: var(--c-sunflower); border-left-color: var(--c-ink); font-weight: 700; }
.bp-nr { width: 2em; text-align: right; padding-right: 0.7em; color: var(--c-forest); flex: none; }
.bp-scherm {
  background: var(--c-forest);
  color: var(--c-cream);
  padding: 10px 16px;
  min-height: 104px;
}
.bp-scherm.is-fout { color: var(--c-sunflower); font-weight: 700; }
.bp-functie {
  border-radius: var(--r-sm);
  padding: 9px 14px;
  margin-bottom: 12px;
  min-height: 82px;
  box-sizing: border-box;
  transition: background-color 0.3s ease, color 0.3s ease, box-shadow 0.3s ease;
}
.bp-functie.is-geen { box-shadow: inset 0 0 0 2px var(--c-sage); color: var(--c-moss); }
.bp-functie.is-geen { border: 0; outline: 2px dashed var(--c-moss); outline-offset: -2px; box-shadow: none; }
.bp-functie.is-voorlopig { background: var(--c-sage); color: var(--c-ink); }
.bp-functie.is-af { background: var(--c-forest); color: var(--c-cream); }
.bp-functie.is-nu { box-shadow: 0 0 0 5px var(--c-sunflower); }
.bp-kop { font-family: var(--f-mono); font-size: 17px; font-weight: 700; }
.bp-lijf { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; margin-top: 8px; }
.bp-mono { font-family: var(--f-mono); font-size: 16px; }
.bp-label { font-size: 17px; font-weight: 700; margin-left: auto; }
@container dia (max-width: 700px) {
  .bp { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .bp-code { overflow-x: auto; }
  .bp-scherm { overflow-x: auto; }
  .bp-titel { font-size: 18px; }
}
</style>
