<script setup lang="ts">
/**
 * De drie tekeningen van les H3.1 (Sam, Noor, Utrecht en Rijnoord), allemaal met dezelfde knopen en plekken.
 *  soort="opbouw": één klik per feit, namen als knopen (slide 7)
 *  soort="fout":   alle feiten met namen; klik 1 laat zien dat Sam twee keer voorkomt (slide 4)
 *  soort="uri":    klik 1 maakt van elke naam een URI, klik 2 licht het gedeelde adres op (slide 9)
 * Het beeld hangt alleen af van het kliknummer.
 */
import { computed, inject, ref, type Ref } from 'vue'
import TripelGraaf from './TripelGraaf.vue'

defineProps<{ soort: 'opbouw' | 'fout' | 'uri' }>()

const namen: [string, string, string, number][] = [
  ['Sam', 'woont in', 'Utrecht', 0],
  ['Noor', 'woont in', 'Houten', 0],
  ['Sam', 'is trainer van', 'Rijnoord', 1],
  ['Rijnoord', 'ligt in', 'Utrecht', 1],
]
const uri: [string, string, string, number][] = [
  ['leerling12', 'ex:naam', '"Sam"', 0],
  ['leerling12', 'ex:woontIn', 'utrecht', 0],
  ['leerling31', 'ex:naam', '"Noor"', 0],
  ['leerling31', 'ex:woontIn', 'houten', 0],
  ['trainer3', 'ex:naam', '"Sam"#2', 1],
  ['trainer3', 'ex:trainerVan', 'rijnoord', 1],
  ['rijnoord', 'ex:ligtIn', 'utrecht', 1],
  ['rijnoord', 'ex:naam', '"Hockeyclub Rijnoord"', 1],
]
const stageB = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => stageB.value < 700)
const plekSmal: Record<string, [number, number]> = {
  Noor: [75, 35], Houten: [345, 35], Sam: [75, 150], Utrecht: [345, 150], Rijnoord: [210, 265],
  leerling31: [85, 30], houten: [345, 30], '"Noor"': [85, 100],
  leerling12: [85, 170], utrecht: [345, 170], '"Sam"': [85, 240],
  trainer3: [85, 310], rijnoord: [345, 310], '"Sam"#2': [85, 385], '"Hockeyclub Rijnoord"': [315, 385],
}
const plekBreed: Record<string, [number, number]> = {
  Noor: [90, 45], Houten: [310, 45], Utrecht: [580, 45], Sam: [230, 205], Rijnoord: [700, 205],
  houten: [120, 40], utrecht: [480, 40], '"Hockeyclub Rijnoord"': [700, 40],
  leerling31: [120, 140], leerling12: [300, 140], rijnoord: [700, 140],
  '"Noor"': [120, 240], '"Sam"': [300, 240], '"Sam"#2': [430, 245], trainer3: [630, 245],
}
const plek = computed(() => (smal.value ? plekSmal : plekBreed))
const legenda = 'Doorgetrokken: de school. Gestippeld: de sportclub.'
</script>

<template>
  <TripelGraaf
    v-if="soort === 'opbouw'"
    opbouw :namen="namen" :plek="plek" :hoogte="smal ? 310 : 270" :legenda="legenda"
  />
  <TripelGraaf
    v-else-if="soort === 'fout'"
    :namen="namen" :plek="plek" :hoogte="smal ? 310 : 270" :legenda="legenda"
    :licht="[{ vanaf: 1, kanten: [0, 2] }]"
  />
  <TripelGraaf
    v-else
    :namen="namen" :uri="uri" :plek="plek" :hoogte="smal ? 430 : 290" :wissel-klik="1" :legenda="`${legenda} Rechthoek: een waarde.`"
    :licht="[{ vanaf: 2, kanten: [1, 6] }]"
  />
</template>
