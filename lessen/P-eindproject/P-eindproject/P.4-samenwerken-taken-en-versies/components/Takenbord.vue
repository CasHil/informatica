<script setup lang="ts">
/**
 * Van een lijst met eisen naar een takenbord. Klik 0: de eisen uit P.2. Klik 1: elke eis
 * krijgt een ronde (moet-eisen eerst). Klik 2: de eis van ronde 1 wordt in taken geknipt, één per
 * functiekaart. Klik 3: elke taak krijgt één eigenaar en een "klaar als". Klik 4: het bord
 * is bijgewerkt, taken schuiven van Te doen naar Bezig en Klaar.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <Takenbord />        zet `clicks: 4` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), 4))

const eisen = [
  { code: 'M1', tekst: 'Percentage aanwezig per speler tonen', soort: 'moet', ronde: 'ronde 1' },
  { code: 'M2', tekst: 'Aanwezigheid van een training invoeren', soort: 'moet', ronde: 'ronde 2' },
  { code: 'M3', tekst: 'Een speler toevoegen', soort: 'moet', ronde: 'ronde 2' },
  { code: 'S1', tekst: 'Gegevens bewaren in een bestand', soort: 'zou', ronde: 'ronde 3' },
  { code: 'C1', tekst: 'Spelers onder 50% markeren', soort: 'kan', ronde: 'ronde 4' },
]
const taken = [
  { naam: 'Proefspelers in de lijst', wie: 'Yara', klaar: 'drie spelers met gegevens', kolom: [0, 0, 0, 0, 2] },
  { naam: 'percentage(speler)', wie: 'Lotte', klaar: '8 van 10 geeft 80', kolom: [0, 0, 0, 0, 1] },
  { naam: 'toon_percentages()', wie: 'Sam', klaar: 'elke regel: naam en percentage', kolom: [0, 0, 0, 0, 0] },
  { naam: 'Test voor M1', wie: 'Daan', klaar: 'assert voor 8 van 10 slaagt', kolom: [0, 0, 0, 0, 0] },
]
const kolommen = ['Te doen', 'Bezig', 'Klaar']
const bord = computed(() => stap.value >= 2)
const zinnen = [
  'Dit zijn de eisen van het programma. Een lijst is nog geen plan: wie doet wat, en wanneer?',
  'Eerst de moet-eisen, dan de zou-moeten-eisen. Kan-eisen alleen als er tijd over is.',
  'Een eis is te groot voor één persoon. Knip hem in kleine taken: een per onderdeel van de code, plus een voor de test.',
  'Elke taak heeft één eigenaar en zegt wanneer hij klaar is.',
  'Het bord geeft de stand van zaken. Wie wil weten hoe het staat, kijkt hier.',
]
</script>

<template>
  <div class="tb">
    <table v-if="!bord" class="tb-eisen">
      <tr v-for="e in eisen" :key="e.code">
        <td class="tb-code">{{ e.code }}</td>
        <td>{{ e.tekst }}</td>
        <td><span class="tb-soort" :class="'s-' + e.soort">{{ e.soort === 'zou' ? 'zou moeten' : e.soort }}</span></td>
        <td class="tb-ronde"><span v-if="stap >= 1">{{ e.ronde }}</span></td>
      </tr>
    </table>
    <div v-else class="tb-bord">
      <div v-for="(k, ki) in kolommen" :key="k" class="tb-kolom">
        <div class="tb-kop">{{ k }}</div>
        <template v-for="t in taken" :key="t.naam">
          <div v-if="t.kolom[stap] === ki" class="tb-kaart" :class="{ 'is-klaar': ki === 2 }">
            <div class="tb-titel">{{ t.naam }}<span v-if="stap >= 3" class="tb-wie"> · {{ t.wie }}</span></div>
            <div v-if="stap >= 3" class="tb-klaar">klaar als: {{ t.klaar }}</div>
          </div>
        </template>
      </div>
    </div>
    <p class="tb-zeg">{{ zinnen[stap] }}</p>
  </div>
</template>

<style>
.tb { margin-top: 6px; }
.tb-eisen { border-collapse: collapse; width: 100%; font-size: 21px; }
.tb-eisen td { padding: 8px 10px; border-bottom: 2px solid var(--c-sage); }
.tb-code { font-family: var(--f-mono); font-weight: 700; color: var(--c-moss); width: 56px; }
.tb-soort { font-weight: 700; font-size: 18px; padding: 1px 9px; border-radius: var(--r-sm); background: var(--c-sage); color: var(--c-ink); }
.tb-soort.s-moet { background: var(--c-forest); color: var(--c-cream); }
.tb-soort.s-kan { background: transparent; box-shadow: inset 0 0 0 2px var(--c-sage); }
.tb-ronde { font-weight: 900; color: var(--c-forest); width: 110px; }
.tb-bord { display: grid; grid-template-columns: 1.7fr 1fr 1fr; gap: 14px; min-height: 270px; }
.tb-kolom { background: var(--c-track); border-radius: var(--r-sm); padding: 8px 10px; }
.tb-kop { font-size: 18px; font-weight: 900; color: var(--c-moss); margin-bottom: 8px; }
.tb-kaart { background: var(--c-cream); border-radius: var(--r-sm); box-shadow: inset 0 0 0 2px var(--c-forest); padding: 5px 10px; margin-bottom: 7px; }
.tb-kaart.is-klaar { background: var(--c-sage); }
.tb-titel { font-family: var(--f-mono); font-size: 18px; font-weight: 700; line-height: 1.2; }
.tb-wie { font-family: var(--f-sans); font-size: 18px; font-weight: 900; color: var(--c-forest); }
.tb-klaar { font-size: 18px; line-height: 1.2; color: var(--c-ink); }
.slidev-layout p.tb-zeg { font-size: 24px; line-height: 1.3; margin: 12px 0 0; max-width: none; min-height: 1.4em; }

/* Telefoon: eisentabel krapper, de drie kolommen van het bord onder elkaar. */
@container dia (max-width: 700px) {
  .tb-eisen td { padding: 6px 4px; }
  .tb-code { width: auto; }
  .tb-ronde { width: auto; }
  .tb-bord { grid-template-columns: minmax(0, 1fr); min-height: 0; gap: 8px; }
  .tb-kolom { min-height: 0; }
  .tb-kolom:empty { display: none; }
  .tb-klaar { font-size: 16px; }
  .tb-wie { font-size: 16px; }
}
</style>
