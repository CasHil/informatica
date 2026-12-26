<script setup lang="ts">
/**
 * Een DNS-opzoeking als berichtenreeks tussen vrager, resolver en drie soorten servers.
 * Elke klik toont één bericht. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks:` op de slide gelijk aan het aantal berichten: 8 bij "vol", 2 bij "antwoord", 4 bij "verwijzing".
 *
 *   <DnsKetting />                          de resolver weet nog niets: 8 berichten
 *   <DnsKetting scenario="antwoord" />      dezelfde naam nog eens: antwoord uit het geheugen, 2 berichten
 *   <DnsKetting scenario="verwijzing" />    andere naam, zelfde domein: 4 berichten
 */
import { computed } from 'vue'
import { useStap } from '../../../../../addon/gedeeld/stap'
import { usePodium } from '../../../../../addon/gedeeld/podium'
import { vind } from '../../../../../addon/gedeeld/vind'

const props = withDefaults(defineProps<{
  scenario?: 'vol' | 'antwoord' | 'verwijzing'
  at?: number
}>(), { scenario: 'vol', at: 1 })

// Breedte van het podium: 960 in de dia's. Op een smalle telefoon krijgt de tekening de breedte van het podium,
// blijven de letters op ware grootte en staan de kopjes om en om op twee regels.
const { breedte, smal, W } = usePodium()
const kolommen = computed(() => {
  const x = smal.value ? [35, 120, 205, 290, 368].map(v => (v * W.value) / 435) : [75, 255, 435, 615, 775]
  return [
    { id: 'jij', naam: 'Jij', x: x[0] },
    { id: 'res', naam: 'resolver', x: x[1] },
    { id: 'wortel', naam: 'wortelserver', x: x[2] },
    { id: 'tld', naam: '.example', x: x[3] },
    { id: 'dom', naam: 'domeinserver', x: x[4] },
  ]
})
const kolom = (id: string) => vind(kolommen.value, k => k.id === id)
const kop = (k: { id: string; naam: string }) => (k.id === 'jij' ? vrager.value : k.naam)
const koptop = (i: number) => (smal.value && i % 2 === 1 ? 40 : 4)
const kopbreed = (k: { id: string; naam: string }) => (smal.value ? kop(k).length * 9 + 18 : 116)
// Tekst bij een pijl: midden tussen de kolommen, maar binnen de tekening.
const tekstbreed = (t: string) => t.length * 8.7 + 16
const tekstx = (b: { van: string; naar: string; tekst: string }) => {
  const mid = (kolom(b.van).x + kolom(b.naar).x) / 2
  if (!smal.value) return mid
  const half = tekstbreed(b.tekst) / 2
  return Math.min(W.value - half - 2, Math.max(half + 2, mid))
}

interface Bericht { van: string; naar: string; tekst: string; zeg: string; antwoord?: boolean; adres?: boolean }

const alle = computed<Bericht[]>(() => {
  if (props.scenario === 'antwoord') return [
    { van: 'jij', naar: 'res', tekst: 'www.fietsclub.example?', zeg: 'Noor vraagt hetzelfde als jij een minuut eerder.' },
    { van: 'res', naar: 'jij', tekst: '203.0.113.50 (uit geheugen)', zeg: 'De resolver heeft het antwoord onthouden en vraagt geen enkele server. Twee berichten.', antwoord: true, adres: true },
  ]
  if (props.scenario === 'verwijzing') return [
    { van: 'jij', naar: 'res', tekst: 'mail.fietsclub.example?', zeg: 'Noor vraagt een andere naam in hetzelfde domein.' },
    { van: 'res', naar: 'dom', tekst: 'mail.fietsclub.example?', zeg: 'De resolver onthield wie fietsclub.example kent. Wortel en .example slaat hij over.' },
    { van: 'dom', naar: 'res', tekst: '203.0.113.51', zeg: 'De server van het domein kent het adres van mail.', antwoord: true, adres: true },
    { van: 'res', naar: 'jij', tekst: '203.0.113.51', zeg: 'Vier berichten in plaats van acht.', antwoord: true, adres: true },
  ]
  return [
    { van: 'jij', naar: 'res', tekst: 'www.fietsclub.example?', zeg: 'Jij weet alleen de naam en vraagt de resolver om het adres.' },
    { van: 'res', naar: 'wortel', tekst: 'www.fietsclub.example?', zeg: 'De resolver begint altijd bij de wortelserver.' },
    { van: 'wortel', naar: 'res', tekst: 'vraag de .example-server', zeg: 'De wortelserver kent het adres niet, maar wel wie .example kent.', antwoord: true },
    { van: 'res', naar: 'tld', tekst: 'www.fietsclub.example?', zeg: 'De resolver stelt dezelfde vraag aan de .example-server.' },
    { van: 'tld', naar: 'res', tekst: 'vraag fietsclub.example', zeg: 'Ook die kent het adres niet, maar wel wie fietsclub.example kent.', antwoord: true },
    { van: 'res', naar: 'dom', tekst: 'www.fietsclub.example?', zeg: 'Nu de server van het domein zelf.' },
    { van: 'dom', naar: 'res', tekst: '203.0.113.50', zeg: 'Eindelijk een adres in plaats van een verwijzing.', antwoord: true, adres: true },
    { van: 'res', naar: 'jij', tekst: '203.0.113.50', zeg: 'De resolver geeft het adres aan jou en onthoudt het.', antwoord: true, adres: true },
  ]
})

const stap = useStap(props, () => alle.value.length)
const rij = computed(() => (smal.value ? 34 : 28))
const top = computed(() => (smal.value ? 104 : 62))
const hoogte = computed(() => top.value + alle.value.length * rij.value + 10)
const vrager = computed(() => (props.scenario === 'vol' ? 'Jij' : 'Noor'))
const beginzin = {
  vol: 'Welke server vraagt de resolver als eerste?',
  antwoord: 'Hoeveel servers moet de resolver nu vragen?',
  verwijzing: 'Noor vraagt een andere naam. Welke servers vraagt de resolver?',
}
const zin = computed(() => (stap.value === 0
  ? beginzin[props.scenario]
  : alle.value[stap.value - 1].zeg))
const pijl = (b: Bericht) => {
  const a = kolom(b.van).x
  const c = kolom(b.naar).x
  const r = c > a ? -1 : 1
  return `${c},0 ${c + 9 * r},-5 ${c + 9 * r},5`
}
</script>

<template>
  <div class="dk">
    <svg :viewBox="`0 0 ${W} ${hoogte}`" :width="W" :height="hoogte" role="img" aria-label="Berichten van een DNS-opzoeking tussen vrager, resolver en servers">
      <g v-for="(k, i) in kolommen" :key="k.id">
        <line :x1="k.x" :x2="k.x" :y1="smal ? koptop(i) + 34 : 40" :y2="hoogte" stroke="var(--c-sage)" stroke-width="3" />
        <rect :x="k.x - kopbreed(k) / 2" :y="koptop(i)" :width="kopbreed(k)" height="34" rx="6" fill="var(--c-forest)" />
        <text :x="k.x" :y="koptop(i) + 23" text-anchor="middle" class="dk-kop">{{ kop(k) }}</text>
      </g>
      <g v-for="(b, i) in alle.slice(0, stap)" :key="i" :transform="`translate(0, ${top + i * rij})`">
        <line :x1="kolom(b.van).x" :x2="kolom(b.naar).x" y1="0" y2="0" :stroke="b.antwoord ? 'var(--c-moss)' : 'var(--c-forest)'" stroke-width="3" :stroke-dasharray="b.antwoord ? '7 4' : ''" />
        <polygon :points="pijl(b)" :fill="b.antwoord ? 'var(--c-moss)' : 'var(--c-forest)'" />
        <rect
          v-if="b.adres"
          :x="tekstx(b) - (smal ? tekstbreed(b.tekst) / 2 : b.tekst.length * 4.6 + 8)" :y="smal ? -25 : -22" :width="smal ? tekstbreed(b.tekst) : b.tekst.length * 9.2 + 16" :height="smal ? 24 : 20" rx="4" fill="var(--c-sunflower)"
        />
        <text :x="tekstx(b)" y="-7" text-anchor="middle" class="dk-t">{{ b.tekst }}</text>
      </g>
    </svg>
    <p class="dk-zin">{{ zin }}</p>
  </div>
</template>

<style>
.dk { margin-top: 4px; }
.dk-kop { font-size: 16px; font-weight: 700; fill: var(--c-cream); font-family: var(--f-sans); }
.dk-t { font-size: 15px; font-weight: 700; fill: var(--c-ink); font-family: var(--f-sans); }
.slidev-layout p.dk-zin { font-size: 22px; min-height: 2.6em; margin-top: 10px; max-width: 848px; }
@container dia (max-width: 700px) {
  .dk-kop, .dk-t { font-size: 16px; }
  .slidev-layout p.dk-zin { max-width: 100%; }
}
</style>
