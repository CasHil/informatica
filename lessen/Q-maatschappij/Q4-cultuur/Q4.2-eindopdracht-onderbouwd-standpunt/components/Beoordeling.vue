<script setup lang="ts">
/**
 * De zeven onderdelen van de beoordeling met hun weging (samen 100 punten), met een staafje per onderdeel.
 * Het beeld hangt alleen af van het kliknummer (zet `clicks: 2`).
 * Klik 0: de zeven onderdelen en hun weging. Klik 1: de vier niveaus (0 tot en met 3).
 * Klik 2: hoe het cijfer ontstaat.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))
const onderdelen = [
  ['Standpunt en kernvraag', 10],
  ['Argumenten per invalshoek', 25],
  ['Feiten en bronnen', 20],
  ['Tegenargument en weerwoord', 15],
  ['Voorwaarde of maatregel', 10],
  ['Conclusie met zekerheid', 10],
  ['Taal, opbouw en logboek', 10],
] as const
const niveaus = ['0 ontbreekt', '1 begin', '2 voldoende', '3 sterk']
</script>

<template>
  <div class="bq">
    <div class="bq-lijst">
      <div v-for="(o, i) in onderdelen" :key="i" class="bq-rij">
        <span>{{ o[0] }}</span>
        <i><u :style="{ width: o[1] * 6 + 'px' }" /></i>
        <b>{{ o[1] }}</b>
      </div>
    </div>
    <div class="bq-rechts">
      <div class="bq-niveaus" :class="{ 'is-zicht': klik >= 1 }">
        <b>Elk onderdeel krijgt een niveau</b>
        <span v-for="n in niveaus" :key="n">{{ n }}</span>
      </div>
      <div class="bq-cijfer" :class="{ 'is-zicht': klik >= 2 }">
        <b>Cijfer</b>
        <span>weging x niveau : 3, bij elkaar opgeteld</span>
        <span>cijfer = 1 + 9 x punten : 100</span>
        <span>overal niveau 2 geeft 7,0</span>
      </div>
    </div>
  </div>
</template>

<style>
.bq { display: grid; grid-template-columns: 1fr 300px; gap: 32px; align-items: start; margin-top: 6px; }
.bq-lijst { display: flex; flex-direction: column; gap: 8px; }
.bq-rij { display: grid; grid-template-columns: 290px 1fr 40px; gap: 12px; align-items: center; font-size: 21px; }
.bq-rij i { display: block; height: 22px; }
.bq-rij u { display: block; height: 22px; background: var(--c-forest); border-radius: 4px; text-decoration: none; }
.bq-rij b { font-size: 24px; color: var(--c-forest); text-align: right; }
.bq-rechts { display: flex; flex-direction: column; gap: 10px; }
.bq-niveaus, .bq-cijfer { display: flex; flex-direction: column; gap: 4px; background: var(--c-track); border-radius: var(--r-sm); padding: 10px 16px; font-size: 20px; opacity: 0; transform: translateY(-6px); transition: opacity 0.35s, transform 0.35s; }
.bq-niveaus.is-zicht, .bq-cijfer.is-zicht { opacity: 1; transform: none; }
.bq-niveaus b, .bq-cijfer b { font-size: 20px; color: var(--c-forest); }
@media (prefers-reduced-motion: reduce) { .bq-niveaus, .bq-cijfer { transition: none; } }
</style>
