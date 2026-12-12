<script setup lang="ts">
/**
 * Aanmelden tegenover opzeggen bij de verzonnen app Sportvos. Links loopt het
 * aanmelden (klik 1 tot en met 3), rechts het opzeggen (klik 4 tot en met 11).
 * Elke klik is één scherm. De teller telt de schermen. Het beeld hangt alleen af
 * van het kliknummer. Zet `clicks: 11` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Scherm = { titel: string; tekst: string; knop: string; link?: string }

const aanmelden: Scherm[] = [
  { titel: 'Sportvos', tekst: 'Train waar je wilt.', knop: 'Probeer 7 dagen gratis' },
  { titel: 'Je e-mailadres', tekst: 'noor@voorbeeld.nl', knop: 'Doorgaan' },
  { titel: 'Welkom, je bent lid', tekst: 'Je eerste training staat klaar.', knop: 'Start' },
]
const opzeggen: Scherm[] = [
  { titel: 'Jouw profiel', tekst: 'Noor, lid sinds maart', knop: 'Instellingen' },
  { titel: 'Instellingen', tekst: 'Melding, taal, privacy', knop: 'Abonnement' },
  { titel: 'Abonnement', tekst: 'Sportvos Plus, per maand', knop: 'Terug', link: 'Beheer lidmaatschap' },
  { titel: 'Liever pauzeren?', tekst: 'Een maand rust, gratis.', knop: 'Pauzeer een maand', link: 'Toch opzeggen' },
  { titel: 'Je reeks van 42 dagen gaat weg', tekst: 'Echt weg?', knop: 'Blijven', link: 'Opzeggen' },
  { titel: 'Waarom ga je weg?', tekst: 'Kiezen is verplicht.', knop: 'Verder' },
  { titel: '50% korting, nu', tekst: 'Drie maanden half geld.', knop: 'Pak de korting', link: 'Nee, opzeggen' },
  { titel: 'Bijna klaar', tekst: 'Klik op de link in je e-mail.', knop: 'Mail verstuurd' },
]

const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))
const links = computed(() => Math.min(klik.value, aanmelden.length))
const rechts = computed(() => Math.min(Math.max(0, klik.value - aanmelden.length), opzeggen.length))
</script>

<template>
  <div class="od">
    <div class="od-kolom">
      <p class="od-kop">Aanmelden</p>
      <div class="od-tel">{{ links }}</div>
      <div class="od-tel-label">schermen</div>
      <div class="od-telefoon" :class="{ 'is-leeg': links === 0 }">
        <template v-if="links > 0">
          <p class="od-titel">{{ aanmelden[links - 1].titel }}</p>
          <p class="od-tekst">{{ aanmelden[links - 1].tekst }}</p>
          <p class="od-knop">{{ aanmelden[links - 1].knop }}</p>
        </template>
      </div>
    </div>
    <div class="od-kolom">
      <p class="od-kop">Opzeggen</p>
      <div class="od-tel">{{ rechts }}</div>
      <div class="od-tel-label">schermen</div>
      <div class="od-telefoon" :class="{ 'is-leeg': rechts === 0 }">
        <template v-if="rechts > 0">
          <p class="od-titel">{{ opzeggen[rechts - 1].titel }}</p>
          <p class="od-tekst">{{ opzeggen[rechts - 1].tekst }}</p>
          <p class="od-knop">{{ opzeggen[rechts - 1].knop }}</p>
          <p v-if="opzeggen[rechts - 1].link" class="od-link">{{ opzeggen[rechts - 1].link }}</p>
        </template>
      </div>
    </div>
  </div>
</template>

<style>
.od {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--s-gap);
  margin-top: 6px;
}
.od-kolom {
  display: grid;
  grid-template-columns: 120px 1fr;
  grid-template-rows: auto auto auto;
  column-gap: 20px;
  align-items: start;
}
.slidev-layout p.od-kop {
  grid-column: 1 / 3;
  font-size: var(--t-heading);
  font-weight: 700;
  margin: 0 0 4px;
}
.od-tel {
  grid-column: 1;
  font-size: 110px;
  font-weight: 900;
  line-height: 0.95;
  color: var(--c-forest);
  font-variant-numeric: tabular-nums;
}
.od-tel-label {
  grid-column: 1;
  grid-row: 3;
  font-size: 20px;
  color: var(--c-moss);
  font-weight: 700;
}
.od-telefoon {
  grid-column: 2;
  grid-row: 2 / 4;
  height: 250px;
  box-sizing: border-box;
  border: 3px solid var(--c-forest);
  border-radius: 18px;
  padding: 16px 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.od-telefoon.is-leeg { border-color: var(--c-sage); }
.slidev-layout p.od-titel {
  font-size: 24px;
  font-weight: 700;
  line-height: 1.15;
  margin: 0;
  color: var(--c-forest);
}
.slidev-layout p.od-tekst { font-size: 20px; margin: 0; line-height: 1.25; }
.slidev-layout p.od-knop {
  margin: auto 0 0;
  background: var(--c-forest);
  color: var(--c-cream);
  font-weight: 700;
  font-size: 22px;
  text-align: center;
  border-radius: var(--r-sm);
  padding: 8px 6px;
}
.slidev-layout p.od-link {
  margin: 4px 0 0;
  font-size: 18px;
  color: var(--c-moss);
  text-decoration: underline;
  text-align: center;
}
@container dia (max-width: 700px) {
.od { grid-template-columns: 1fr; gap: 22px; }
}
</style>
