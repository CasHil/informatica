<script setup lang="ts">
/**
 * K2.2: de XOR-poort. Boven staat de tabel van OR naast die van XOR (ze verschillen in de
 * rij 1, 1). Daaronder staat een schakeling die XOR bouwt uit OR, AND en NOT:
 * (A OR B) AND NOT (A AND B). Stap 0 en 1 gaan over de tabellen, stap 2 toont de
 * schakeling, stap 3 tot en met 6 laten de vier standen van A en B door de schakeling
 * lopen, stap 7 geeft het oordeel. Het beeld hangt alleen af van het kliknummer.
 *
 *   <XorPoort />   zet `clicks: 7` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const STAPPEN = 7
const stap = computed(() => Math.min(STAPPEN, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const STANDEN = [[0, 0], [0, 1], [1, 0], [1, 1]]
const OR = ([a, b]: number[]) => (a | b)
const XOR = ([a, b]: number[]) => (a ^ b)
const rij = computed(() => (stap.value >= 3 ? Math.min(3, stap.value - 3) : -1))
const toonSchakeling = computed(() => stap.value >= 2)

const w = computed(() => {
  const r = rij.value
  if (r < 0) return null
  const [a, b] = STANDEN[r]
  const of = a | b
  const en = a & b
  const niet = en ? 0 : 1
  return { a, b, of, en, niet, uit: of & niet }
})
const kleur = (v: number | undefined) => (v === undefined ? 'draad' : v ? 'draad aan' : 'draad nul')

const tekst = computed(() => {
  const s = stap.value
  if (s === 0) return 'OR en XOR lijken op elkaar. Beide geven 1 als er een 1 binnenkomt, en bij 0 en 0 geven ze allebei 0. Kijk goed naar de vier rijen van beide tabellen.'
  if (s === 1) return 'Het verschil zit in de laatste rij. Bij 1 en 1 geeft OR een 1, maar XOR een 0. XOR betekent "het een of het ander, maar niet allebei": 1 als de ingangen verschillen.'
  if (s === 2) return 'XOR is te bouwen met poorten die je al kent. De OR vindt "minstens één 1". De AND met NOT erachter (een NAND) is alleen 0 bij 1 en 1. De laatste AND laat alleen een 1 door als beide kloppen.'
  if (s <= 6 && w.value) {
    const v = w.value
    const stand = `A = ${v.a} en B = ${v.b}`
    const s2 = v.a === 1 && v.b === 1
      ? `De OR geeft 1, maar de AND geeft ook 1 en de NOT draait dat om naar 0. De laatste AND krijgt 1 en 0, dus de uitkomst is 0. Hier verschilt XOR van OR.`
      : v.a === 0 && v.b === 0
        ? `De OR geeft 0, de AND geeft 0 en de NOT maakt daar 1 van. De laatste AND krijgt 0 en 1, dus de uitkomst is 0.`
        : `De OR geeft 1, de AND geeft 0 en de NOT maakt daar 1 van. De laatste AND krijgt twee keer 1, dus de uitkomst is 1.`
    return `${stand}. ${s2}`
  }
  return 'De schakeling geeft precies de kolom van XOR: 0, 1, 1, 0. Met alleen AND, OR en NOT heb je dus XOR gebouwd.'
})
</script>

<template>
  <div class="xp">
    <div class="xp-tabellen">
      <table v-for="t in [{ n: 'OR', f: OR }, { n: 'XOR', f: XOR }]" :key="t.n" class="xp-tabel">
        <caption>{{ t.n }}</caption>
        <thead><tr><th>A</th><th>B</th><th>uit</th></tr></thead>
        <tbody>
          <tr v-for="(s, i) in STANDEN" :key="i" :class="{ 'is-nu': rij === i, 'is-verschil': i === 3 && stap === 1 }">
            <td>{{ s[0] }}</td><td>{{ s[1] }}</td>
            <td class="xp-uit" :class="{ 'is-een': t.f(s) === 1 }">{{ t.f(s) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <svg v-if="toonSchakeling" class="xp-svg" viewBox="0 0 800 230" role="img" aria-label="XOR gebouwd uit OR, AND, NOT en AND">
      <!-- invoerdraden -->
      <g :class="kleur(w?.a)"><path d="M60,40 H200 M110,40 V145 H200" /></g>
      <g :class="kleur(w?.b)"><path d="M60,175 H200 M150,175 V65 H200" /></g>
      <circle cx="110" cy="40" r="4" class="xp-punt" /><circle cx="150" cy="175" r="4" class="xp-punt" />
      <!-- tussendraden -->
      <g :class="kleur(w?.of)"><path d="M290,52 H520 V90 H560" /></g>
      <g :class="kleur(w?.en)"><path d="M290,160 H350" /></g>
      <g :class="kleur(w?.niet)"><path d="M430,160 H520 V120 H560" /></g>
      <g :class="kleur(w?.uit)"><path d="M650,105 H730" /></g>
      <!-- dozen -->
      <g class="xp-doos"><rect x="200" y="22" width="90" height="60" rx="10" /><text x="245" y="58">OR</text></g>
      <g class="xp-doos"><rect x="200" y="130" width="90" height="60" rx="10" /><text x="245" y="166">AND</text></g>
      <g class="xp-doos"><rect x="350" y="130" width="80" height="60" rx="10" /><text x="390" y="166">NOT</text></g>
      <g class="xp-doos"><rect x="560" y="75" width="90" height="60" rx="10" /><text x="605" y="111">AND</text></g>
      <!-- namen en waarden -->
      <text x="30" y="46" class="xp-naam">A</text><text x="30" y="181" class="xp-naam">B</text>
      <text x="745" y="111" class="xp-naam xp-uitnaam">XOR</text>
      <template v-if="w">
        <text x="72" y="30" class="xp-w">{{ w.a }}</text><text x="72" y="165" class="xp-w">{{ w.b }}</text>
        <text x="305" y="44" class="xp-w">{{ w.of }}</text><text x="305" y="152" class="xp-w">{{ w.en }}</text>
        <text x="445" y="152" class="xp-w">{{ w.niet }}</text><text x="680" y="97" class="xp-w xp-groot">{{ w.uit }}</text>
      </template>
    </svg>
    <p class="xp-tekst">{{ tekst }}</p>
  </div>
</template>

<style scoped>
.xp { width: 880px; max-width: 100%; }
.xp-tabellen { display: flex; gap: 40px; flex-wrap: wrap; }
.xp-tabel { border-collapse: separate; border-spacing: 3px; font: 800 20px ui-monospace, Menlo, monospace; }
.xp-tabel caption { font: 800 20px system-ui, sans-serif; color: var(--c-forest, #1f1d52); text-align: left; padding-bottom: 2px; }
.xp-tabel th { font-size: 15px; color: #5F5D84; }
.xp-tabel td { text-align: center; min-width: 44px; height: 32px; background: rgb(214 211 232 / 0.35); border-radius: 6px; }
.xp-tabel td.xp-uit { background: transparent; border: 2px solid rgb(31 29 82 / 0.2); }
.xp-tabel td.xp-uit.is-een { background: var(--c-sage, #d6d3e8); border-color: transparent; }
.xp-tabel tr.is-nu td { box-shadow: 0 0 0 3px #d62828; }
.xp-tabel tr.is-verschil td { box-shadow: 0 0 0 3px #d62828; }
.xp-svg { width: 100%; max-width: 800px; height: auto; margin-top: 6px; }
.draad path { fill: none; stroke: rgb(31 29 82 / 0.3); stroke-width: 4; transition: stroke 300ms ease; }
.draad.aan path { stroke: #d62828; }
.draad.nul path { stroke: #1f1d52; }
.xp-punt { fill: var(--c-forest, #1f1d52); }
.xp-doos rect { fill: var(--c-sage, #d6d3e8); stroke: var(--c-forest, #1f1d52); stroke-width: 3; }
.xp-doos text { font: 800 22px system-ui, sans-serif; text-anchor: middle; fill: var(--c-forest, #1f1d52); }
.xp-naam { font: 800 22px system-ui, sans-serif; fill: var(--c-forest, #1f1d52); }
.xp-w { font: 800 20px ui-monospace, Menlo, monospace; fill: #1f1d52; }
.xp-groot { font-size: 26px; }
.xp-tekst { margin: 8px 0 0; font-size: 20px; line-height: 1.4; min-height: 4.2em; }
@media (max-width: 640px) { .xp-tekst { font-size: 17px; } }
@container dia (max-width: 700px) {
  .xp-tabellen { gap: 12px 24px; }
  .xp-tabel { width: auto; }
  .xp-tabel th, .xp-tabel td { padding: 0 !important; min-width: 40px; }
  .xp-uitnaam { transform: translateX(-14px); }
  .xp-tabel th { font-size: 16px; }
  .xp-doos text { font-size: 30px; }
  .xp-naam { font-size: 30px; }
  .xp-w { font-size: 30px; }
  .xp-groot { font-size: 32px; }
  .xp-tekst { font-size: 20px; }
}
</style>
