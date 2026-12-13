<script setup lang="ts">
/**
 * Eén afrekenscherm voor een concertkaartje met drie trucs die je aan en uit kunt zetten:
 * een vooraf aangevinkt vakje (de verzekering staat al aan), beschamende tekst bij het
 * weigeren (confirmshaming) en verborgen kosten (de servicekosten staan alleen klein en
 * zonder totaal). Onder het scherm staat wat je werkelijk betaalt, berekend uit de
 * regels en wat er nu aangevinkt staat. Het vakje is echt: probeer het zelf uit.
 *
 *   <Afrekenscherm />        geen klikken nodig
 */
import { computed, ref, watch } from 'vue'

const KAARTJE = 39
const SERVICE = 6.5
const VERZEKERING = 7.5
const euro = (v: number) => '€ ' + v.toFixed(2).replace('.', ',')

const vooraf = ref(true)
const beschaam = ref(true)
const verborgen = ref(true)
const verzekerd = ref(true)
watch(vooraf, (v) => { verzekerd.value = v })

const totaal = computed(() => KAARTJE + SERVICE + (verzekerd.value ? VERZEKERING : 0))
const tekst = computed(() => {
  const delen: string[] = []
  if (!vooraf.value && !beschaam.value && !verborgen.value) {
    return `Een eerlijk scherm: het vakje voor de verzekering staat uit, „Nee, bedankt” is net zo duidelijk als „Ja”, en alle regels staan er met het totaal bij. Je betaalt ${euro(totaal.value)}${verzekerd.value ? ', met de verzekering die je zelf aanvinkte' : ''}. Zet een truc aan om te zien wat er verandert.`
  }
  if (vooraf.value) delen.push(`Het vakje voor de verzekering stond al aan. Wie er overheen leest, betaalt ${euro(VERZEKERING)} extra${verzekerd.value ? ' (nu aangevinkt)' : ', maar jij hebt het uitgezet'}.`)
  if (beschaam.value) delen.push('Bij „Nee” staat een beschuldigende zin in klein grijs, bij „Ja” een grote knop: weigeren voelt dom of zelfzuchtig.')
  if (verborgen.value) delen.push(`Het scherm toont ${euro(KAARTJE)} en geen totaal. De servicekosten van ${euro(SERVICE)} staan alleen klein onderaan.`)
  return `${delen.join(' ')} Wat je werkelijk betaalt: ${euro(totaal.value)}${verborgen.value ? `, terwijl de prijs bovenaan ${euro(KAARTJE)} zegt, ${euro(totaal.value - KAARTJE)} meer` : ''}.`
})
</script>

<template>
  <div class="as">
    <div class="as-trucs" role="group" aria-label="Trucs">
      <label><input v-model="vooraf" type="checkbox" @click.stop> Vooraf aangevinkt</label>
      <label><input v-model="beschaam" type="checkbox" @click.stop> Confirmshaming</label>
      <label><input v-model="verborgen" type="checkbox" @click.stop> Verborgen kosten</label>
    </div>

    <div class="as-scherm">
      <h4>Jouw bestelling</h4>
      <div class="as-regel"><span>Concertkaartje</span><b>{{ euro(KAARTJE) }}</b></div>
      <div v-if="!verborgen" class="as-regel"><span>Servicekosten</span><b>{{ euro(SERVICE) }}</b></div>
      <label class="as-regel as-verz">
        <span><input v-model="verzekerd" type="checkbox" @click.stop> Ticketverzekering</span>
        <b v-if="!verborgen || verzekerd">{{ euro(VERZEKERING) }}</b>
      </label>
      <div v-if="!verborgen" class="as-regel as-totaal"><span>Totaal</span><b>{{ euro(totaal) }}</b></div>

      <div class="as-aanbod">
        <p>Wil je 10% korting op je volgende bestelling?</p>
        <div class="as-keuze">
          <span class="as-ja">Ja, graag</span>
          <!-- bewust slecht: de dark pattern is juist de bleke, kleine tekst -->
          <span v-if="beschaam" class="as-nee-klein" data-bewust-slecht>Nee, ik betaal liever te veel</span>
          <span v-else class="as-ja is-nee">Nee, bedankt</span>
        </div>
      </div>

      <div class="as-betaal">{{ verborgen ? 'Verder naar betalen' : `Betaal ${euro(totaal)}` }}</div>
      <!-- bewust slecht: verborgen kosten in bleke kleine letters -->
      <p v-if="verborgen" class="as-klein" data-bewust-slecht>Excl. servicekosten.</p>
    </div>
    <p class="as-tekst">{{ tekst }}</p>
  </div>
</template>

<style scoped>
.as { width: 100%; max-width: 880px; margin: 0 auto; font-family: var(--f-sans, system-ui, sans-serif); color: var(--c-ink, #1f1d52); }
.as-trucs { display: flex; flex-wrap: wrap; gap: 8px 18px; justify-content: center; font-size: 15px; font-weight: 700; }
.as-trucs label { cursor: pointer; display: flex; align-items: center; gap: 6px; }
.as-scherm { background: #fff; border: 1px solid rgb(31 29 82 / 0.25); border-radius: 12px; padding: 14px 18px; max-width: 460px; margin: 12px auto 0; }
.as-scherm h4 { margin: 0 0 8px; font-size: 18px; }
.as-regel { display: flex; justify-content: space-between; gap: 10px; padding: 5px 0; border-bottom: 1px solid #eee; font-size: 16px; }
.as-verz { cursor: pointer; }
.as-verz input { margin-right: 6px; }
.as-totaal { border-bottom: 0; font-size: 18px; }
.as-aanbod { margin-top: 12px; background: #f6f1e2; border-radius: 8px; padding: 8px 12px; }
.as-aanbod p { margin: 0 0 6px; font-size: 15px; }
.as-keuze { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.as-ja { background: var(--c-forest, #1f1d52); color: #fff; font-weight: 800; padding: 6px 14px; border-radius: 8px; font-size: 15px; }
.as-ja.is-nee { background: #fff; color: var(--c-forest, #1f1d52); border: 2px solid var(--c-forest, #1f1d52); padding: 4px 12px; }
.as-nee-klein { font-size: 11px; color: #aaa; text-decoration: underline; }
.as-betaal { margin-top: 12px; text-align: center; background: var(--c-sunflower, #f2b705); color: #1f1d52; font-weight: 800; padding: 10px; border-radius: 8px; font-size: 17px; }
.as-klein { margin: 6px 0 0; font-size: 11px; color: #aaa; }
.as-tekst { margin: 12px auto 0; max-width: 640px; font-size: 16px; line-height: 1.45; min-height: 6em; }
@container dia (max-width: 700px) {
.as-trucs { font-size: 16px; }
.as-trucs label, .as-verz span { min-height: 34px; }
.as input[type="checkbox"] { width: 34px; height: 34px; flex: none; }
.as-aanbod p, .as-ja { font-size: 16px; }
.as-nee-klein, .as-klein { font-size: 16px; }
}
</style>
