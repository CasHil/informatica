<script setup lang="ts">
/**
 * Een notitie-app met zes pictogrammen zonder naam. De klas voorspelt wat elk pictogram doet,
 * de docent tikt en de klas ziet wat er echt gebeurt. Bewust slecht: de prullenbak archiveert,
 * twee kruisjes lijken op elkaar maar doen iets anders, een kopie maken kost vier tikken en de
 * hulp is een lange pdf. "Toon namen" laat zien hoe het had gekund. Hangt niet aan het kliknummer.
 */
import { ref } from 'vue'

const namen = ref(false)
const tikken = ref(0)
const resultaat = ref('Tik op een pictogram.')
const menu = ref<string[]>([])

type Knop = { id: string; naam: string; uit: string }
const knoppen: Knop[] = [
  { id: 'delen', naam: 'Delen', uit: 'Er opent een lijst met contacten.' },
  { id: 'prullenbak', naam: 'Archiveren', uit: 'De notitie staat nu in het Archief. Niet weg, maar je ziet hem niet meer.' },
  { id: 'kruisA', naam: 'Sluiten', uit: 'De notitie is gesloten. Je wijzigingen zijn niet opgeslagen.' },
  { id: 'kruisB', naam: 'Verwijderen', uit: 'De notitie is voorgoed verwijderd.' },
  { id: 'menu', naam: 'Menu', uit: '' },
  { id: 'hulp', naam: 'Help', uit: 'Er opent Handleiding.pdf, 212 pagina’s. Zoeken kan niet.' },
]
const diepte: Record<string, string[]> = {
  '': ['Bewerken', 'Weergave', 'Extra'],
  Extra: ['Beheer', 'Opties'],
  'Extra/Opties': ['Kopie maken'],
}

function tik(k: Knop) {
  tikken.value++
  if (k.id === 'menu') {
    menu.value = []
    resultaat.value = 'Het menu gaat open.'
    menu.value = ['']
    return
  }
  menu.value = []
  resultaat.value = k.uit
}
function kies(pad: string, optie: string) {
  tikken.value++
  const nieuw = pad ? `${pad}/${optie}` : optie
  if (optie === 'Kopie maken') {
    menu.value = []
    resultaat.value = `Kopie gemaakt, na ${tikken.value} tikken.`
    return
  }
  if (diepte[nieuw]) {
    menu.value = [nieuw]
    resultaat.value = optie
  } else {
    resultaat.value = `${optie}: hier staat niets wat je zoekt.`
  }
}
function opnieuw() {
  tikken.value = 0
  resultaat.value = 'Tik op een pictogram.'
  menu.value = []
}
</script>

<template>
  <div class="pg">
    <div class="pg-scherm">
      <div class="pg-balk">
        <span class="pg-titel">Boodschappen</span>
        <div class="pg-knoppen">
          <button v-for="k in knoppen" :key="k.id" class="pg-knop" :class="{ 'met-naam': namen }" :aria-label="k.naam" @click.stop="tik(k)">
            <svg aria-hidden="true" viewBox="0 0 40 40" width="38" height="38" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
              <g v-if="k.id === 'delen'"><circle cx="11" cy="20" r="4" /><circle cx="29" cy="10" r="4" /><circle cx="29" cy="30" r="4" /><path d="M14.5 18l11-6M14.5 22l11 6" /></g>
              <g v-else-if="k.id === 'prullenbak'"><path d="M8 11h24M15 11V7h10v4M11 11l2 22h14l2-22M17 17v10M23 17v10" /></g>
              <g v-else-if="k.id === 'kruisA'"><rect x="6" y="6" width="28" height="28" rx="4" /><path d="M14 14l12 12M26 14L14 26" /></g>
              <g v-else-if="k.id === 'kruisB'"><path d="M10 10l20 20M30 10L10 30" /></g>
              <g v-else-if="k.id === 'menu'"><path d="M8 12h24M8 20h24M8 28h24" /></g>
              <g v-else><circle cx="20" cy="20" r="14" /><path d="M15.5 16c0-6 9-6 9 0 0 3.5-4.500 3.500-4.500 7M20 28.500v.5" /></g>
            </svg>
            <span v-if="namen" class="pg-naam">{{ k.naam }}</span>
          </button>
        </div>
      </div>
      <div class="pg-tekst">Melk, brood, kaas, appels, <br />tosti-ijzer</div>
      <div v-if="menu.length" class="pg-menu">
        <button v-for="o in diepte[menu[0]]" :key="o" @click.stop="kies(menu[0], o)">{{ o }}</button>
      </div>
    </div>
    <div class="pg-onder">
      <p class="pg-uit">{{ resultaat }}</p>
      <p class="les-bijschrift">Tikken: {{ tikken }}</p>
      <div class="pg-docent">
        <button class="les-knop is-stil" @click.stop="namen = !namen">{{ namen ? 'Verberg namen' : 'Toon namen' }}</button>
        <button class="les-knop is-stil" @click.stop="opnieuw">Opnieuw</button>
      </div>
    </div>
  </div>
</template>

<style>
.pg { display: grid; grid-template-columns: 560px 1fr; gap: 40px; align-items: start; }
.pg-scherm { position: relative; border: 3px solid var(--c-sage); border-radius: var(--r-sm); background: #fff; color: var(--c-ink); height: 300px; }
.pg-balk { display: flex; flex-direction: column; gap: 6px; padding: 10px 14px; background: var(--c-cream); border-bottom: 3px solid var(--c-sage); }
.pg-titel { font-size: 20px; font-weight: 700; }
.pg-knoppen { display: flex; gap: 8px; }
.pg-knop { display: flex; flex-direction: column; align-items: center; background: transparent; border: 2px solid var(--c-forest); border-radius: var(--r-sm); color: var(--c-forest); padding: 4px; cursor: pointer; }
.pg-knop.met-naam { padding-bottom: 2px; }
.pg-naam { font-size: 14px; font-weight: 700; }
.pg-tekst { padding: 14px 18px; font-size: 24px; }
.pg-menu { position: absolute; right: 14px; top: 120px; display: flex; flex-direction: column; background: var(--c-forest); border-radius: var(--r-sm); }
.pg-menu button { font: inherit; font-size: 20px; color: var(--c-cream); background: transparent; border: 0; padding: 6px 22px; text-align: left; cursor: pointer; }
.pg-menu button:hover { background: var(--c-moss); }
.slidev-layout p.pg-uit { font-size: 26px; font-weight: 700; min-height: 110px; margin: 0; }
.pg-docent { display: flex; gap: 10px; margin-top: 10px; }
.pg-docent .les-knop { font-size: 18px; padding: 4px 10px; }
@container dia (max-width: 700px) {
  .pg { grid-template-columns: 1fr; gap: 16px; }
  .pg-scherm { height: auto; min-height: 300px; }
  .pg-knoppen { flex-wrap: wrap; }
  .pg-naam { font-size: 16px; }
  .pg-tekst { font-size: 22px; }
  .slidev-layout p.pg-uit { font-size: 22px; min-height: 90px; }
  .pg-docent { flex-wrap: wrap; }
  .pg-docent .les-knop { min-height: 36px; }
}
</style>
