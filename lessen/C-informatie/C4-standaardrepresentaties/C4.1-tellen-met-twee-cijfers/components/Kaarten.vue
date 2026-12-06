<script setup lang="ts">
/**
 * Binaire kaarten die de docent open en dicht klikt (interactief, hangt niet aan het kliknummer).
 * De kaarten hebben 1, 2, 4, 8 ... stippen. Rechts staat het totaal van de open kaarten.
 *
 *   <Kaarten :aantal="4" kaart-erbij toon-aantal />
 *
 * - `aantal`: aantal kaarten waarmee je begint (1 tot en met 8).
 * - `kaartErbij`: knop om links een kaart met dubbel zoveel stippen toe te voegen.
 * - `toonAantal`: toon hoeveel verschillende getallen je met deze kaarten kunt maken.
 * - `bits`: toon onder elke kaart een 1 (open) of 0 (dicht) en het binaire getal.
 */
import { computed, ref } from 'vue'
import KaartRij from './KaartRij.vue'

const props = withDefaults(defineProps<{
  aantal?: number
  kaartErbij?: boolean
  toonAantal?: boolean
  bits?: boolean
}>(), { aantal: 4, kaartErbij: false, toonAantal: false, bits: false })

const n = ref(props.aantal)
// Per macht van twee: open of dicht. Index 0 is de kaart met 1 stip.
const staat = ref<boolean[]>(Array(8).fill(false))

const waarden = computed(() => Array.from({ length: n.value }, (_, i) => 2 ** (n.value - 1 - i)))
const open = computed(() => waarden.value.map(w => staat.value[Math.log2(w)]))
const totaal = computed(() => waarden.value.reduce((som, w, i) => som + (open.value[i] ? w : 0), 0))
const bitreeks = computed(() => open.value.map(o => (o ? '1' : '0')))
const aantalGetallen = computed(() => 2 ** n.value)

function wissel(i: number) {
  const e = Math.log2(waarden.value[i])
  staat.value[e] = !staat.value[e]
}
function alleDicht() { staat.value = Array(8).fill(false) }
function erbij() { if (n.value < 8) n.value++ }
</script>

<template>
  <div class="ka">
    <div class="ka-rij">
      <KaartRij
        :waarden="waarden"
        :open="open"
        :bits="bits ? bitreeks : null"
        :klein="n > 5"
        :stippen="n <= 5"
        klikbaar
        @kies="wissel"
      />
      <div class="ka-som">
        <p class="ka-totaal">{{ totaal }}</p>
        <p class="les-bijschrift">som van de open kaarten</p>
        <p v-if="bits" class="ka-bin">{{ bitreeks.join('') }}</p>
        <p v-if="toonAantal" class="ka-aantal">{{ aantalGetallen }} getallen mogelijk: 0 tot en met {{ aantalGetallen - 1 }}</p>
      </div>
    </div>
    <div class="ka-knoppen">
      <button class="les-knop is-stil" @click.stop="alleDicht">Alles dicht</button>
      <button v-if="kaartErbij" class="les-knop" :disabled="n >= 8" @click.stop="erbij">Kaart erbij</button>
    </div>
  </div>
</template>

<style>
.ka { margin-top: 12px; }
.ka-som { display: flex; align-items: baseline; flex-wrap: wrap; column-gap: 28px; margin-top: 14px; }
.slidev-layout p.ka-totaal {
  font-size: 96px;
  font-weight: 900;
  line-height: 0.9;
  color: var(--c-forest);
  margin: 0;
  font-variant-numeric: tabular-nums;
}
.slidev-layout p.ka-bin { font-family: var(--f-mono); font-size: 40px; font-weight: 700; margin: 0; }
.slidev-layout p.ka-aantal { font-size: 24px; font-weight: 700; margin: 0; color: var(--c-moss); }
.ka-knoppen { display: flex; gap: 10px; margin-top: 16px; }
</style>
