<script setup lang="ts">
/**
 * Versiebeheer in beeld: links het bestand `punten.py`, rechts de geschiedenis van vastgelegde
 * versies (commits), met onderaan wat de docent hardop zegt. Zeven standen (0 tot en met 6).
 * Het beeld hangt alleen af van stand = vanaf + kliknummer.
 *
 *   Stand 0  werkend programma, nog niets vastgelegd
 *   Stand 1  eerste commit
 *   Stand 2  gemiddelde erbij, nog niet vastgelegd
 *   Stand 3  tweede commit
 *   Stand 4  een wijziging maakt het kapot en wordt vastgelegd
 *   Stand 5  de geschiedenis bekijken: wat veranderde er in die commit?
 *   Stand 6  terugdraaien: een nieuwe commit die de vorige ongedaan maakt
 *
 *   <Geschiedenis :vanaf="0" />   zet `clicks: 3` (stand 0 tot 3)
 *   <Geschiedenis :vanaf="3" />   zet `clicks: 3` (stand 3 tot 6)
 *
 * De ids (a1f3 enzovoort) zijn korter dan echte.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ vanaf?: number }>(), { vanaf: 0 })
const { $clicks } = useSlideContext()
const stand = computed(() => Math.min(Math.max(0, props.vanaf + ($clicks.value ?? 0)), 6))

const v1 = ['def totaal(punten):', '    som = 0', '    for p in punten:', '        som = som + p', '    return som', '', 'print(totaal([3, 5, 2]))']
const v2 = [
  'def totaal(punten):', '    som = 0', '    for p in punten:', '        som = som + p', '    return som', '',
  '«def gemiddelde(punten):»', '«    return totaal(punten) / len(punten)»', '',
  'print(totaal([3, 5, 2]))', '«print(gemiddelde([3, 5, 2]))»',
]
const v3 = [
  'def totaal(punten):', '    som = 0', '    for p in punten:', '«        som = som + p + 1»', '    return som', '',
  'def gemiddelde(punten):', '    return totaal(punten) / len(punten)', '',
  'print(totaal([3, 5, 2]))', 'print(gemiddelde([3, 5, 2]))',
]
const codes = [v1, v1, v2, v2, v3, v3, v2]
const uitvoer = [
  ['10'], ['10'], ['10', '3.3333333333333335'], ['10', '3.3333333333333335'],
  ['13', '4.333333333333333'], ['13', '4.333333333333333'], ['10', '3.3333333333333335'],
]
const commits = [
  { id: 'a1f3', tekst: 'Totaal van een lijst punten werkt', vanaf: 1 },
  { id: 'b2e4', tekst: 'Gemiddelde toegevoegd', vanaf: 3 },
  { id: 'c3d5', tekst: 'Bonuspunt per cijfer', vanaf: 4 },
  { id: 'd4c6', tekst: 'Terugdraaien: Bonuspunt per cijfer', vanaf: 6 },
]
const zichtbaar = computed(() => commits.filter(c => stand.value >= c.vanaf).toReversed())
const vastgelegd = computed(() => [false, true, false, true, true, true, true][stand.value])
const kapot = computed(() => stand.value === 4 || stand.value === 5)
const toonDiff = computed(() => stand.value === 5)
const markeer = computed(() => stand.value === 2 || stand.value === 4)
const zinnen = [
  'Het programma werkt. Ik heb nog niets vastgelegd.',
  'Eerste versie vastgelegd, met een boodschap die zegt wat er nu werkt.',
  'Ik bouw iets nieuws. Het werkt, maar het is nog niet vastgelegd.',
  'Tweede versie vastgelegd. Nu kan ik altijd terug naar deze.',
  'Nieuwe versie vastgelegd. De uitvoer klopt niet meer: 13 in plaats van 10.',
  'Ik klik de laatste versie aan en zie precies wat er veranderde.',
  'Teruggedraaid. De geschiedenis blijft bestaan en er komt een versie bij.',
]
function regels(code: string[]) {
  return code.map((r, i) => ({ nr: i + 1, nieuw: markeer.value && r.startsWith('«'), tekst: r.replace(/[«»]/g, '') }))
}
</script>

<template>
  <div class="gs">
    <div class="gs-links">
      <div class="gs-kop">punten.py <span class="gs-vlag" :class="{ 'is-stil': vastgelegd }">{{ vastgelegd ? 'alles vastgelegd' : 'nog niet vastgelegd' }}</span></div>
      <div v-if="!toonDiff" class="gs-code">
        <div v-for="r in regels(codes[stand])" :key="r.nr" class="gs-regel" :class="{ 'is-nieuw': r.nieuw }">
          <span class="gs-nr">{{ r.nr }}</span><span class="gs-tekst">{{ r.tekst || ' ' }}</span>
        </div>
      </div>
      <div v-else class="gs-code gs-diff">
        <div class="gs-regel"><span class="gs-nr"> </span><span class="gs-tekst">    for p in punten:</span></div>
        <div class="gs-regel is-min"><span class="gs-nr">-</span><span class="gs-tekst">        som = som + p</span></div>
        <div class="gs-regel is-plus"><span class="gs-nr">+</span><span class="gs-tekst">        som = som + p + 1</span></div>
        <div class="gs-regel"><span class="gs-nr"> </span><span class="gs-tekst">    return som</span></div>
      </div>
      <div class="gs-uit" :class="{ 'is-kapot': kapot }">
        <span v-for="u in uitvoer[stand]" :key="u">{{ u }}</span>
        <b v-if="kapot">verwacht 10</b>
      </div>
    </div>
    <div class="gs-rechts">
      <div class="gs-kop">Geschiedenis</div>
      <div v-if="!zichtbaar.length" class="gs-leeg">nog leeg</div>
      <div v-for="(c, i) in zichtbaar" :key="c.id" class="gs-commit" :class="{ 'is-nu': i === 0, 'is-kijk': toonDiff && c.id === 'c3d5' }">
        <span class="gs-id">{{ c.id }}</span>
        <span class="gs-boodschap">{{ c.tekst }}</span>
      </div>
    </div>
    <p class="gs-zeg">{{ zinnen[stand] }}</p>
  </div>
</template>

<style>
.gs { display: grid; grid-template-columns: 1.05fr 1fr; gap: 6px 34px; margin-top: 2px; }
.gs-kop { font-size: 20px; font-weight: 900; color: var(--c-forest); margin-bottom: 6px; display: flex; gap: 12px; align-items: baseline; }
.gs-vlag { font-size: 16px; font-weight: 700; color: var(--c-ink); background: var(--c-sunflower); border-radius: var(--r-sm); padding: 0 8px; }
.gs-vlag.is-stil { background: var(--c-sage); }
.gs-code { font-family: var(--f-mono); font-size: 16px; line-height: 1.35; background: var(--c-track); border-radius: var(--r-sm); padding: 8px 6px; }
.gs-regel { display: flex; gap: 10px; padding: 0 6px; border-radius: 3px; min-height: 1.35em; white-space: pre; }
.gs-nr { color: var(--c-moss); width: 1.6em; text-align: right; flex: none; }
.gs-regel.is-nieuw { background: var(--c-sunflower); --c-moss: var(--c-ink); --c-muted: var(--c-ink); }
.gs-regel.is-plus { background: var(--c-sage); }
.gs-regel.is-min { background: var(--c-sunflower); --c-moss: var(--c-ink); --c-muted: var(--c-ink); }
.gs-uit { font-family: var(--f-mono); font-size: 16px; line-height: 1.3; background: var(--c-forest); color: var(--c-cream); border-radius: var(--r-sm); padding: 5px 12px; margin-top: 6px; display: flex; flex-direction: column; }
.gs-uit b { color: var(--c-sunflower); font-family: var(--f-sans); font-size: 18px; }
.gs-leeg { font-size: 20px; color: var(--c-moss); }
.gs-commit { display: flex; gap: 12px; align-items: baseline; padding: 7px 10px; margin-bottom: 6px; border-radius: var(--r-sm); box-shadow: inset 0 0 0 2px var(--c-sage); font-size: 19px; line-height: 1.2; }
.gs-commit.is-nu { box-shadow: inset 0 0 0 3px var(--c-forest); }
.gs-commit.is-kijk { background: var(--c-sunflower); --c-moss: var(--c-ink); --c-muted: var(--c-ink); box-shadow: none; }
.gs-id { font-family: var(--f-mono); font-size: 17px; font-weight: 700; color: var(--c-moss); flex: none; }
.slidev-layout p.gs-zeg { grid-column: 1 / -1; font-size: 22px; line-height: 1.3; margin: 4px 0 0; max-width: none; min-height: 1.4em; }

/* Telefoon: bestand boven geschiedenis; de code schuift binnen zijn paneel. */
@container dia (max-width: 700px) {
  .gs { grid-template-columns: minmax(0, 1fr); }
  .gs-code, .gs-uit { overflow-x: auto; }
  .gs-commit { flex-wrap: wrap; }
}
</style>
