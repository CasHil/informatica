<script setup lang="ts">
/**
 * De tien vuistregels van Nielsen, aan de voorbeelden van F1.1 gekoppeld, in drie rondes
 * (deur, formulier, pictogrammen). Per regel twee klikken: eerst het probleem (de klas zegt
 * welke regel erbij hoort), dan de naam en de vuistregel. Het beeld hangt alleen af van het
 * kliknummer. Zet `clicks:` op de slide gelijk aan 2 keer het aantal regels van de groep.
 *
 *   <Tien groep="formulier" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = defineProps<{ groep: 'deur' | 'formulier' | 'pictogrammen' }>()

type El =
  | { t: 'knop'; x: string }
  | { t: 'veld'; l: string; w?: string }
  | { t: 'tekst'; x: string; groot?: boolean }
  | { t: 'icoon'; id: string; n?: string }
  | { t: 'deur'; stickers?: string[] }

interface Regel { nr: number; naam: string; regel: string; probleem: string; scene: El[] }

const alle: Record<string, Regel[]> = {
  deur: [
    { nr: 2, naam: 'Spreek de taal van de gebruiker', regel: 'Gebruik woorden, beelden en gewoontes die de gebruiker kent. Een staaf als handvat zegt: trek.', probleem: 'Het handvat zegt trekken. Het moet duwen.', scene: [{ t: 'deur' }] },
    { nr: 8, naam: 'Houd het eenvoudig', regel: 'Elk extra bord, knop of regel leidt af van wat belangrijk is. Laat weg wat niet nodig is.', probleem: 'Vier stickers. Je ziet "duwen" niet.', scene: [{ t: 'deur', stickers: ['Camera', 'Rookvrij', 'Open ma tot vr', 'Fietsen niet hier', 'duwen'] }] },
  ],
  formulier: [
    { nr: 1, naam: 'Laat zien wat er gebeurt', regel: 'Laat binnen een paar seconden zien wat er gebeurt.', probleem: 'Je tikt op Verzenden. Drie seconden niets.', scene: [{ t: 'knop', x: 'Verzenden' }, { t: 'tekst', x: '(niets verandert)' }] },
    { nr: 3, naam: 'Laat de gebruiker de baas zijn', regel: 'Wie per ongeluk iets doet, moet eruit kunnen: ongedaan maken, terug, annuleren.', probleem: 'Wissen wist alles. Terug kan niet.', scene: [{ t: 'veld', l: 'Naam', w: 'Yara' }, { t: 'veld', l: 'Klas', w: '4B' }, { t: 'knop', x: 'Wissen' }] },
    { nr: 5, naam: 'Voorkom fouten', regel: 'Maak een fout onmogelijk, of vraag eerst om bevestiging. Beter dan een melding achteraf.', probleem: 'Elke datum mag. Maar alleen dd/mm/jjjj werkt.', scene: [{ t: 'veld', l: 'Geboortedatum', w: '3 mei 2010' }, { t: 'tekst', x: 'Het formulier laat dit toe' }] },
    { nr: 9, naam: 'Help bij fouten', regel: 'Zeg in gewone taal wat er mis is en wat de gebruiker kan doen.', probleem: '"Fout 17". Wat nu?', scene: [{ t: 'tekst', x: 'Fout 17', groot: true }] },
  ],
  pictogrammen: [
    { nr: 4, naam: 'Doe overal hetzelfde', regel: 'Wat er hetzelfde uitziet, doet hetzelfde. Volg de gewoontes van andere apps.', probleem: 'Twee gelijke kruisjes doen iets anders.', scene: [{ t: 'icoon', id: 'kruisB', n: 'sluit' }, { t: 'icoon', id: 'kruisB', n: 'verwijdert' }] },
    { nr: 6, naam: 'Laat herkennen, niet onthouden', regel: 'Laat zien wat kan. Laat niemand onthouden wat een pictogram doet.', probleem: 'Zes pictogrammen zonder naam. Welke was delen?', scene: [{ t: 'icoon', id: 'delen' }, { t: 'icoon', id: 'prullenbak' }, { t: 'icoon', id: 'kruisA' }, { t: 'icoon', id: 'kruisB' }, { t: 'icoon', id: 'menu' }, { t: 'icoon', id: 'hulp' }] },
    { nr: 7, naam: 'Wees snel voor experts', regel: 'Beginners nemen de lange weg. Ervaren gebruikers willen een snelle weg: sneltoets, snelkoppeling.', probleem: 'Kopie maken: elke keer vier tikken.', scene: [{ t: 'tekst', x: 'menu, Extra, Opties, Kopie maken', groot: true }] },
    { nr: 10, naam: 'Geef hulp waar het nodig is', regel: 'Liefst is hulp niet nodig. Is ze wel nodig, dan kort, doorzoekbaar en bij de taak.', probleem: 'Hulp is een pdf van 212 pagina’s.', scene: [{ t: 'icoon', id: 'hulp' }, { t: 'tekst', x: 'Handleiding.pdf, 212 pagina’s' }] },
  ],
}

const regels = computed(() => alle[props.groep])
const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))
const index = computed(() => Math.min(regels.value.length - 1, Math.floor((klik.value - 1) / 2)))
const huidig = computed(() => (klik.value >= 1 ? regels.value[index.value] : null))
const naam = computed(() => klik.value >= 2 && klik.value % 2 === 0)
</script>

<template>
  <div class="tn">
    <div v-if="huidig" :key="huidig.nr" class="tn-rij">
      <div class="tn-scherm">
        <template v-for="(e, i) in huidig.scene" :key="i">
          <div v-if="e.t === 'deur'" class="tn-deur">
            <span class="tn-handvat" />
            <span v-for="(s, j) in e.stickers ?? []" :key="s" class="tn-sticker" :class="{ 'is-klein': s === 'duwen' }" :style="{ top: `${12 + j * 40}px`, left: `${8 + (j % 2) * 20}px` }">{{ s }}</span>
          </div>
          <div v-else-if="e.t === 'knop'" class="tn-knop">{{ e.x }}</div>
          <div v-else-if="e.t === 'veld'" class="tn-veld"><span>{{ e.l }}</span><b>{{ e.w ?? '' }}</b></div>
          <p v-else-if="e.t === 'tekst'" class="tn-tekst" :class="{ 'is-groot': e.groot }">{{ e.x }}</p>
          <span v-else class="tn-icoon">
            <svg viewBox="0 0 40 40" width="46" height="46" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
              <g v-if="e.id === 'delen'"><circle cx="11" cy="20" r="4" /><circle cx="29" cy="10" r="4" /><circle cx="29" cy="30" r="4" /><path d="M14.5 18l11-6M14.5 22l11 6" /></g>
              <g v-else-if="e.id === 'prullenbak'"><path d="M8 11h24M15 11V7h10v4M11 11l2 22h14l2-22M17 17v10M23 17v10" /></g>
              <g v-else-if="e.id === 'kruisA'"><rect x="6" y="6" width="28" height="28" rx="4" /><path d="M14 14l12 12M26 14L14 26" /></g>
              <g v-else-if="e.id === 'kruisB'"><path d="M10 10l20 20M30 10L10 30" /></g>
              <g v-else-if="e.id === 'menu'"><path d="M8 12h24M8 20h24M8 28h24" /></g>
              <g v-else><circle cx="20" cy="20" r="14" /><path d="M15.500 16c0-6 9-6 9 0 0 3.500-4.500 3.500-4.500 7M20 28.500v.5" /></g>
            </svg>
            <small v-if="e.n">{{ e.n }}</small>
          </span>
        </template>
      </div>
      <div class="tn-tekst-rechts">
        <p class="tn-probleem">{{ huidig.probleem }}</p>
        <template v-if="naam">
          <p class="tn-nr">{{ huidig.nr }}</p>
          <p class="tn-naam">{{ huidig.naam }}</p>
          <p class="tn-regel">{{ huidig.regel }}</p>
        </template>
        <p v-else class="tn-vraag">Welke regel hoort hierbij?</p>
      </div>
    </div>
    <p v-else class="tn-leeg">Eerst het probleem. Welke regel hoort erbij?</p>
  </div>
</template>

<style>
.slidev-layout p.tn-leeg { font-size: 26px; color: var(--c-moss); margin: 20px 0 0; }
.tn-rij { display: grid; grid-template-columns: 360px 1fr; gap: 44px; align-items: start; }
.tn-scherm {
  display: flex; flex-wrap: wrap; gap: 12px; align-content: flex-start; align-items: center;
  min-height: 250px; padding: 18px; background: #fff; color: var(--c-ink);
  border: 3px solid var(--c-sage); border-radius: var(--r-sm);
}
.tn-deur { position: relative; width: 150px; height: 220px; background: var(--c-forest); border-radius: 4px; }
.tn-handvat { position: absolute; right: 14px; top: 70px; width: 14px; height: 80px; background: var(--c-cream); border-radius: 7px; }
.tn-sticker { position: absolute; font-size: 14px; max-width: 100px; line-height: 1.1; font-weight: 700; background: var(--c-cream); color: var(--c-ink); padding: 1px 6px; border-radius: 3px; }
.tn-sticker.is-klein { top: 190px !important; left: 10px !important; font-weight: 300; background: var(--c-sage); color: var(--c-ink); }
.tn-knop { font-size: 22px; font-weight: 700; background: var(--c-forest); color: var(--c-cream); padding: 6px 20px; border-radius: var(--r-sm); }
.tn-veld { display: flex; gap: 10px; align-items: center; width: 100%; font-size: 20px; }
.tn-veld span { width: 150px; }
.tn-veld b { flex: 1; border: 2px solid var(--c-sage); border-radius: 4px; padding: 2px 8px; font-weight: 400; min-height: 30px; }
.slidev-layout p.tn-tekst { margin: 0; width: 100%; font-size: 20px; color: var(--c-moss); }
.slidev-layout p.tn-tekst.is-groot { font-size: 30px; font-weight: 900; color: var(--c-ink); }
.tn-icoon { display: inline-flex; flex-direction: column; align-items: center; color: var(--c-forest); border: 2px solid var(--c-forest); border-radius: var(--r-sm); padding: 4px; }
.tn-icoon small { font-size: 16px; font-weight: 700; }
.slidev-layout p.tn-probleem { font-size: 30px; font-weight: 900; line-height: 1.2; margin: 0 0 14px; }
.slidev-layout p.tn-vraag { font-size: 26px; color: var(--c-moss); margin: 0; }
.slidev-layout p.tn-nr { font-size: 90px; font-weight: 900; line-height: 0.9; color: var(--c-forest); margin: 0; }
.slidev-layout p.tn-naam { font-size: 34px; font-weight: 900; margin: 4px 0 8px; background: var(--c-sunflower); display: inline-block; border-radius: var(--r-sm); padding: 0 8px; }
.slidev-layout p.tn-regel { font-size: 24px; line-height: 1.3; margin: 0; }
@container dia (max-width: 700px) {
  .tn-rij { grid-template-columns: 1fr; gap: 16px; }
  .tn-sticker { font-size: 16px; }
  .tn-veld span { width: 110px; }
  .slidev-layout p.tn-probleem { font-size: 24px; }
  .slidev-layout p.tn-nr { font-size: 64px; }
  .slidev-layout p.tn-naam { font-size: 28px; }
  .slidev-layout p.tn-regel { font-size: 22px; }
  .slidev-layout p.tn-vraag, .slidev-layout p.tn-leeg { font-size: 22px; }
}
</style>
