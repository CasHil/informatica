<script setup lang="ts">
/**
 * Wat Python kent, en wat er nog in de kast staat. Links een programma dat een dobbelsteen
 * gooit, rechts de functies die Python altijd kent, de bibliotheken die zijn geïmporteerd
 * en de standaardbibliotheek waar de rest staat te wachten.
 * Het beeld hangt alleen af van het kliknummer.
 *
 * Standen:
 *   0  het programma zonder import, nog niet uitgevoerd
 *   1  regel 3 uitvoeren: NameError, random staat nog in de kast
 *   2  import random erbij: de bibliotheek ligt open bij wat Python kent
 *   3  regel 3: eerst de bibliotheek, dan de punt, dan de functie
 *   4  de functie geeft een getal terug: het gaat in het vakje worp
 *   5  print
 *
 *   <Kast />   clicks: 5
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stand = computed(() => Math.min(5, Math.max(0, $clicks.value ?? 0)))

const geimporteerd = computed(() => stand.value >= 2)
const regels = computed(() => [
  { tekst: geimporteerd.value ? 'import random' : '', nieuw: stand.value === 2 },
  { tekst: '', nieuw: false },
  { tekst: 'worp = random.randint(1, 6)', nieuw: false },
  { tekst: 'print(worp)', nieuw: false },
])
const nu = computed(() => [0, 3, 1, 3, 3, 4][stand.value])
const altijd = ['print', 'input', 'int', 'len', 'range']
const inRandom = ['randint', 'choice', 'shuffle']
const kast = ['random', 'math', 'datetime']

const zeg = computed(() => [
  'print en input kent Python altijd. Kent hij random ook?',
  'Nee. random staat nog in de kast.',
  'import random: pak de bibliotheek random uit de kast.',
  'random.randint: ga naar random, en pak daar de functie randint.',
  'De functie geeft een getal terug. Deze keer 4.',
  'Op het scherm komt 4. De volgende keer misschien iets anders.',
][stand.value])
</script>

<template>
  <div class="ka">
    <div class="ka-links">
      <div class="ka-code">
        <div
          v-for="(r, i) in regels"
          :key="i"
          class="ka-regel"
          :class="{ 'is-nu': nu === i + 1, 'is-fout': stand === 1 && i === 2, 'is-nieuw': r.nieuw }"
        >
          <span class="ka-nr">{{ i + 1 }}</span>
          <span v-if="i === 2 && stand === 3"><span>worp = </span><mark>random</mark><span>.</span><mark class="is-functie">randint</mark><span>(1, 6)</span></span>
          <span v-else>{{ r.tekst || ' ' }}</span>
        </div>
      </div>
      <div class="ka-onder">
        <div class="ka-vak" :class="{ 'is-aan': stand >= 4, 'is-nieuw': stand === 4 }">
          <span class="ka-naam">worp</span>
          <span class="ka-waarde">{{ stand >= 4 ? '4' : '' }}</span>
        </div>
        <div class="ka-scherm" :class="{ 'is-fout': stand === 1 }">
          <template v-if="stand === 1">NameError: name 'random'<br>is not defined</template>
          <template v-else-if="stand === 5">4</template>
          <template v-else>&nbsp;</template>
        </div>
      </div>
    </div>
    <div class="ka-rechts">
      <div class="ka-kop">Dit kent Python nu</div>
      <div class="ka-tafel">
        <div class="ka-rij">
          <span v-for="f in altijd" :key="f" class="ka-chip">{{ f }}</span>
        </div>
        <div class="ka-doos is-open" :class="{ 'is-weg': !geimporteerd, 'is-nu': stand === 3, 'is-nieuw': stand === 2 }">
          <span class="ka-doosnaam">random</span>
          <span
            v-for="f in inRandom"
            :key="f"
            class="ka-chip"
            :class="{ 'is-nu': stand === 3 && f === 'randint' }"
          >{{ f }}</span>
        </div>
      </div>
      <div class="ka-kop ka-ruimte">In de kast: de standaardbibliotheek</div>
      <div class="ka-plank">
        <span
          v-for="k in kast"
          :key="k"
          class="ka-doos"
          :class="{ 'is-uit': k === 'random' && geimporteerd, 'is-fout': k === 'random' && stand === 1 }"
        >{{ k }}</span>
        <span class="ka-meer">en zo'n 200 meer</span>
      </div>
    </div>
    <p class="ka-zeg">{{ zeg }}</p>
  </div>
</template>

<style>
.ka {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  gap: 14px 30px;
  margin-top: 4px;
  align-items: start;
}
.ka-code {
  font-family: var(--f-mono);
  font-size: 20px;
  line-height: 1.5;
  background: var(--c-track);
  border-radius: var(--r-sm);
  padding: 10px 0;
  white-space: pre;
}
.ka-regel { display: flex; border-left: 5px solid transparent; transition: background-color 0.3s ease; }
.ka-regel.is-nu { background: var(--c-sage); border-left-color: var(--c-forest); }
.ka-regel.is-fout { background: var(--c-sunflower); border-left-color: var(--c-ink); font-weight: 700; }
.ka-nr { width: 2.1em; text-align: right; padding-right: 0.7em; color: var(--c-forest); flex: none; }
.slidev-layout .ka-code mark {
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: 3px;
  padding: 0 2px;
  font-weight: 700;
}
.slidev-layout .ka-code mark.is-functie { background: var(--c-sunflower); color: var(--c-ink); }
.ka-onder { display: grid; grid-template-columns: 110px 1fr; gap: 14px; margin-top: 14px; align-items: stretch; }
.ka-vak {
  display: flex;
  flex-direction: column;
  border-radius: var(--r-sm);
  box-shadow: inset 0 0 0 2px var(--c-sage);
  padding: 6px 10px;
  min-height: 84px;
  box-sizing: border-box;
  transition: background-color 0.3s ease;
}
.ka-vak.is-aan { box-shadow: inset 0 0 0 2px var(--c-forest); }
.ka-vak.is-nieuw { background: var(--c-sunflower); }
.ka-naam { font-family: var(--f-mono); font-size: 16px; color: var(--c-moss); }
.ka-vak.is-nieuw .ka-naam { color: var(--c-ink); }
.ka-waarde { font-family: var(--f-mono); font-size: 30px; font-weight: 700; line-height: 1.2; }
.ka-scherm {
  font-family: var(--f-mono);
  font-size: 16px;
  line-height: 1.4;
  white-space: nowrap;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm);
  padding: 10px 14px;
}
.ka-scherm.is-fout { color: var(--c-sunflower); font-weight: 700; }
.ka-kop { font-size: 17px; font-weight: 700; color: var(--c-moss); margin-bottom: 6px; }
.ka-ruimte { margin-top: 20px; }
.ka-tafel {
  border-radius: var(--r-sm);
  box-shadow: inset 0 0 0 2px var(--c-forest);
  padding: 12px;
  min-height: 150px;
  box-sizing: border-box;
}
.ka-rij { display: flex; flex-wrap: wrap; gap: 8px; }
.ka-chip {
  font-family: var(--f-mono);
  font-size: 19px;
  background: var(--c-sage);
  color: var(--c-ink);
  border-radius: var(--r-sm);
  padding: 2px 9px;
  transition: background-color 0.3s ease;
}
.ka-chip.is-nu { background: var(--c-sunflower); font-weight: 700; }
.ka-doos {
  font-family: var(--f-mono);
  font-size: 18px;
  font-weight: 700;
  color: var(--c-cream);
  background: var(--c-moss);
  border-radius: var(--r-sm);
  padding: 8px 12px;
  transition: opacity 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease;
}
.ka-doos.is-open {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
  padding: 8px 10px;
  background: var(--c-forest);
}
.ka-doos.is-open .ka-doosnaam { margin-right: 4px; }
.ka-doos.is-open .ka-chip { font-weight: 400; }
.ka-doos.is-open .ka-chip.is-nu { font-weight: 700; }
.ka-doos.is-weg { visibility: hidden; }
.ka-doos.is-nu, .ka-doos.is-nieuw { box-shadow: 0 0 0 4px var(--c-sunflower); }
.ka-doos.is-uit { background: transparent; color: var(--c-moss); outline: 2px dashed var(--c-moss); outline-offset: -2px; }
.ka-doos.is-fout { box-shadow: 0 0 0 4px var(--c-sunflower); }
.ka-plank {
  display: flex;
  align-items: center;
  gap: 10px;
  border-bottom: 6px solid var(--c-forest);
  padding: 0 6px 8px;
}
.ka-meer { font-size: 16px; color: var(--c-moss); margin-left: 4px; white-space: nowrap; }
.slidev-layout p.ka-zeg {
  grid-column: 1 / -1;
  font-size: 22px;
  font-weight: 700;
  color: var(--c-forest);
  margin: 6px 0 0;
  min-height: 30px;
}
@container dia (max-width: 700px) {
  .ka { grid-template-columns: minmax(0, 1fr); gap: 14px; }
  .ka-code { overflow-x: auto; font-size: 18px; }
  .ka-plank { flex-wrap: wrap; }
  .ka-meer { white-space: normal; }
  .ka-scherm { white-space: pre-wrap; overflow-x: auto; }
  .ka-kop { font-size: 18px; }
  .slidev-layout p.ka-zeg { font-size: 22px; }
}
</style>
