<script setup lang="ts">
/**
 * Het zaad (seed) van een willekeurige-getallengenerator. De computer verzint geen echt toeval: hij
 * rekent een reeks getallen uit, beginnend bij één startgetal, het zaad. Hetzelfde zaad geeft
 * dezelfde reeks, een ander zaad een andere reeks. Hier trekt elke rit vijf getallen tussen 0 en 1;
 * een getal onder 1/3 betekent een rood licht. De getallen komen uit een kleine generator in dit
 * onderdeel zelf (geen Math.random), dus ze zijn bij elke keer openen gelijk. Het beeld hangt alleen
 * af van het kliknummer.
 *
 *   <ZaadToeval />         zet `clicks: 4` op de slide
 *   Props: zaden (het zaad van rit 1, 2 en 3)
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ zaden?: number[]; at?: number }>(), { zaden: () => [7, 7, 12], at: 1 })
const { $clicks } = useSlideContext()
const STAPPEN = 4
const stap = computed(() => Math.min(STAPPEN, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

/** Een kleine generator (mulberry32): zelfde zaad, zelfde getallen. */
function generator(zaad: number) {
  let a = zaad >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const LICHTEN = 5
// always three rides: fewer seeds repeat the last one, more are ignored
const drieZaden = computed(() => [0, 1, 2].map((i) => props.zaden[Math.min(i, props.zaden.length - 1)] ?? 7))
const ritten = computed(() => drieZaden.value.map((zaad, i) => {
  const r = generator(zaad)
  const getallen = Array.from({ length: LICHTEN }, () => r())
  const rood = getallen.map((g) => g < 1 / 3)
  return { nr: i + 1, zaad, getallen, rood, wacht: rood.filter(Boolean).length }
}))
const zichtbaar = computed(() => Math.min(3, stap.value))
const gelijk = (a: number, b: number) => ritten.value[a].getallen.every((g, i) => g === ritten.value[b].getallen[i])
const fmt = (x: number) => new Intl.NumberFormat('nl-NL', { minimumFractionDigits: 3, maximumFractionDigits: 3 }).format(x)

const tekst = computed(() => {
  const s = stap.value
  const r = ritten.value
  if (s === 0) return 'Een computer kan niet echt dobbelen. Hij rekent getallen uit die willekeurig lijken, en begint daarbij bij één startgetal: het zaad. Hier trekt een rit vijf getallen, voor vijf stoplichten. Onder 1/3 is een licht rood.'
  if (s === 1) return `Rit 1 met zaad ${r[0].zaad}: de vijf getallen hierboven. ${r[0].wacht === 0 ? 'Geen enkel licht is rood.' : `${r[0].wacht} ${r[0].wacht === 1 ? 'licht is' : 'lichten zijn'} rood (onder 0,333): ${r[0].wacht} ${r[0].wacht === 1 ? 'minuut' : 'minuten'} wachten.`}`
  if (s === 2) return gelijk(0, 1)
    ? `Rit 2 met hetzelfde zaad ${r[1].zaad}: precies dezelfde vijf getallen, en dus dezelfde rit. Het lijkt toeval, maar het is een vaste reeks.`
    : `Rit 2 met zaad ${r[1].zaad}: andere getallen dan rit 1.`
  if (s === 3) return gelijk(0, 2)
    ? `Rit 3 met zaad ${r[2].zaad}: dezelfde getallen als rit 1, want het zaad is hetzelfde.`
    : `Rit 3 met een ander zaad, ${r[2].zaad}: andere getallen, en ${r[2].wacht} ${r[2].wacht === 1 ? 'minuut' : 'minuten'} wachten in plaats van ${r[0].wacht}.`
  return 'Dus: kies je zelf een zaad, dan kun je een simulatie precies herhalen en het resultaat van een ander nakijken. Wil je juist elke keer een andere rit, dan neem je elke keer een ander zaad (of laat je Python er zelf een kiezen).'
})
</script>

<template>
  <div class="zt">
    <div v-for="(r, i) in ritten" v-show="i < zichtbaar" :key="r.nr" class="zt-rit" :class="{ 'is-nu': stap === i + 1 }">
      <div class="zt-kop"><b>Rit {{ r.nr }}</b><code>zaad {{ r.zaad }}</code></div>
      <div class="zt-getallen">
        <div v-for="(g, k) in r.getallen" :key="k" class="zt-licht" :class="r.rood[k] ? 'is-rood' : 'is-groen'">
          <span class="zt-bol" />
          <span class="zt-g">{{ fmt(g) }}</span>
        </div>
      </div>
      <div class="zt-uit">{{ r.wacht }} {{ r.wacht === 1 ? 'minuut' : 'minuten' }} wachten</div>
    </div>
    <p v-if="zichtbaar === 0" class="zt-leeg">Nog geen ritten. Klik op Volgende.</p>
    <p class="zt-tekst">{{ tekst }}</p>
  </div>
</template>

<style scoped>
.zt { width: 848px; max-width: 100%; margin-top: 4px; }
.zt-rit { display: grid; grid-template-columns: 130px 1fr 150px; gap: 10px; align-items: center; background: var(--c-sage); color: var(--c-ink); border-radius: var(--r-sm); padding: 8px 12px; margin-bottom: 8px; }
.zt-rit.is-nu { box-shadow: 0 0 0 4px var(--c-forest); }
.zt-kop { display: flex; flex-direction: column; font-size: 20px; }
.zt-kop code { font-family: var(--f-mono); font-size: 17px; }
.zt-getallen { display: flex; gap: 8px; flex-wrap: wrap; }
.zt-licht { display: flex; align-items: center; gap: 6px; background: var(--c-cream); border-radius: 8px; padding: 4px 8px; }
.zt-bol { width: 16px; height: 16px; border-radius: 50%; }
.zt-licht.is-rood .zt-bol { background: #d62828; }
.zt-licht.is-groen .zt-bol { background: #3f6a4b; }
.zt-g { font-family: var(--f-mono); font-size: 18px; font-weight: 700; }
.zt-uit { font-size: 18px; font-weight: 700; text-align: right; }
.zt-leeg { font-size: 18px; color: var(--c-moss); }
.zt-tekst { margin: 10px 0 0; font-size: 19px; line-height: 1.4; min-height: 4.3em; }
@media (max-width: 700px) { .zt-rit { grid-template-columns: 1fr; } .zt-uit { text-align: left; } }
</style>
