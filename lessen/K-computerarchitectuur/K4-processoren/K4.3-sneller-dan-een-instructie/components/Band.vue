<script setup lang="ts">
/**
 * Tijdschema van een lopende band (pijplijn): rijen zijn instructies (of ladingen), kolommen zijn klokslagen.
 * Elke klik laat een klokslag erbij zien. Het beeld hangt alleen af van het kliknummer.
 *
 * scenario:
 *  - 'was'    4 ladingen was, drie stappen van een uur, tegelijk bezig: 6 uur (clicks: 6)
 *  - 'band'   4 instructies met ophalen, decoderen, uitvoeren: 6 klokslagen (clicks: 6)
 *  - 'sprong' LAAD 13, SPRING 4, daarna twee instructies die wegvallen, TEL 15, BEWAAR 12, STOP: 9 klokslagen (clicks: 9)
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ scenario?: 'was' | 'band' | 'sprong'; at?: number }>(), { scenario: 'band', at: 1 })

interface Rij { naam: string; start: number; weg?: number }
const SCENARIOS: Record<string, { rijen: Rij[]; klokken: number; fasen: string[]; eenheid: string; teksten: string[] }> = {
  was: {
    klokken: 6, eenheid: 'uur', fasen: ['Wassen', 'Drogen', 'Opvouwen'],
    rijen: [1, 2, 3, 4].map(i => ({ naam: `lading ${i}`, start: i })),
    teksten: [
      'Nog niets. Vier ladingen staan klaar.',
      'Uur 1: de wasmachine draait lading 1.',
      'Uur 2: lading 1 gaat in de droger, lading 2 in de wasmachine.',
      'Uur 3: nu zijn drie ladingen tegelijk bezig.',
      'Uur 4: lading 1 is klaar, de band is vol.',
      'Uur 5: de wasmachine is al leeg.',
      'Uur 6: alle vier klaar. Achter elkaar duurde het 12 uur.',
    ],
  },
  band: {
    klokken: 6, eenheid: 'klokslag', fasen: ['Ophalen', 'Decoderen', 'Uitvoeren'],
    rijen: ['LAAD 13', 'TEL 15', 'BEWAAR 12', 'STOP'].map((naam, i) => ({ naam, start: i + 1 })),
    teksten: [
      'Nog niets opgehaald.',
      'Klokslag 1: instructie 1 wordt opgehaald.',
      'Klokslag 2: instructie 1 wordt gedecodeerd, instructie 2 wordt opgehaald.',
      'Klokslag 3: drie instructies tegelijk, elk in een andere stap.',
      'Klokslag 4: instructie 1 is klaar, instructie 4 wordt opgehaald.',
      'Klokslag 5: de laatste twee instructies.',
      'Klokslag 6: klaar na 6 klokslagen. Zonder overlap waren het er 12.',
    ],
  },
  sprong: {
    klokken: 9, eenheid: 'klokslag', fasen: ['Ophalen', 'Decoderen', 'Uitvoeren'],
    rijen: [
      { naam: 'cel 0  LAAD 13', start: 1 },
      { naam: 'cel 1  SPRING 4', start: 2 },
      { naam: 'cel 2  AFTREK 14', start: 3, weg: 2 },
      { naam: 'cel 3  BEWAAR 13', start: 4, weg: 1 },
      { naam: 'cel 4  TEL 15', start: 5 },
      { naam: 'cel 5  BEWAAR 12', start: 6 },
      { naam: 'cel 6  STOP', start: 7 },
    ],
    teksten: [
      'Nog niets opgehaald.',
      'Klokslag 1: cel 0 wordt opgehaald.',
      'Klokslag 2: cel 0 wordt gedecodeerd, cel 1 (SPRING 4) wordt opgehaald.',
      'Klokslag 3: SPRING 4 wordt gedecodeerd. De machine weet nog niet dat hij springt en haalt cel 2 op.',
      'Klokslag 4: SPRING 4 wordt uitgevoerd, de teller wordt 4. Cel 2 en 3 zijn al in de band: ze gaan weg.',
      'Klokslag 5: nu pas haalt de machine cel 4 op. Dat kost twee klokslagen.',
      'Klokslag 6: daarna loopt de band weer vol.',
      'Klokslag 7: cel 6 (STOP) wordt opgehaald.',
      'Klokslag 8: STOP wordt gedecodeerd.',
      'Klokslag 9: STOP wordt uitgevoerd. Klaar na 9 klokslagen.',
    ],
  },
}

const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const naamBreed = computed(() => (breedte.value < 700 ? 160 : 210))
const { $clicks } = useSlideContext()
const sc = computed(() => SCENARIOS[props.scenario])
const klok = computed(() => Math.min(sc.value.klokken, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const kolommen = computed(() => Array.from({ length: sc.value.klokken }, (_, i) => i + 1))
/** Stap (0, 1, 2) van rij r in klokslag k, of -1 als de rij dan niets doet. */
const stap = (r: Rij, k: number) => {
  const s = k - r.start
  if (s < 0 || s > 2) return -1
  if (r.weg !== undefined && s >= r.weg) return -1
  return s
}
const stapKlasse = (r: Rij, k: number) => {
  if (k > klok.value) return ''
  const s = stap(r, k)
  if (s < 0) return ''
  const weg = r.weg !== undefined && klok.value >= 4 && props.scenario === 'sprong'
  return `is-s${s}${weg ? ' is-weg' : ''}`
}
const letter = (r: Rij, k: number) => {
  const s = stap(r, k)
  return s < 0 || k > klok.value ? '' : sc.value.fasen[s][0]
}
</script>

<template>
  <div class="bd">
    <div class="bd-raster" :style="{ gridTemplateColumns: `${naamBreed}px repeat(${sc.klokken}, 1fr)` }">
      <div class="bd-kop" />
      <div v-for="k in kolommen" :key="k" class="bd-kop" :class="{ 'is-nu': k === klok }">{{ k }}</div>
      <template v-for="r in sc.rijen" :key="r.naam">
        <div class="bd-naam">{{ r.naam }}</div>
        <div v-for="k in kolommen" :key="k" class="bd-cel" :class="stapKlasse(r, k)">{{ letter(r, k) }}</div>
      </template>
    </div>
    <div class="bd-legenda">
      <span v-for="(f, i) in sc.fasen" :key="f"><i :class="`is-s${i}`" />{{ f }}</span>
      <span v-if="scenario === 'sprong'"><i class="is-weg" />weg</span>
      <span class="bd-eenheid">kolom = {{ sc.eenheid }}</span>
    </div>
    <p class="bd-tekst">{{ sc.teksten[klok] }}</p>
  </div>
</template>

<style>
.bd { width: 848px; margin-top: 2px; }
.bd-raster { display: grid; gap: 4px; align-items: center; }
.bd-kop { text-align: center; font-weight: 700; font-size: 20px; color: var(--c-moss); border-bottom: 3px solid transparent; }
.bd-kop.is-nu { color: var(--c-forest); border-bottom-color: var(--c-sunflower); }
.bd-naam { font-family: var(--f-mono); font-size: 19px; font-weight: 700; white-space: nowrap; }
.bd-cel { height: 34px; border-radius: var(--r-sm); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 20px; box-shadow: inset 0 0 0 1px var(--c-sage); transition: background-color 0.3s ease; }
.bd-cel.is-s0, .bd-legenda i.is-s0 { background: var(--c-sage); color: var(--c-ink); box-shadow: none; }
.bd-cel.is-s1, .bd-legenda i.is-s1 { background: var(--c-moss); color: var(--c-cream); box-shadow: none; }
.bd-cel.is-s2, .bd-legenda i.is-s2 { background: var(--c-forest); color: var(--c-cream); box-shadow: none; }
.bd-cel.is-weg, .bd-legenda i.is-weg { background: transparent; color: var(--c-forest); box-shadow: inset 0 0 0 3px var(--c-sunflower); }
.bd-legenda { display: flex; gap: 22px; margin-top: 10px; font-size: 18px; color: var(--c-moss); align-items: center; }
.bd-legenda i { display: inline-block; width: 22px; height: 22px; border-radius: 4px; vertical-align: middle; margin-right: 6px; }
.bd-eenheid { margin-left: auto; }
.slidev-layout p.bd-tekst { font-size: var(--t-body); margin-top: 8px; min-height: 2.8em; }
@container dia (max-width: 700px) {
  .bd { width: 100%; }
  .bd-naam { font-size: 16px; }
  .bd-raster { gap: 3px; }
  .bd-legenda { flex-wrap: wrap; gap: 6px 16px; }
  .bd-eenheid { margin-left: 0; }
}
</style>
