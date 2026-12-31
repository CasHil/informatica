<script setup lang="ts">
/**
 * De zwarte doos: een sorteerprogramma met een verstopte fout. De klas bedenkt lijsten,
 * de docent typt ze in. Elke rij toont de lijst, wat eruit hoort te komen (verwacht) en wat
 * eruit kwam (gekregen). Het programma plaatst elk getal op de plek "aantal kleinere getallen":
 * dat klopt zolang alle getallen verschillend zijn. Bij dubbele getallen krijgen twee getallen
 * dezelfde plek en blijft een plek leeg (0).
 *
 * Interactief, hangt niet aan het kliknummer: bedien hem in het venster dat de klas ziet.
 * Ga je van de slide af en weer terug, dan zijn de tests gewist.
 */
import { computed, ref } from 'vue'

interface Rij { lijst: number[]; verwacht: number[]; gekregen: number[]; klopt: boolean }

const invoer = ref('')
const rijen = ref<Rij[]>([])
const melding = ref('')

/** Het verstopte programma. */
function doos(lijst: number[]): number[] {
  const uitkomst = Array.from({ length: lijst.length }, () => 0)
  for (const getal of lijst) {
    let plek = 0
    for (const ander of lijst) if (ander < getal) plek++
    uitkomst[plek] = getal
  }
  return uitkomst
}

function toon(l: number[]) {
  return `[${l.join(', ')}]`
}

function test() {
  const delen = invoer.value.split(/[\s,;]+/).filter(d => d !== '')
  const lijst = delen.map(Number)
  if (lijst.length > 8 || lijst.some(g => !Number.isInteger(g) || g < 1 || g > 99)) {
    melding.value = 'Alleen hele getallen van 1 tot en met 99, hoogstens 8 getallen.'
    return
  }
  melding.value = ''
  const verwacht = lijst.toSorted((a, b) => a - b)
  const gekregen = doos(lijst)
  const klopt = verwacht.join() === gekregen.join()
  rijen.value = [{ lijst, verwacht, gekregen, klopt }, ...rijen.value].slice(0, 7)
  invoer.value = ''
  teller.value++
}

const teller = ref(0)
const geslaagd = computed(() => rijen.value.filter(r => r.klopt).length)
const gevallen = computed(() => rijen.value.some(r => !r.klopt))
function opnieuw() {
  rijen.value = []
  teller.value = 0
  melding.value = ''
}
</script>

<template>
  <div class="zd">
    <div class="zd-invoer">
      <input
        v-model="invoer"
        class="zd-veld"
        placeholder="bijvoorbeeld 5 2 8 1"
        @keydown.stop
        @keyup.stop.enter="test"
        @click.stop
      >
      <button class="les-knop" @click.stop="test">Test deze lijst</button>
      <button class="les-knop is-stil" @click.stop="opnieuw">Opnieuw</button>
    </div>
    <p v-if="melding" class="zd-melding">{{ melding }}</p>
    <table class="zd-tabel">
      <thead>
        <tr><th>invoer</th><th>verwacht</th><th>gekregen</th><th>klopt?</th></tr>
      </thead>
      <tbody>
        <tr v-if="!rijen.length"><td colspan="4" class="zd-leeg">Nog geen test. Jullie kiezen de lijst.</td></tr>
        <tr v-for="(r, i) in rijen" :key="teller - i" :class="r.klopt ? 'is-goed' : 'is-fout'">
          <td>{{ toon(r.lijst) }}</td>
          <td>{{ toon(r.verwacht) }}</td>
          <td>{{ toon(r.gekregen) }}</td>
          <td class="zd-uitslag">{{ r.klopt ? 'ja' : 'nee' }}</td>
        </tr>
      </tbody>
    </table>
    <p class="les-bijschrift">
      Geslaagd: <strong>{{ geslaagd }}</strong>
      <span v-if="gevallen"> &nbsp; Het programma klopt niet.</span>
    </p>
  </div>
</template>

<style>
.zd { margin-top: 4px; }
.zd-invoer { display: flex; gap: 12px; align-items: center; }
.zd-veld {
  font-family: var(--f-mono);
  font-size: 24px;
  width: 360px;
  padding: 6px 12px;
  border: 0;
  border-radius: var(--r-sm);
  background: var(--c-track);
  color: var(--c-ink);
  box-shadow: inset 0 0 0 2px var(--c-sage);
}
.zd-veld:focus { outline: none; box-shadow: inset 0 0 0 3px var(--c-forest); }
.zd-melding { font-size: var(--t-caption); color: var(--c-moss); margin: 8px 0 0; }
.slidev-layout table.zd-tabel { margin-top: 14px; font-size: 22px; width: 100%; }
.zd-tabel td, .zd-tabel th { font-family: var(--f-mono); padding: 6px 16px 6px 8px; }
.zd-tabel th { font-family: var(--f-sans); }
.zd-tabel tr.is-goed td { background: transparent; }
.zd-tabel tr.is-fout td { background: var(--c-sunflower); --c-moss: var(--c-ink); --c-muted: var(--c-ink); color: var(--c-ink); font-weight: 700; }
.zd-tabel tr.is-fout td:first-child { border-radius: var(--r-sm) 0 0 var(--r-sm); }
.zd-tabel tr.is-fout td:last-child { border-radius: 0 var(--r-sm) var(--r-sm) 0; }
.zd-uitslag { font-family: var(--f-sans) !important; }
.zd-leeg { color: var(--c-moss); font-family: var(--f-sans) !important; }
@container dia (max-width: 700px) {
  .zd-invoer { flex-wrap: wrap; }
  .zd-veld { width: 100%; box-sizing: border-box; }
  .zd-invoer .les-knop { min-height: 40px; }
  .slidev-layout table.zd-tabel { font-size: 18px; }
  .zd-tabel td, .zd-tabel th { padding: 6px 6px 6px 4px; }
}
</style>
