<script setup lang="ts">
/**
 * Ontdekopdracht: een functie oordeel(cijfer) met een verstopte fout, en een getallenlijn
 * van 0 tot en met 11. De klas zegt welk cijfer getest moet worden; de docent klikt het aan.
 * Onder de lijn staat wat de functie teruggeeft en wat de eis zegt. De teller laat zien
 * hoeveel tests nodig waren. Elke versie heeft de fout op een andere plek.
 * Deze demo hangt niet aan het kliknummer: bedien hem in het venster dat de klas ziet.
 *
 *   <Grenslijn />                 begint met versie A
 *   <Grenslijn :start="1" />      begint met versie B
 */
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{ start?: number }>(), { start: 0 })

/** Wat de eis zegt. */
function eis(c: number) {
  if (c < 1 || c > 10) return 'ongeldig'
  return c >= 5.5 ? 'voldoende' : 'onvoldoende'
}
/** Drie versies van de functie, elk met één fout. */
const VERSIES = [
  { naam: 'A', f: (c: number) => (c < 1 || c > 10 ? 'ongeldig' : c > 5.5 ? 'voldoende' : 'onvoldoende') },
  { naam: 'B', f: (c: number) => (c < 1 || c >= 10 ? 'ongeldig' : c >= 5.5 ? 'voldoende' : 'onvoldoende') },
  { naam: 'C', f: (c: number) => (c > 10 ? 'ongeldig' : c >= 5.5 ? 'voldoende' : 'onvoldoende') },
]
const waarden = Array.from({ length: 23 }, (_, i) => i / 2)

const versie = ref(props.start)
const getest = ref<number[]>([])
const laatste = ref<number | null>(null)
const grenzen = ref(false)

function test(c: number) {
  if (!getest.value.includes(c)) getest.value = [...getest.value, c]
  laatste.value = c
}
function kies(i: number) {
  versie.value = i
  wis()
}
function wis() {
  getest.value = []
  laatste.value = null
}
function gekregen(c: number) { return VERSIES[versie.value].f(c) }
function klopt(c: number) { return gekregen(c) === eis(c) }
function nl(c: number) { return String(c).replace('.', ',') }
const fouten = computed(() => getest.value.filter(c => !klopt(c)).length)
</script>

<template>
  <div class="gl">
    <div class="gl-kop">
      <span class="gl-versies">
        Versie
        <button
          v-for="(v, i) in VERSIES"
          :key="v.naam"
          class="les-knop"
          :class="{ 'is-stil': versie !== i }"
          @click.stop="kies(i)"
        >{{ v.naam }}</button>
      </span>
      <span class="gl-teller">
        <strong>{{ getest.length }}</strong> {{ getest.length === 1 ? 'test' : 'tests' }},
        <strong>{{ fouten }}</strong> {{ fouten === 1 ? 'fout' : 'fouten' }} gevonden
      </span>
    </div>
    <div class="gl-schuif">
    <div class="gl-lijn" :class="{ 'met-grenzen': grenzen }">
      <button
        v-for="c in waarden"
        :key="c"
        class="gl-punt"
        :class="{
          'is-getest': getest.includes(c),
          'is-fout': getest.includes(c) && !klopt(c),
          'is-nu': laatste === c,
          [`zone-${eis(c)}`]: true,
        }"
        :aria-label="`test ${nl(c)}`"
        @click.stop="test(c)"
      >
        <span class="gl-stip">{{ getest.includes(c) ? (klopt(c) ? '✓' : '✗') : '' }}</span>
        <span class="gl-getal" :class="{ 'is-heel': Number.isInteger(c) }">{{ nl(c) }}</span>
      </button>
    </div>
    <div class="gl-zones" :class="{ 'is-aan': grenzen }">
      <span style="flex: 2">ongeldig</span>
      <span style="flex: 9">onvoldoende</span>
      <span style="flex: 10">voldoende</span>
      <span style="flex: 2">ongeldig</span>
    </div>
    </div>
    <div class="gl-uitslag">
      <template v-if="laatste !== null">
        <code>oordeel({{ laatste }})</code>
        <span>verwacht <b>{{ eis(laatste) }}</b></span>
        <span>gekregen <b :class="{ 'is-fout': !klopt(laatste) }">{{ gekregen(laatste) }}</b></span>
        <span class="gl-oordeel" :class="{ 'is-fout': !klopt(laatste) }">{{ klopt(laatste) ? 'klopt' : 'klopt niet' }}</span>
      </template>
      <span v-else class="gl-leeg">Welk cijfer wil je testen?</span>
    </div>
    <div class="gl-knoppen">
      <button class="les-knop is-stil" @click.stop="grenzen = !grenzen">{{ grenzen ? 'Verberg de grenzen' : 'Toon de grenzen' }}</button>
      <button class="les-knop is-stil" @click.stop="wis">Wis de tests</button>
    </div>
  </div>
</template>

<style>
.gl { margin-top: 10px; }
.gl-kop { display: flex; justify-content: space-between; align-items: center; font-size: 22px; }
.gl-versies { display: flex; align-items: center; gap: 8px; }
.gl-teller strong { font-weight: 900; color: var(--c-forest); }
.gl-lijn { display: flex; margin-top: 18px; }
.gl-punt {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 0;
  background: none;
  border: 0;
  border-top: 4px solid var(--c-forest);
  cursor: pointer;
  font-family: var(--f-sans);
  transition: border-color 0.3s ease;
}
.gl-lijn.met-grenzen .gl-punt.zone-ongeldig { border-top-color: var(--c-sage); }
.gl-lijn.met-grenzen .gl-punt.zone-onvoldoende { border-top-color: var(--c-moss); }
.gl-stip {
  width: 28px;
  height: 28px;
  margin-top: 8px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 17px;
  font-weight: 900;
  color: var(--c-forest);
  box-shadow: inset 0 0 0 2px var(--c-sage);
  transition: background-color 0.25s ease, transform 0.25s ease;
}
.gl-punt:hover .gl-stip { box-shadow: inset 0 0 0 2px var(--c-forest); }
.gl-punt.is-getest .gl-stip { background: var(--c-sage); box-shadow: none; }
.gl-punt.is-fout .gl-stip { background: var(--c-sunflower); color: var(--c-ink); transform: scale(1.25); }
.gl-punt.is-nu .gl-stip { box-shadow: 0 0 0 3px var(--c-forest); }
.gl-getal { font-size: 13px; color: var(--c-moss); }
.gl-getal.is-heel { font-size: 18px; font-weight: 700; color: var(--c-ink); }
.gl-zones {
  display: flex;
  margin-top: 6px;
  font-size: 16px;
  font-weight: 700;
  color: var(--c-moss);
  opacity: 0;
  transition: opacity 0.3s ease;
}
.gl-zones.is-aan { opacity: 1; }
.gl-zones > span { text-align: center; box-shadow: inset 2px 0 0 var(--c-sage), inset -2px 0 0 var(--c-sage); }
.gl-uitslag {
  display: flex;
  align-items: baseline;
  gap: 26px;
  margin-top: 16px;
  min-height: 44px;
  font-size: 24px;
}
.slidev-layout .gl-uitslag code { font-family: var(--f-mono); font-size: 24px; font-weight: 700; background: none; padding: 0; }
.gl-uitslag b.is-fout { background: var(--c-sunflower); border-radius: var(--r-sm); padding: 0 0.2em; }
.gl-oordeel { font-weight: 900; color: var(--c-forest); }
.gl-leeg { color: var(--c-moss); }
.gl-knoppen { display: flex; gap: 10px; margin-top: 12px; }
</style>

<style>
/* Telefoon: de lijn met 23 punten schuift binnen zichzelf; elk punt is minstens 36px breed. */
@container dia (max-width: 700px) {
  .gl-schuif { overflow-x: auto; padding-bottom: 4px; }
  .gl-lijn, .gl-zones { min-width: 828px; }
  .gl-punt { min-width: 36px; }
  .gl-getal { font-size: 16px; }
  .gl .les-knop { min-width: 44px; min-height: 44px; font-size: 18px; padding: 6px 12px; }
  .gl-kop { flex-wrap: wrap; gap: 8px 16px; font-size: 20px; }
  .gl-uitslag { flex-wrap: wrap; gap: 4px 18px; font-size: 20px; }
  .slidev-layout .gl-uitslag code { font-size: 20px; }
  .gl-knoppen { flex-wrap: wrap; }
}
</style>
