<script setup lang="ts">
/**
 * Twee leerlingen bouwen hetzelfde programma en krijgen dezelfde foute uitvoer.
 * Finn typte alles en voerde één keer uit; Yara voerde uit na elke functie.
 * Elk blok is een stuk van het programma, zo hoog als het aantal regels.
 * Per klik licht het zoekgebied op: de regels waarin de fout kan zitten.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <Zoekgebied />        zet `clicks: 3` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 3))

const blokken = [
  { naam: 'vraag_spul', regels: 4 },
  { naam: 'toon_lijst', regels: 5 },
  { naam: 'tel_spullen', regels: 6 },
  { naam: 'hoofdprogramma', regels: 16 },
]
const totaal = blokken.reduce((som, b) => som + b.regels, 0)
const kolommen = computed(() => [
  {
    wie: 'Finn',
    hoe: 'typte alles, voerde één keer uit',
    blokken: blokken.map(b => ({ ...b, werkte: false, zoek: stap.value >= 1 })),
    zoek: stap.value >= 1 ? `${totaal} regels` : '?',
  },
  {
    wie: 'Yara',
    hoe: 'voerde uit na elke functie',
    blokken: blokken.map(b => ({ ...b, werkte: b.naam !== 'tel_spullen', zoek: stap.value >= 2 && b.naam === 'tel_spullen' })),
    zoek: stap.value >= 2 ? '6 regels' : '?',
  },
])
const zinnen = [
  'Noor heeft twee spullen. Het scherm zegt 1. Hoeveel regels moet je nalezen?',
  'Finn weet niet welk deel werkte. De fout kan overal zitten.',
  'Bij Yara werkte alles, tot de laatste functie. Daar zit de fout.',
  'De fout zit in wat nieuw is sinds de laatste keer dat het werkte.',
]
</script>

<template>
  <div class="zg">
    <div v-for="k in kolommen" :key="k.wie" class="zg-kolom">
      <div class="zg-wie"><b>{{ k.wie }}</b> {{ k.hoe }}</div>
      <div class="zg-rij">
        <div class="zg-stapel">
          <div
            v-for="b in k.blokken" :key="b.naam" class="zg-blok"
            :class="{ 'is-zoek': b.zoek, 'is-werkte': b.werkte }"
            :style="{ height: `${b.regels * 8 + 12}px` }"
          >
            <span class="zg-naam">{{ b.naam }}</span>
            <span class="zg-tag">{{ b.werkte ? 'werkte al' : 'nieuw' }} · {{ b.regels }} regels</span>
          </div>
        </div>
        <div class="zg-kant">
          <div class="zg-scherm">Noor heeft <b>1</b> spullen van mij</div>
          <div class="zg-verwacht">verwacht: 2</div>
          <div class="zg-kop">Zoekgebied</div>
          <div class="zg-getal" :class="{ 'is-aan': k.zoek !== '?' }">{{ k.zoek }}</div>
        </div>
      </div>
    </div>
    <p class="zg-zeg">{{ zinnen[stap] }}</p>
  </div>
</template>

<style>
.zg { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 36px; margin-top: 0; }
.zg-wie { font-size: 18px; margin-bottom: 8px; color: var(--c-ink); }
.zg-wie b { font-weight: 900; color: var(--c-forest); }
.zg-rij { display: grid; grid-template-columns: 216px 1fr; gap: 14px; }
.zg-stapel { display: flex; flex-direction: column; gap: 5px; }
.zg-blok {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 10px;
  border-radius: var(--r-sm);
  background: var(--c-sage);
  box-shadow: inset 0 0 0 3px var(--c-sage);
  transition: background-color 0.3s ease, box-shadow 0.3s ease;
}
.zg-blok.is-werkte { background: transparent; box-shadow: inset 0 0 0 2px #625f55; }
.zg-blok.is-zoek { background: var(--c-sunflower); box-shadow: inset 0 0 0 3px var(--c-sunflower); }
.zg-naam { font-family: var(--f-mono); font-size: 15px; font-weight: 700; color: var(--c-ink); line-height: 1.2; }
.zg-tag { font-size: 13px; font-weight: 700; color: var(--c-forest); line-height: 1.2; }
.zg-blok.is-zoek .zg-tag { color: var(--c-ink); }
.zg-scherm {
  font-family: var(--f-mono);
  font-size: 14px;
  line-height: 1.35;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm);
  padding: 8px 10px;
}
.zg-scherm b { color: var(--c-sunflower); }
.zg-verwacht { font-size: 15px; font-weight: 700; color: var(--c-moss); margin-top: 4px; }
.zg-kop { font-size: 15px; font-weight: 700; color: var(--c-moss); margin-top: 26px; }
.zg-getal { font-size: 34px; font-weight: 900; color: #625f55; line-height: 1.1; transition: color 0.3s ease; }
.zg-getal.is-aan { color: var(--c-forest); }
.slidev-layout p.zg-zeg {
  grid-column: 1 / -1;
  font-size: 21px;
  line-height: 1.3;
  margin: 4px 0 0;
  max-width: none;
  min-height: 1.4em;
}
</style>

<style>
@container dia (max-width: 700px) {
  .zg { grid-template-columns: minmax(0, 1fr); gap: 14px; }
  .zg-wie { font-size: 18px; }
  .zg-naam, .zg-tag, .zg-scherm, .zg-verwacht, .zg-kop { font-size: 16px; }
  .zg-kop { margin-top: 12px; }
  .zg-rij { grid-template-columns: 216px minmax(0, 1fr); }
}
</style>
