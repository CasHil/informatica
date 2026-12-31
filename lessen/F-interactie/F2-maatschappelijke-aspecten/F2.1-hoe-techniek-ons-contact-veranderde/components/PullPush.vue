<script setup lang="ts">
/**
 * Zes uitvindingen op volgorde van opkomst. Per uitvinding kiest de kijker: kwam dit
 * omdat mensen erom vroegen (market pull) of bedacht de techniek zelf iets wat nog
 * niemand vroeg (technology push)? Na de keuze volgt het antwoord met de reden.
 *
 * Klik 0: uitleg van de twee begrippen. Klik 1 tot en met 6: de uitvinding erbij.
 * Het aantal zichtbare uitvindingen hangt alleen af van het kliknummer; de gekozen
 * antwoorden zijn van de kijker (knoppen), dus terugklikken wist ze niet.
 * Zet `clicks: 6` op de slide.
 */
import { computed, ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(6, Math.max(0, $clicks.value ?? 0)))

type Soort = 'pull' | 'push'
interface Vinding { naam: string; jaar: string; soort: Soort; reden: string }

// Op volgorde van opkomst. De redenen staan ook in antwoorden.md.
const vindingen: Vinding[] = [
  {
    naam: 'Digitale fotografie',
    jaar: 'jaren 90',
    soort: 'pull',
    reden: 'Mensen wilden meer foto’s maken en ze meteen zien, zonder een rolletje te laten ontwikkelen. Die vraag was er al. Digitale fotografie voorzag daarin.',
  },
  {
    naam: 'Sms',
    jaar: '1992',
    soort: 'push',
    reden: 'Sms was een bijzaak in de standaard voor mobiele telefoons. Telefoonbedrijven stuurden er eerst vooral meldingen mee, zoals ‘u hebt een voicemail’. Niemand had om tekstberichten tussen mensen gevraagd. Pas toen mensen het zelf gingen gebruiken, bleek er een enorme vraag.',
  },
  {
    naam: 'Internetwinkelen',
    jaar: 'rond 1995',
    soort: 'pull',
    reden: 'Mensen wilden meer keuze, een lagere prijs en thuisbezorgd krijgen, zonder naar een winkel te gaan. Webwinkels als Amazon (1995) en bol.com (1999) beantwoordden die vraag.',
  },
  {
    naam: 'Deeleconomie (Airbnb)',
    jaar: '2008',
    soort: 'pull',
    reden: 'Mensen hadden een kamer over en reizigers wilden goedkoop slapen. De vraag en het aanbod bestonden al. De smartphone en online betalen maakten het alleen makkelijk om elkaar te vinden.',
  },
  {
    naam: 'Tablet (iPad)',
    jaar: '2010',
    soort: 'push',
    reden: 'Bijna niemand vroeg om een scherm tussen de telefoon en de laptop in. Eerdere tablets waren mislukt. Pas toen Apple liet zien wat het kon, ontstond de vraag.',
  },
  {
    naam: 'Slimme speaker',
    jaar: '2014',
    soort: 'push',
    reden: 'Niemand had gevraagd om een apparaat in de kamer dat altijd meeluistert. Spraakherkenning werd goed genoeg, en toen bedachten bedrijven er een product bij.',
  },
]

const keuze = ref<(Soort | null)[]>(vindingen.map(() => null))
function kies(i: number, s: Soort) {
  if (keuze.value[i] === null) keuze.value[i] = s
}
const woord = (s: Soort) => (s === 'pull' ? 'market pull' : 'technology push')
const goed = computed(() => keuze.value.filter((k, i) => k === vindingen[i].soort).length)
const beantwoord = computed(() => keuze.value.filter((k, i) => i < stap.value && k !== null).length)

const zin = computed(() => {
  if (stap.value === 0) return 'Bij market pull vraagt de markt erom en bedenkt iemand het antwoord. Bij technology push is er eerst de techniek en bedenkt iemand er een gebruik bij. Klik op Volgende voor de eerste uitvinding.'
  const i = stap.value - 1
  if (keuze.value[i] === null) return `Uitvinding ${stap.value} van ${vindingen.length}: ${vindingen[i].naam}. Vroeg iemand erom, of was de techniek er eerst?`
  if (stap.value < vindingen.length) return 'Klik op Volgende voor de volgende uitvinding.'
  return `Je had er ${goed.value} van ${vindingen.length} goed. In het echt werken pull en push vaak samen: de techniek komt, en groeit pas als er een vraag is.`
})
</script>

<template>
  <div class="pp">
    <div class="pp-begrippen">
      <div class="pp-b"><b>Market pull</b><span>de vraag was er eerst</span></div>
      <div class="pp-b"><b>Technology push</b><span>de techniek was er eerst</span></div>
    </div>
    <div class="pp-lijst">
      <div v-for="(v, i) in vindingen.slice(0, stap)" :key="v.naam" class="pp-rij" :class="{ 'is-nu': i === stap - 1 }">
        <div class="pp-kop"><b>{{ v.naam }}</b><span>{{ v.jaar }}</span></div>
        <div class="pp-knoppen" v-if="keuze[i] === null">
          <button type="button" @click.stop="kies(i, 'pull')">Market pull</button>
          <button type="button" @click.stop="kies(i, 'push')">Technology push</button>
        </div>
        <div v-else-if="i < stap - 1" class="pp-kort" :class="keuze[i] === v.soort ? 'is-goed' : 'is-fout'">
          {{ keuze[i] === v.soort ? 'Goed' : 'Niet helemaal' }}: {{ woord(v.soort) }}
        </div>
        <div v-else class="pp-uitslag" :class="keuze[i] === v.soort ? 'is-goed' : 'is-fout'">
          <b>{{ keuze[i] === v.soort ? 'Goed' : 'Niet helemaal' }}: {{ woord(v.soort) }}.</b> {{ v.reden }}
        </div>
      </div>
    </div>
    <p class="pp-zin">{{ zin }}</p>
  </div>
</template>

<style scoped>
.pp { font-size: 17px; }
.pp-begrippen { display: flex; gap: 12px; margin-bottom: 6px; }
.pp-b { flex: 1; background: var(--c-track); border-radius: var(--r-sm); padding: 3px 12px; display: flex; flex-direction: row; gap: 10px; align-items: baseline; }
.pp-b b { color: var(--c-forest); font-size: 18px; }
.pp-b span { color: var(--c-moss); }
.pp-lijst { display: flex; flex-direction: column; gap: 5px; }
.pp-rij { border-top: 1px solid var(--c-sage); padding: 4px 0; animation: pp-in 0.3s ease both; }
.pp-rij { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 14px; }
.pp-uitslag { flex-basis: 100%; }
.pp-kop { display: flex; gap: 10px; align-items: baseline; min-width: 260px; }
.pp-kop b { color: var(--c-forest); font-weight: 900; }
.pp-kop span { color: var(--c-moss); }
.pp-knoppen { display: flex; gap: 8px; }
.pp-knoppen button { font: inherit; font-weight: 700; padding: 1px 12px; border-radius: 6px; border: 2px solid var(--c-forest); background: var(--c-cream); color: var(--c-forest); cursor: pointer; }
.pp-knoppen button:hover { background: var(--c-sunflower); }
.pp-uitslag { margin-top: 2px; padding: 3px 8px; border-radius: 4px; line-height: 1.3; font-size: 16px; }
.pp-uitslag.is-goed { background: var(--c-sage); color: var(--c-ink); }
.pp-uitslag.is-fout { background: var(--c-sunflower); color: var(--c-ink); }
.pp-kort { margin-left: auto; padding: 0 8px; border-radius: 4px; font-size: 15px; font-weight: 700; }
.pp-kort.is-goed { background: var(--c-sage); }
.pp-kort.is-fout { background: var(--c-sunflower); }
.pp-zin { margin-top: 8px; font-size: 18px; color: var(--c-forest); font-weight: 700; }
@keyframes pp-in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .pp-rij { animation: none; } }
@container dia (max-width: 700px) {
  .pp-begrippen { flex-direction: column; gap: 6px; }
  .pp-kop { min-width: 0; flex: 1 1 100%; }
  .pp-knoppen button { min-height: 36px; padding: 2px 14px; font-size: 16px; }
  .pp-kort { margin-left: 0; font-size: 16px; }
  .pp-zin { font-size: 18px; }
}
</style>
