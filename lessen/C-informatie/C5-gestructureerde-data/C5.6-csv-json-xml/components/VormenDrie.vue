<script setup lang="ts">
/**
 * Dezelfde gegevens in drie bestandsvormen naast elkaar: CSV, JSON en XML.
 * Klik 0: de twee leerlingen in drie vormen. Klik 1: Noors woonplaats licht op in alle drie.
 * Klik 2: het woord "woonplaats" licht op, met een telling per vorm. Klik 3: Sam krijgt meer dan
 * één cijfer: CSV moet Sam herhalen, JSON en XML zetten een lijst in Sam.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 3` op de slide.
 * De gegevens zijn die van leerlingen.csv, .json en .xml (C5.6), zonder de kolom leerling_id om ruimte te besparen.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Stuk = string | [string, string]   // tekst, of [tekst, sleutel]
type Regel = Stuk[]

const { $clicks } = useSlideContext()
const k = computed(() => Math.min(3, Math.max(0, $clicks.value ?? 0)))

const vlak = {
  csv: [
    ['voornaam,klas,', ['woonplaats', 'naam']],
    ['Sam,4H,Zeist'],
    ['Noor,4V,', ['Utrecht', 'waarde']],
  ] as Regel[],
  json: [
    ['['],
    ['  {'],
    ['    "voornaam": "Sam",'],
    ['    "klas": "4H",'],
    ['    "', ['woonplaats', 'naam'], '": "Zeist"'],
    ['  },'],
    ['  {'],
    ['    "voornaam": "Noor",'],
    ['    "klas": "4V",'],
    ['    "', ['woonplaats', 'naam'], '": "', ['Utrecht', 'waarde'], '"'],
    ['  }'],
    [']'],
  ] as Regel[],
  xml: [
    ['<leerlingen>'],
    ['  <leerling>'],
    ['    <voornaam>Sam</voornaam>'],
    ['    <klas>4H</klas>'],
    ['    <', ['woonplaats', 'naam'], '>Zeist</', ['woonplaats', 'naam'], '>'],
    ['  </leerling>'],
    ['  <leerling>'],
    ['    <voornaam>Noor</voornaam>'],
    ['    <klas>4V</klas>'],
    ['    <', ['woonplaats', 'naam'], '>', ['Utrecht', 'waarde'], '</', ['woonplaats', 'naam'], '>'],
    ['  </leerling>'],
    ['</leerlingen>'],
  ] as Regel[],
}

const genest = {
  csv: [
    ['voornaam,vak,cijfer'],
    [['Sam', 'dubbel'], ',Wiskunde,6.5'],
    [['Sam', 'dubbel'], ',Engels,7.0'],
  ] as Regel[],
  json: [
    ['{'],
    ['  "voornaam": "Sam",'],
    ['  "cijfers": [', ['6.5, 7.0', 'lijst'], ']'],
    ['}'],
  ] as Regel[],
  xml: [
    ['<leerling>'],
    ['  <voornaam>Sam</voornaam>'],
    ['  <cijfers>'],
    ['    <cijfer>6.5</cijfer>'],
    ['    <cijfer>7.0</cijfer>'],
    ['  </cijfers>'],
    ['</leerling>'],
  ] as Regel[],
}

const panelen = [
  { id: 'csv', titel: 'CSV', noot: ['1 keer', 'Sam staat twee keer'] },
  { id: 'json', titel: 'JSON', noot: ['2 keer', 'Eén lijst in Sam'] },
  { id: 'xml', titel: 'XML', noot: ['4 keer', 'Eén lijst in Sam'] },
]

const regels = (id: string): Regel[] => (k.value === 3 ? genest : vlak)[id as keyof typeof vlak]
const stuk = (s: Stuk) => (typeof s === 'string' ? { t: s, s: '' } : { t: s[0], s: s[1] })
const aan = (sleutel: string) =>
  (k.value === 1 && sleutel === 'waarde') || (k.value === 2 && sleutel === 'naam') ||
  (k.value === 3 && (sleutel === 'dubbel' || sleutel === 'lijst'))

const kop = computed(() => [
  'Dezelfde twee leerlingen in drie bestanden.',
  'Waar staat Noors woonplaats?',
  'Hoe vaak staat het woord woonplaats erin?',
  'Wat als Sam meer dan één cijfer heeft?',
][k.value])
</script>

<template>
  <div class="vd">
    <div class="vd-vraag">{{ kop }}</div>
    <div class="vd-rij">
      <div v-for="p in panelen" :key="p.id" class="vd-paneel">
        <div class="vd-titel">{{ p.titel }}</div>
        <pre class="vd-code"><template v-for="(r, i) in regels(p.id)" :key="i"><template v-for="(s, j) in r" :key="j"><span :class="{ 'vd-aan': aan(stuk(s).s) }">{{ stuk(s).t }}</span></template>{{ '\n' }}</template></pre>
        <div class="vd-noot" :class="{ 'is-zichtbaar': k >= 2 }">{{ k === 3 ? p.noot[1] : p.noot[0] }}</div>
      </div>
    </div>
  </div>
</template>

<style>
.vd-vraag { font-size: 26px; font-weight: 700; color: var(--c-forest); min-height: 38px; }
.vd-rij { display: grid; grid-template-columns: 0.85fr 1fr 1.25fr; gap: 0 18px; margin-top: 12px; }
.vd-titel { font-weight: 900; font-size: 22px; color: var(--c-forest); margin-bottom: 4px; }
.slidev-layout pre.vd-code { margin: 0; font-family: var(--f-mono); font-size: 14px; line-height: 1.42; background: var(--c-track); border-radius: var(--r-sm); padding: 10px 12px; white-space: pre; overflow: hidden; color: var(--c-ink); min-height: 215px; }
.vd-aan { background: var(--c-sunflower); border-radius: 3px; font-weight: 700; }
.vd-noot { margin-top: 8px; font-size: 22px; font-weight: 700; color: var(--c-moss); opacity: 0; min-height: 30px; }
.vd-noot.is-zichtbaar { opacity: 1; }
@container dia (max-width: 700px) {
  .vd-rij { grid-template-columns: minmax(0, 1fr); gap: 12px 0; }
  .slidev-layout pre.vd-code { font-size: 16px; min-height: 0; overflow-x: auto; max-width: 100%; box-sizing: border-box; }
  .vd-vraag { font-size: 22px; }
}
</style>
