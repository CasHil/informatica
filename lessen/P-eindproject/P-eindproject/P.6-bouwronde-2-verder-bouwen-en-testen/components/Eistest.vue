<script setup lang="ts">
/**
 * Een tabel met per acceptatiecriterium de test die erbij hoort. Klik 0: alleen de criteria.
 * Klik 1: wat er al is (twee tests uit P.5, de rest "geen test"). Klik 2: voor elk criterium een test
 * opgeschreven, nog niet uitgevoerd. Klik 3: alles uitgevoerd, één test is rood.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <Eistest />        zet `clicks: 3` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), 3))

const rijen = [
  { eis: 'M1', criterium: 'Mila met 8 van 10 toont 80%', test: 'percentage(mila) == 80', uitslag: 'goed', bestond: true },
  { eis: 'M1', criterium: 'Joep met 5 van 10 toont 50%', test: 'percentage(joep) == 50', uitslag: 'goed', bestond: true },
  { eis: 'M1', criterium: 'Finn zonder trainingen toont "nog geen training"', test: 'percentage(finn) is None', uitslag: 'fout', bestond: false },
  { eis: 'M1', criterium: 'Tess met 10 van 10 toont 100%', test: 'percentage(tess) == 100', uitslag: 'goed', bestond: false },
]
function cel(r: typeof rijen[number]) {
  if (stap.value === 0) return { tekst: '', klas: 'leeg' }
  if (stap.value === 1) return r.bestond ? { tekst: r.test, klas: 'goed' } : { tekst: 'geen test', klas: 'geen' }
  if (stap.value === 2) return { tekst: r.test, klas: r.bestond ? 'goed' : 'open' }
  return { tekst: r.test, klas: r.uitslag }
}
const zinnen = [
  'Dit zijn de criteria van de eisen. Welke hebben al een test?',
  'Twee criteria hebben een test. Van de andere twee weet je het niet.',
  'Nu heeft elk criterium een test. Ze zijn nog niet uitgevoerd.',
  'Alles uitgevoerd. Eén test is rood: ZeroDivisionError bij Finn.',
]
</script>

<template>
  <div class="et">
    <table>
      <tbody>
      <tr><th>Eis</th><th>Acceptatiecriterium</th><th>Test</th></tr>
      <tr v-for="r in rijen" :key="r.criterium">
        <td class="et-eis">{{ r.eis }}</td>
        <td>{{ r.criterium }}</td>
        <td><span class="et-test" :class="'is-' + cel(r).klas">{{ cel(r).tekst }}</span></td>
      </tr>
      </tbody>
    </table>
    <p class="et-zeg">{{ zinnen[stap] }}</p>
  </div>
</template>

<style>
.et table { width: 100%; border-collapse: collapse; font-size: 19px; }
.et th { text-align: left; color: var(--c-moss); font-size: 18px; padding: 4px 8px; }
.et td { padding: 7px 8px; border-bottom: 2px solid var(--c-sage); vertical-align: middle; }
.et-eis { font-family: var(--f-mono); font-weight: 700; color: var(--c-moss); }
.et-test { display: inline-block; font-family: var(--f-mono); font-size: 16px; padding: 2px 8px; border-radius: var(--r-sm); min-height: 1.4em; }
.et-test.is-geen { box-shadow: inset 0 0 0 2px var(--c-sunflower); font-family: var(--f-sans); font-weight: 700; }
.et-test.is-open { box-shadow: inset 0 0 0 2px var(--c-sage); }
.et-test.is-goed { background: var(--c-sage); }
.et-test.is-fout { background: var(--c-sunflower); font-weight: 700; }
.slidev-layout p.et-zeg { font-size: 24px; line-height: 1.3; margin: 14px 0 0; max-width: none; min-height: 1.4em; }
</style>
