<script setup lang="ts">
/**
 * Een dictionary als rij laatjes: op elk laatje staat de sleutel, erin zit de waarde.
 * Boven de laatjes staat de code van deze stap, eronder de uitvoer en de gedachte
 * van de docent. Het beeld hangt alleen af van het kliknummer.
 *
 * In de slide:
 *
 *   <script setup>
 *   const stappen = [
 *     { code: 'cijfers = {"Sam": 6.5, "Noor": 8.0}', paren: [['Sam', '6.5'], ['Noor', '8.0']], zeg: '...' },
 *     { code: 'print(cijfers["Noor"])', zoek: 'Noor', zeg: 'Ik zoek het laatje Noor.' },
 *     { zoek: 'Noor', uit: '8.0', zeg: 'Daar zit 8.0 in.' },
 *   ]
 *   <\/script>
 *
 *   <Ladekast naam="cijfers" :stappen="stappen" />
 *
 * Klik 0 toont de eerste stap. Zet `clicks:` op het aantal stappen min 1.
 * - `code`: de code bij deze stap (één of meer regels). Blijft staan tot een stap nieuwe code geeft.
 * - `regel`: de regel van de code die nu draait (vanaf 1), als de code meer regels heeft.
 * - `paren`: de hele inhoud na deze stap, als lijst van [sleutel, waarde]. Blijft staan tot een stap nieuwe paren geeft.
 *   Tekst als sleutel krijgt vanzelf aanhalingstekens; een waarde schrijf je zoals Python hem toont.
 * - `zoek`: de sleutel waar Python nu naar zoekt. Bestaat hij, dan licht het laatje op. Bestaat hij niet,
 *   dan verschijnt rechts een leeg laatje met een vraagteken.
 * - `nieuw`: de sleutel waarvan de waarde in deze stap is veranderd of toegevoegd (geel).
 * - `uit`: tekst die in deze stap op het scherm komt. `fout`: een foutmelding in deze stap.
 * - `wis`: maak het scherm in deze stap eerst leeg (er begint een nieuw programma).
 * - `zeg`: de gedachte die de docent hardop uitspreekt.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Stap {
  code?: string
  regel?: number
  paren?: [string, string][]
  zoek?: string
  nieuw?: string
  uit?: string
  fout?: string
  /** Begin in deze stap met een leeg scherm (een nieuw programma). */
  wis?: boolean
  zeg?: string
}

const props = withDefaults(defineProps<{
  stappen: Stap[]
  /** Naam van de variabele, staat voor de laatjes. */
  naam?: string
  at?: number
}>(), { naam: 'cijfers', at: 1 })

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.stappen.length - 1))
const nu = computed(() => props.stappen[stap.value])
const tot = computed(() => props.stappen.slice(0, stap.value + 1))

function laatste<K extends keyof Stap>(veld: K): Stap[K] | undefined {
  for (let i = stap.value; i >= 0; i--) {
    if (props.stappen[i][veld] !== undefined) return props.stappen[i][veld]
  }
  return undefined
}
const code = computed(() => (laatste('code') ?? '').split('\n'))
const paren = computed(() => laatste('paren') ?? [])
/** Het grootste aantal laatjes dat ooit voorkomt (plus één voor het vraagteken): de breedte verspringt niet. */
const kolommen = computed(() => {
  let n = 1
  for (const s of props.stappen) n = Math.max(n, s.paren?.length ?? 0)
  const mist = props.stappen.some(s => s.zoek !== undefined)
  return Math.max(n + (mist ? 1 : 0), 5)
})
const bestaat = computed(() => paren.value.some(p => p[0] === nu.value.zoek))
const uitvoer = computed(() => {
  let uit: { tekst: string; fout: boolean; nieuw: boolean }[] = []
  tot.value.forEach((s, i) => {
    if (s.wis) uit = []
    const nieuw = i === stap.value
    if (s.uit !== undefined) uit.push({ tekst: s.uit, fout: false, nieuw })
    if (s.fout !== undefined) uit.push({ tekst: s.fout, fout: true, nieuw })
  })
  return uit
})
</script>

<template>
  <div class="lk">
    <div class="lk-code">
      <div v-for="(r, i) in code" :key="i" class="lk-regel" :class="{ 'is-nu': code.length > 1 && nu.regel === i + 1 }">{{ r || '\u00a0' }}</div>
    </div>
    <div class="lk-kast">
      <span class="lk-var">{{ naam }}</span>
      <div class="lk-laden" :style="{ gridTemplateColumns: `repeat(${kolommen}, minmax(0, 1fr))` }">
        <div
          v-for="p in paren"
          :key="p[0]"
          class="lk-la"
          :class="{ 'is-zoek': nu.zoek === p[0], 'is-nieuw': nu.nieuw === p[0] }"
        >
          <span class="lk-sleutel">"{{ p[0] }}"</span>
          <span class="lk-waarde">{{ p[1] }}</span>
        </div>
        <div v-if="nu.zoek !== undefined && !bestaat" class="lk-la is-mis">
          <span class="lk-sleutel">"{{ nu.zoek }}"</span>
          <span class="lk-waarde">?</span>
        </div>
      </div>
    </div>
    <div class="lk-scherm">
      <div v-for="(u, i) in uitvoer" :key="i" class="lk-uit" :class="{ 'is-fout': u.fout, 'is-nieuw': u.nieuw }">{{ u.tekst }}</div>
      <div v-if="!uitvoer.length" class="lk-uit">&nbsp;</div>
    </div>
    <p class="lk-zeg">{{ nu.zeg ?? '\u00a0' }}</p>
  </div>
</template>

<style>
.lk { display: flex; flex-direction: column; gap: 12px; margin-top: 4px; }
.lk-code {
  font-family: var(--f-mono);
  font-size: 20px;
  line-height: 1.45;
  background: #EDE5D0;
  border-radius: var(--r-sm);
  padding: 9px 0;
  min-height: 48px;
}
.lk-regel {
  white-space: pre;
  padding: 0 16px 0 14px;
  border-left: 5px solid transparent;
  transition: background-color 0.25s ease, border-color 0.25s ease;
}
.lk-regel.is-nu { background: var(--c-sage); border-left-color: var(--c-forest); }
.lk-kast { display: grid; grid-template-columns: 104px 1fr; align-items: end; margin-top: 8px; }
.lk-var { font-family: var(--f-mono); font-size: 20px; font-weight: 700; color: var(--c-forest); padding-bottom: 16px; }
.lk-laden { display: grid; gap: 10px; }
.lk-la { display: flex; flex-direction: column; transition: transform 0.3s ease, opacity 0.3s ease; }
.lk-sleutel {
  font-family: var(--f-mono);
  font-size: 19px;
  font-weight: 700;
  text-align: center;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm) var(--r-sm) 0 0;
  padding: 5px 0;
  transition: background-color 0.3s ease, color 0.3s ease;
}
.lk-waarde {
  font-family: var(--f-mono);
  font-size: 26px;
  font-weight: 700;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sage);
  color: var(--c-ink);
  border-radius: 0 0 var(--r-sm) var(--r-sm);
  transition: background-color 0.35s ease;
}
.lk-la.is-zoek { transform: translateY(-6px); }
.lk-la.is-zoek .lk-sleutel { background: var(--c-sunflower); color: var(--c-ink); }
.lk-la.is-nieuw .lk-waarde { background: var(--c-sunflower); }
.lk-la.is-mis .lk-sleutel { background: transparent; color: var(--c-forest); box-shadow: inset 0 0 0 2px var(--c-forest); }
.lk-la.is-mis .lk-waarde { background: transparent; color: var(--c-moss); box-shadow: inset 0 0 0 2px var(--c-sage); }
.lk-scherm {
  font-family: var(--f-mono);
  font-size: 20px;
  line-height: 1.45;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm);
  padding: 8px 14px;
  min-height: 46px;
  white-space: pre-wrap;
}
.lk-uit.is-nieuw { font-weight: 700; }
.lk-uit.is-fout { color: var(--c-sunflower); }
.slidev-layout p.lk-zeg { font-size: 24px; line-height: 1.3; min-height: 2.6em; margin: 0; max-width: none; }
@container dia (max-width: 700px) {
  .lk-code { overflow-x: auto; font-size: 18px; }
  .lk-kast { grid-template-columns: minmax(0, 1fr); }
  .lk-var { padding-bottom: 6px; }
  .lk-laden { grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)) !important; }
  .lk-sleutel { font-size: 18px; }
  .lk-scherm { font-size: 18px; }
}
</style>
