<script setup lang="ts">
/**
 * Een tupel naast een rij: wat de ene wel en de andere niet kan. Links een plek op aarde als
 * tupel (breedtegraad en lengtegraad), rechts de temperaturen van een week als rij. Eén klik per
 * stap: de volgorde van een tupel hoort bij de betekenis, een rij heeft veel waarden van
 * hetzelfde soort en mag groeien, een tupel heeft een vaste lengte.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <TupelDoos />        zet `clicks: 4` op de slide (geen instellingen: de getallen staan vast)
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })

/** Amsterdam, en vijf temperaturen van een week. */
const BREEDTE = 52.37
const LENGTE = 4.89
const TEMPERATUREN = [18, 21, 19, 23, 20]
const komma = (x: number) => String(x).replace('.', ',')

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 4))

/** Stap 1 en verder: de twee waarden staan in omgekeerde volgorde. */
const omgewisseld = computed(() => stap.value === 1)
const tupel = computed(() => (omgewisseld.value ? [LENGTE, BREEDTE] : [BREEDTE, LENGTE]))
const namen = ['breedtegraad', 'lengtegraad']

/** De rij krijgt in stap 3 een getal erbij: de gemiddelde temperatuur op een nieuwe dag. */
const rij = computed(() => (stap.value >= 3 ? [...TEMPERATUREN, 22] : TEMPERATUREN))
const toonRij = computed(() => stap.value >= 2)

const tupelCode = computed(() => `plek = (${tupel.value[0]}, ${tupel.value[1]})`)

const zeg = computed(() => {
  switch (stap.value) {
    case 0: return `Een plek op aarde (Amsterdam): eerst de breedtegraad, dan de lengtegraad. Twee waarden die bij elkaar horen, in een vaste volgorde. Zo'n groepje heet een tupel.`
    case 1: return `Staan ze omgekeerd, dan lees je ${komma(LENGTE)} als breedtegraad en ${komma(BREEDTE)} als lengtegraad. Dat is een andere plek: ${komma(LENGTE)} graden noorderbreedte en ${komma(BREEDTE)} graden oosterlengte ligt in de Indische Oceaan. De plek van een waarde is hier deel van de betekenis.`
    case 2: return `Een rij is anders: de temperatuur van vijf dagen. Alle waarden zijn van hetzelfde soort. De plek in de rij (de index) zegt alleen welke dag het is.`
    case 3: return `Bij een rij mag er een waarde bij: er komt een dag bij, dus de rij wordt zes lang. Een rij is bedoeld om te groeien.`
    default: return `Een tupel groeit niet. \`append\` bestaat er niet voor, en een waarde veranderen kan ook niet. Een tupel is een vaste groep.`
  }
})
const zegStukken = computed(() => zeg.value.split('`').map((t, i) => ({ t, code: i % 2 === 1 })))
</script>

<template>
  <div class="td">
    <section class="td-vak">
      <h4 class="td-kop">Een tupel</h4>
      <div class="td-cellen">
        <div v-for="(w, i) in tupel" :key="i" class="td-cel td-cel-tupel">
          <div class="td-waarde">{{ w }}</div>
          <div class="td-naam">{{ namen[i] }}</div>
        </div>
      </div>
      <code class="td-code">{{ tupelCode }}</code>
      <div v-if="stap === 4" class="td-fout">plek.append(7)<br>AttributeError: 'tuple' object has no attribute 'append'</div>
    </section>

    <section v-if="toonRij" class="td-vak">
      <h4 class="td-kop">Een rij</h4>
      <div class="td-cellen">
        <div v-for="(w, i) in rij" :key="i" class="td-cel" :class="{ 'is-nieuw': stap === 3 && i === rij.length - 1 }">
          <div class="td-waarde">{{ w }}</div>
          <div class="td-naam">{{ i }}</div>
        </div>
      </div>
      <code class="td-code">temperaturen = [{{ rij.join(', ') }}]</code>
      <code v-if="stap === 3" class="td-code">temperaturen.append(22)</code>
    </section>

    <p class="td-zeg"><template v-for="(s, i) in zegStukken" :key="i"><code v-if="s.code">{{ s.t }}</code><template v-else>{{ s.t }}</template></template></p>
  </div>
</template>

<style>
.td { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr); gap: 8px 30px; align-items: start; margin-top: 4px; }
.td-kop { margin: 0 0 8px; font-size: 20px; font-weight: 800; color: var(--c-forest); }
.td-cellen { display: flex; gap: 6px; margin-bottom: 8px; flex-wrap: wrap; }
.td-cel { text-align: center; min-width: 62px; }
.td-cel-tupel { min-width: 120px; }
.td-waarde {
  font-family: var(--f-mono);
  font-size: 24px;
  font-weight: 700;
  padding: 10px 8px;
  background: var(--c-sage);
  border-radius: var(--r-sm);
  border: 3px solid transparent;
}
.td-cel-tupel .td-waarde { background: var(--c-sunflower); border-color: var(--c-ink); }
.td-cel.is-nieuw .td-waarde { background: var(--c-forest); color: var(--c-cream); }
.td-naam { font-size: 14px; color: var(--c-moss); margin-top: 2px; }
.slidev-layout .td-code { display: block; font-family: var(--f-mono); font-size: 16px !important; margin-top: 4px; white-space: pre-wrap; }
.td-fout {
  display: block;
  font-family: var(--f-mono);
  font-size: 15px;
  margin-top: 8px;
  padding: 8px 10px;
  background: var(--c-ink);
  color: var(--c-sunflower);
  border-radius: var(--r-sm);
}
.slidev-layout p.td-zeg { grid-column: 1 / -1; font-size: 21px; line-height: 1.3; min-height: 3.9em; margin: 8px 0 0; max-width: none; }
.td-zeg code { font-family: var(--f-mono); font-size: 0.9em; }
@container dia (max-width: 700px) {
  .td { grid-template-columns: minmax(0, 1fr); }
  .td-naam { font-size: 16px; }
  .td-fout { font-size: 16px; overflow-x: auto; }
  .td-cel { min-width: 52px; }
  .td-waarde { font-size: 22px; padding: 10px 4px; }
}
</style>
