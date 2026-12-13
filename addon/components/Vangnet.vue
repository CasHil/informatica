<script setup lang="ts">
/**
 * Code veranderen met de tests als vangnet: links de code, met geel wat in deze stand
 * is veranderd, rechts de tests met per test de uitslag. Eén klik per stand.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   const standen = [
 *     { code: 'def f(x):\n    return x', tests: [{ t: 'f(2) == 2', s: 'goed' }], zeg: '...' },
 *     { code: 'def f(x):\n    «return x + 1»', tests: [{ t: 'f(2) == 2', s: 'fout', kreeg: '3' }] },
 *   ]
 *   <Vangnet :standen="standen" />
 *
 * Zet `clicks:` op de slide gelijk aan het aantal standen min één: klik 0 is de eerste stand.
 * - `code`: de regels, gescheiden door \n. «…» markeert wat nieuw is. Een regel mag
 *   beginnen met `12|` (dit regelnummer tonen) of `~|` (geen nummer, bijvoorbeeld bij ...).
 *   Zonder voorvoegsel telt de nummering door vanaf `start` (standaard 1).
 * - `tests`: `s` is 'goed', 'fout' of 'open' (nog niet uitgevoerd). `kreeg` staat bij een foute test.
 * - `zeg`: de gedachte die de docent hardop uitspreekt.
 * - `:nummers="false"` verbergt de regelnummers.
 * - `maat`: lettergrootte van de code in px. `kolommen`: de verdeling code en tests.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Test { t: string; s?: 'goed' | 'fout' | 'open'; kreeg?: string }
interface Stand { code: string; tests: Test[]; zeg?: string; start?: number }

const props = withDefaults(defineProps<{
  standen: Stand[]
  at?: number
  maat?: number
  kolommen?: string
  kop?: string
  /** Zet op false om de regelnummers te verbergen. */
  nummers?: boolean
}>(), { nummers: true, at: 1, maat: 17, kolommen: 'minmax(0, 1.5fr) minmax(0, 1fr)', kop: 'De tests' })
// the code column is never narrower than its longest line (otherwise the end of a line is cut off)
const codeKolom = computed(() => props.kolommen.replace(/^minmax\(0,/, 'minmax(min-content,'))

const { $clicks } = useSlideContext()
const nr = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.standen.length - 1))
const stand = computed(() => props.standen[nr.value])

const regels = computed(() => {
  let teller = (stand.value.start ?? 1) - 1
  return stand.value.code.replace(/\n$/, '').split('\n').map((ruw) => {
    const m = ruw.match(/^(\d+|~)\|(.*)$/)
    let nummer = ''
    let tekst = ruw
    if (m) {
      tekst = m[2]
      if (m[1] !== '~') { teller = Number(m[1]); nummer = m[1] }
    }
    else {
      teller += 1
      nummer = String(teller)
    }
    return { nummer, stukken: tekst.split(/[«»]/).map((t, i) => ({ t, nieuw: i % 2 === 1 })) }
  })
})
const teken = { goed: '✓', fout: '✗', open: '' }
</script>

<template>
  <div class="vn" :style="{ '--vn-maat': `${maat}px`, 'grid-template-columns': codeKolom }">
    <div class="vn-code">
      <div v-for="(r, i) in regels" :key="`${nr}-${i}`" class="vn-regel">
        <span v-if="nummers" class="vn-nr">{{ r.nummer }}</span><span v-else class="vn-pad" />
        <span class="vn-tekst"><template v-for="(s, j) in r.stukken" :key="j"><mark v-if="s.nieuw">{{ s.t }}</mark><template v-else>{{ s.t }}</template></template>&nbsp;</span>
      </div>
    </div>
    <div class="vn-tests">
      <div class="vn-kop">{{ kop }}</div>
      <div
        v-for="(t, i) in stand.tests"
        :key="i"
        class="vn-test"
        :class="`is-${t.s ?? 'open'}`"
      >
        <span class="vn-teken">{{ teken[t.s ?? 'open'] }}</span>
        <span class="vn-wat">{{ t.t }}<span v-if="t.s === 'fout' && t.kreeg" class="vn-kreeg">gekregen: {{ t.kreeg }}</span></span>
      </div>
    </div>
    <p class="vn-zeg">{{ stand.zeg ?? '&nbsp;' }}</p>
  </div>
</template>

<style>
.vn {
  display: grid;
  gap: 12px 24px;
  align-items: start;
  margin-top: 4px;
}
.vn-code {
  font-family: var(--f-mono);
  font-size: var(--vn-maat);
  line-height: 1.42;
  overflow: hidden;
  background: #F3EDDD;
  border-radius: var(--r-sm);
  padding: 10px 0;
}
.vn-regel { display: flex; white-space: pre; }
.vn-pad { width: 1em; flex: none; }
.vn-nr { width: 2.3em; text-align: right; padding-right: 0.7em; color: var(--c-moss); flex: none; }
.slidev-layout .vn-code mark {
  background: var(--c-mark, rgb(242 183 5 / 0.5));
  color: var(--c-ink);
  border-radius: 3px;
  padding: 0 1px;
  font-weight: 700;
}
.vn-kop { font-size: 17px; font-weight: 700; color: var(--c-moss); margin-bottom: 6px; }
.vn-test {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-family: var(--f-mono);
  font-size: 16px;
  line-height: 1.3;
  padding: 4px 8px;
  margin-bottom: 4px;
  border-radius: var(--r-sm);
  transition: background-color 0.3s ease;
}
.vn-teken {
  flex: none;
  width: 1.3em;
  height: 1.3em;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
  font-size: 14px;
  box-shadow: inset 0 0 0 2px var(--c-sage);
}
/* Een geslaagde test is echt groen (de lessen zeggen "alle tests groen"); crème op #1F7A3A is 5,0:1. */
.vn-test.is-goed .vn-teken { background: #1F7A3A; color: var(--c-cream); box-shadow: none; }
/* Een test die faalt, is rood, zoals in de tekst ("alles rood"): lichtrode rij, donkerrode ✗. */
.vn-test.is-fout { background: #F6D6CD; font-weight: 700; }
.vn-test.is-fout .vn-teken { background: #A4262C; color: #FBF7EC; box-shadow: none; }
.vn-wat { display: flex; flex-direction: column; white-space: pre; }
.vn-kreeg { font-family: var(--f-sans); font-size: 15px; }
.slidev-layout p.vn-zeg {
  grid-column: 1 / -1;
  font-size: 21px;
  line-height: 1.3;
  min-height: 2.6em;
  margin: 0;
  max-width: none;
}

/* WCAG AA: moss haalt 4,5:1 op de codeachtergrond, niet op sage; op de huidige regel dus forest. */
.vn-regel.is-nu .vn-nr, .vn-regel.is-nu .vn-tekst, .vn-regel.is-nu .vn-commentaar { color: var(--c-forest); }

/* Telefoon (smalle stage op /vis/): code boven, tests eronder (de kolommen staan inline, vandaar
   !important); code minstens 16px en schuift binnen het paneel; een lange test loopt door. */
@container dia (max-width: 700px) {
  .vn { grid-template-columns: minmax(0, 1fr) !important; }
  .vn-code { font-size: max(16px, var(--vn-maat)); overflow-x: auto; }
  .vn-wat { white-space: pre-wrap; overflow-wrap: anywhere; }
  .vn-teken, .vn-kreeg { font-size: 16px; }
}
</style>
