<script setup lang="ts">
/**
 * Een verborgen risicoregel waar de klas tegenaan probeert. De docent bedient hem.
 * Modus "burger": je ziet alleen de uitkomst van je laatste aanvraag, zonder score en zonder geschiedenis.
 * Modus "onderzoeker": score en geschiedenis staan in beeld, je mag onbeperkt proberen.
 * De regel is een zuivere functie van de invoer. Het beeld hangt niet aan het kliknummer.
 * Alle gegevens zijn verzonnen (Gemeente Dorpsveld, kamerhuursubsidie).
 */
import { computed, ref } from 'vue'

type Aanvraag = { verhuizingen: number; wisselend: boolean; zuid: boolean; fout: boolean }
type Rij = Aanvraag & { score: number; controle: boolean; nr: number }

const GRENS = 50
function score(a: Aanvraag): number {
  return 10 * a.verhuizingen + (a.wisselend ? 20 : 0) + (a.zuid ? 25 : 0) + (a.fout ? 15 : 0)
}

const invoer = ref<Aanvraag>({ verhuizingen: 1, wisselend: false, zuid: false, fout: false })
const modus = ref<'burger' | 'onderzoeker'>('burger')
const toon = ref(false)
const geschiedenis = ref<Rij[]>([])
const teller = ref(0)

const laatste = computed(() => geschiedenis.value[0])
const zichtbaar = computed(() => geschiedenis.value.slice(0, 4))

function beoordeel() {
  const s = score(invoer.value)
  teller.value += 1
  geschiedenis.value = [{ ...invoer.value, score: s, controle: s >= GRENS, nr: teller.value }, ...geschiedenis.value]
}
function wis() {
  geschiedenis.value = []
  teller.value = 0
}
const ja = (b: boolean) => (b ? 'ja' : 'nee')
</script>

<template>
  <div class="pr">
    <div class="pr-bar">
      <button class="les-knop" :class="{ 'is-stil': modus !== 'burger' }" @click="modus = 'burger'">Burger</button>
      <button class="les-knop" :class="{ 'is-stil': modus !== 'onderzoeker' }" @click="modus = 'onderzoeker'">Onderzoeker</button>
      <button class="les-knop is-stil" @click="toon = !toon">{{ toon ? 'Verberg de regel' : 'Toon de regel' }}</button>
      <button class="les-knop is-stil" @click="wis">Wis</button>
    </div>

    <div class="pr-hoofd">
      <div class="pr-form">
        <div class="pr-rij"><span>Verhuizingen in 2 jaar</span>
          <button v-for="n in [0, 1, 2, 3]" :key="n" class="pr-k" :class="{ 'is-aan': invoer.verhuizingen === n }" @click="invoer.verhuizingen = n">{{ n }}</button>
        </div>
        <div class="pr-rij"><span>Inkomen</span>
          <button class="pr-k" :class="{ 'is-aan': !invoer.wisselend }" @click="invoer.wisselend = false">vast</button>
          <button class="pr-k" :class="{ 'is-aan': invoer.wisselend }" @click="invoer.wisselend = true">wisselend</button>
        </div>
        <div class="pr-rij"><span>Wijk</span>
          <button class="pr-k" :class="{ 'is-aan': !invoer.zuid }" @click="invoer.zuid = false">Noord</button>
          <button class="pr-k" :class="{ 'is-aan': invoer.zuid }" @click="invoer.zuid = true">Zuid</button>
        </div>
        <div class="pr-rij"><span>Eerder een fout verbeterd</span>
          <button class="pr-k" :class="{ 'is-aan': !invoer.fout }" @click="invoer.fout = false">nee</button>
          <button class="pr-k" :class="{ 'is-aan': invoer.fout }" @click="invoer.fout = true">ja</button>
        </div>
        <button class="les-knop pr-go" @click="beoordeel">Beoordeel deze aanvraag</button>
      </div>

      <div class="pr-uit" :class="{ 'is-controle': laatste?.controle, 'is-geen': laatste && !laatste.controle }">
        <template v-if="laatste">
          <b>{{ laatste.controle ? 'Extra controle' : 'Geen controle' }}</b>
          <i v-if="modus === 'onderzoeker'">score {{ laatste.score }} (grens {{ GRENS }})</i>
          <i v-else>Meer krijg je niet te zien.</i>
        </template>
        <template v-else><b>Nog niets beoordeeld</b></template>
      </div>
    </div>

    <table v-if="modus === 'onderzoeker' && zichtbaar.length" class="pr-tab">
      <thead><tr><th>#</th><th>verh.</th><th>inkomen</th><th>wijk</th><th>fout</th><th>score</th><th>uitkomst</th></tr></thead>
      <tbody>
        <tr v-for="r in zichtbaar" :key="r.nr">
          <td>{{ r.nr }}</td><td>{{ r.verhuizingen }}</td><td>{{ r.wisselend ? 'wisselend' : 'vast' }}</td>
          <td>{{ r.zuid ? 'Zuid' : 'Noord' }}</td><td>{{ ja(r.fout) }}</td><td>{{ r.score }}</td><td>{{ r.controle ? 'controle' : 'geen' }}</td>
        </tr>
      </tbody>
    </table>

    <div v-if="toon" class="pr-regel">
      Score = 10 per verhuizing + 20 bij wisselend inkomen + 25 in wijk Zuid + 15 bij eerdere fout. Vanaf {{ GRENS }}: controle.
    </div>
  </div>
</template>

<style>
.pr { display: flex; flex-direction: column; gap: 12px; margin-top: 4px; }
.pr-bar { display: flex; gap: 10px; }
.pr-bar .les-knop { font-size: 16px; padding: 4px 12px; }
.pr-hoofd { display: grid; grid-template-columns: 1fr 300px; gap: 20px; align-items: stretch; }
.pr-form { background: #F3EDDD; border-radius: var(--r-sm); padding: 10px 14px; display: flex; flex-direction: column; gap: 6px; }
.pr-rij { display: flex; align-items: center; gap: 8px; font-size: 19px; }
.pr-rij span { width: 230px; }
.pr-k { font-family: var(--f-sans); font-size: 17px; font-weight: 700; border: 2px solid var(--c-forest); background: transparent; color: var(--c-forest); border-radius: 6px; padding: 2px 12px; cursor: pointer; }
.pr-k.is-aan { background: var(--c-forest); color: var(--c-cream); }
.pr-go { margin-top: 4px; align-self: flex-start; }
.pr-uit { border-radius: var(--r-sm); border: 3px dashed var(--c-sage); display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; padding: 10px; color: var(--c-moss); }
.pr-uit b { font-size: 28px; font-weight: 900; line-height: 1.1; }
.pr-uit i { font-style: normal; font-size: 18px; margin-top: 4px; }
.pr-uit.is-controle { background: var(--c-forest); border: 3px solid var(--c-forest); color: var(--c-cream); }
.pr-uit.is-geen { background: transparent; border: 3px solid var(--c-forest); color: var(--c-forest); }
.pr-tab { font-size: 17px !important; margin-top: 0 !important; }
.pr-tab th, .pr-tab td { padding: 3px 18px 3px 0 !important; }
.pr-regel { font-size: 18px; background: var(--c-forest); color: var(--c-cream); border-radius: var(--r-sm); padding: 8px 14px; }
@container dia (max-width: 700px) {
.pr-bar { flex-wrap: wrap; }
.pr-bar .les-knop { min-height: 36px; }
.pr-hoofd { grid-template-columns: 1fr; }
.pr-rij { flex-wrap: wrap; }
.pr-rij span { width: 100%; }
.pr-k { min-height: 36px; min-width: 40px; }
.pr-go { min-height: 36px; }
.pr-tab { font-size: 16px !important; }
.pr-tab th, .pr-tab td { padding: 3px 8px 3px 0 !important; }
}
</style>
