<script setup lang="ts">
/**
 * Oefenen met kiezen: bij een situatie kies je tupel, record of rij. Na elke keuze staat er of
 * het goed is en waarom. Aan het eind staat de score. Het onderdeel hangt niet van het kliknummer
 * af: de docent of de leerling bedient het.
 *
 *   <KiesStructuur />               alle acht de situaties
 *   <KiesStructuur :aantal="5" />   alleen de eerste vijf
 *
 * Elke situatie heeft één goed antwoord. Een rij van records telt als rij.
 */
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{ aantal?: number }>(), { aantal: 8 })

type Soort = 'tupel' | 'record' | 'rij'
interface Situatie { tekst: string; voorbeeld: string; goed: Soort; waarom: string }

const ALLE: Situatie[] = [
  {
    tekst: 'Een punt op de kaart: breedtegraad en lengtegraad.',
    voorbeeld: '(52.37, 4.89)',
    goed: 'tupel',
    waarom: 'Twee waarden die bij elkaar horen, in een vaste volgorde en met een vaste lengte. Je zet er geen derde bij.',
  },
  {
    tekst: 'De temperatuur van elke dag van een maand.',
    voorbeeld: '[18, 21, 19, 23, 20, ...]',
    goed: 'rij',
    waarom: 'Veel waarden van hetzelfde soort. Het aantal verschilt per maand, en de index zegt welke dag het is.',
  },
  {
    tekst: 'Alles over één leerling: naam, klas, geboortedatum en kluisnummer.',
    voorbeeld: '{"naam": "Noor", "klas": "4a", ...}',
    goed: 'record',
    waarom: 'Waarden van verschillende soorten, die elk een eigen betekenis hebben. Met veldnamen weet je wat wat is.',
  },
  {
    tekst: 'De positie van een robot op een raster: x en y.',
    voorbeeld: '(3, 5)',
    goed: 'tupel',
    waarom: 'Twee waarden, en de volgorde is een afspraak: eerst x, dan y.',
  },
  {
    tekst: 'Een product in een webwinkel: naam, prijs en aantal op voorraad.',
    voorbeeld: '{"naam": "...", "prijs": 12.5, "voorraad": 7}',
    goed: 'record',
    waarom: 'Een tekst, een kommagetal en een geheel getal met elk een eigen betekenis. Veldnamen laten zien wat de 12.5 is.',
  },
  {
    tekst: 'De namen van alle leerlingen in een klas.',
    voorbeeld: '["Noor", "Daan", "Eva", ...]',
    goed: 'rij',
    waarom: 'Veel waarden van hetzelfde soort, en er kunnen er bij komen of af gaan.',
  },
  {
    tekst: 'Een boek in de bibliotheek: titel, auteur, jaar en of het uitgeleend is.',
    voorbeeld: '{"titel": "...", "jaar": 1998, "uitgeleend": False}',
    goed: 'record',
    waarom: 'Verschillende soorten waarden (tekst, getal, waar of onwaar) met elk een eigen veldnaam.',
  },
  {
    tekst: 'Alle leerlingen van een klas, met per leerling naam en klas.',
    voorbeeld: '[{"naam": "Noor", "klas": "4a"}, ...]',
    goed: 'rij',
    waarom: 'Veel leerlingen van hetzelfde soort: dat is een rij. Elk element is zelf een record, met veldnamen.',
  },
]

const situaties = computed(() => ALLE.slice(0, Math.max(1, Math.min(props.aantal, ALLE.length))))
const nr = ref(0)
const gekozen = ref<Soort | null>(null)
const goedAantal = ref(0)
const klaar = ref(false)

const situatie = computed(() => situaties.value[nr.value])
const isGoed = computed(() => gekozen.value !== null && gekozen.value === situatie.value.goed)

function kies(s: Soort) {
  if (gekozen.value !== null) return
  gekozen.value = s
  if (s === situatie.value.goed) goedAantal.value += 1
}
function volgende() {
  if (nr.value + 1 >= situaties.value.length) klaar.value = true
  else { nr.value += 1; gekozen.value = null }
}
function opnieuw() {
  nr.value = 0
  gekozen.value = null
  goedAantal.value = 0
  klaar.value = false
}
const keuzes: { soort: Soort; label: string; uitleg: string }[] = [
  { soort: 'tupel', label: 'Tupel', uitleg: 'vaste groep, vaste volgorde' },
  { soort: 'record', label: 'Record', uitleg: 'velden met een naam' },
  { soort: 'rij', label: 'Rij', uitleg: 'veel van hetzelfde soort' },
]
</script>

<template>
  <div class="ks">
    <template v-if="!klaar">
      <div class="ks-teller">Situatie {{ nr + 1 }} van {{ situaties.length }}</div>
      <p class="ks-tekst">{{ situatie.tekst }}</p>
      <code class="ks-voorbeeld" :style="{ visibility: gekozen === null ? 'hidden' : 'visible' }">{{ situatie.voorbeeld }}</code>
      <div class="ks-knoppen">
        <button
          v-for="k in keuzes"
          :key="k.soort"
          class="ks-knop"
          :class="{
            'is-goed': gekozen !== null && k.soort === situatie.goed,
            'is-fout': gekozen === k.soort && k.soort !== situatie.goed,
          }"
          :disabled="gekozen !== null"
          @click="kies(k.soort)"
        >
          <b>{{ k.label }}</b>
          <small>{{ k.uitleg }}</small>
        </button>
      </div>
      <div class="ks-uitslag" :class="{ 'is-leeg': gekozen === null }">
        <template v-if="gekozen !== null">
          <p>
            <b>{{ isGoed ? 'Goed.' : `Nee, het is een ${situatie.goed}.` }}</b>
            {{ situatie.waarom }}
          </p>
          <button class="ks-volgende" @click="volgende">{{ nr + 1 >= situaties.length ? 'Klaar' : 'Volgende' }}</button>
        </template>
        <p v-else>Kies hoe je deze gegevens bewaart.</p>
      </div>
    </template>
    <template v-else>
      <p class="ks-tekst">Je had er {{ goedAantal }} van de {{ situaties.length }} goed.</p>
      <p class="ks-uitleg">
        Een tupel is een vaste groep waarden in een vaste volgorde. Een record heeft veldnamen en
        past bij waarden van verschillende soorten. Een rij is voor veel waarden van hetzelfde soort.
      </p>
      <button class="ks-volgende" @click="opnieuw">Opnieuw</button>
    </template>
  </div>
</template>

<style>
.ks { display: grid; gap: 10px; margin-top: 6px; }
.ks-teller { font-size: 16px; font-weight: 700; color: var(--c-moss); }
.slidev-layout p.ks-tekst { font-size: 26px; font-weight: 700; line-height: 1.25; margin: 0; max-width: none; }
.ks-voorbeeld {
  font-family: var(--f-mono);
  font-size: 18px;
  background: #F3EDDD;
  border-radius: var(--r-sm);
  padding: 6px 10px;
  justify-self: start;
  max-width: 100%;
  overflow-wrap: anywhere;
}
.ks-knoppen { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.ks-knop {
  display: flex;
  flex-direction: column;
  gap: 2px;
  align-items: center;
  padding: 12px 8px;
  border-radius: var(--r-sm);
  border: 3px solid var(--c-sage);
  background: var(--c-cream);
  color: var(--c-ink);
  font-family: inherit;
  cursor: pointer;
}
.ks-knop b { font-size: 22px; }
.ks-knop small { font-size: 14px; color: var(--c-moss); }
.ks-knop:disabled { cursor: default; }
.ks-knop:not(:disabled):hover { background: var(--c-sage); }
.ks-knop.is-goed { background: var(--c-forest); border-color: var(--c-forest); color: var(--c-cream); }
.ks-knop.is-goed small { color: var(--c-sage); }
.ks-knop.is-fout { background: var(--c-sunflower); border-color: var(--c-ink); }
@container dia (max-width: 700px) {
  .ks-knop small { font-size: 16px; }
  .ks-knop b { font-size: 20px; }
  .ks-uitslag { flex-wrap: wrap; }
  .ks-volgende { min-height: 40px; }
}
.ks-uitslag { min-height: 6.5em; display: flex; align-items: flex-start; gap: 16px; }
.slidev-layout .ks-uitslag p, .slidev-layout p.ks-uitleg { font-size: 20px; line-height: 1.3; margin: 0; max-width: none; }
.ks-uitslag.is-leeg p { color: var(--c-moss); }
.ks-volgende {
  flex: none;
  padding: 8px 18px;
  border-radius: 999px;
  border: 0;
  background: var(--c-sunflower);
  color: var(--c-ink);
  font-family: inherit;
  font-weight: 700;
  font-size: 18px;
  cursor: pointer;
  justify-self: start;
}
</style>
