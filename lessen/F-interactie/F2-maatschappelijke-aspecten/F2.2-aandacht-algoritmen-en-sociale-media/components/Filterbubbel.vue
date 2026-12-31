<script setup lang="ts">
/**
 * Een filterbubbel in vier rondes. Een feed van acht berichten uit zes onderwerpen. Elke ronde
 * klikt de kijker op alle gamesberichten en op één muziekbericht; het algoritme telt elke klik
 * mee (1,5 punt per klik) en geeft het volgende ronde de plaatsen naar verhouding van de punten
 * (grootste rest krijgt een overgebleven plaats). Zo daalt de variatie, zonder dat iemand dat
 * koos. Alles wordt in de component berekend; de ronde komt uit het kliknummer.
 *
 *   <Filterbubbel />        zet `clicks: 4` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const RONDES = 4
const PLAATSEN = 8
const PUNT_PER_KLIK = 1.5
const ronde = computed(() => Math.min(RONDES, Math.max(0, $clicks.value ?? 0)))

const ONDERWERPEN = ['Games', 'Muziek', 'Voetbal', 'Koken', 'Nieuws', 'Dieren']
const KLEUREN = ['#d62828', '#7f95ff', '#54575e', '#8a5a2b', '#141517', '#9fb4e6']
const TEKSTKLEUR = ['#fff', '#141517', '#fff', '#fff', '#fff', '#141517']

function plaatsen(punten: number[]): number[] {
  const som = punten.reduce((a, b) => a + b, 0)
  const ruw = punten.map((p) => (p / som) * PLAATSEN)
  const vol = ruw.map(Math.floor)
  const rest = PLAATSEN - vol.reduce((a, b) => a + b, 0)
  ruw.map((r, i) => [r - vol[i], i]).toSorted((a, b) => b[0] - a[0] || a[1] - b[1]).slice(0, rest).forEach(([, i]) => vol[i]++)
  return vol
}
/** Per ronde: de punten, de plaatsen in de feed en de klikken van de kijker. */
const verloop = (() => {
  const uit: { punten: number[]; plaatsen: number[]; klikken: number[] }[] = []
  let punten = ONDERWERPEN.map(() => 1)
  for (let r = 0; r <= RONDES; r++) {
    const pl = plaatsen(punten)
    const kl = pl.map((n, i) => (i === 0 ? n : i === 1 ? Math.min(n, 1) : 0))
    uit.push({ punten: [...punten], plaatsen: pl, klikken: kl })
    punten = punten.map((p, i) => p + PUNT_PER_KLIK * kl[i])
  }
  return uit
})()
const nu = computed(() => verloop[ronde.value])
const vorige = computed(() => (ronde.value > 0 ? verloop[ronde.value - 1] : null))

const berichten = computed(() => {
  const lijst: { onderwerp: number; geklikt: boolean }[] = []
  const gezien = ONDERWERPEN.map(() => 0)
  // Biggest topic first, as a feed would rank it.
  const volgorde = ONDERWERPEN.map((_, i) => i).toSorted((a, b) => nu.value.plaatsen[b] - nu.value.plaatsen[a] || a - b)
  for (const i of volgorde) for (let k = 0; k < nu.value.plaatsen[i]; k++) lijst.push({ onderwerp: i, geklikt: gezien[i]++ < nu.value.klikken[i] })
  return lijst
})
const aantalOnderwerpen = computed(() => nu.value.plaatsen.filter((n) => n > 0).length)
const verdwenen = computed(() => ONDERWERPEN.filter((_, i) => nu.value.plaatsen[i] === 0))
const pctGames = computed(() => Math.round((nu.value.plaatsen[0] / PLAATSEN) * 100))
const lijstMet = (l: string[]) => (l.length <= 1 ? l.join('') : `${l.slice(0, -1).join(', ')} en ${l.at(-1)}`)

const tekst = computed(() => {
  const v = nu.value
  const rest = PLAATSEN - v.plaatsen[0] - v.plaatsen[1]
  const klik = `De kijker klikt op ${v.klikken[0]} gamesbericht${v.klikken[0] === 1 ? '' : 'en'} en ${v.klikken[1]} muziekbericht (de omrande berichten).`
  if (ronde.value === 0) return `Het algoritme kent jou nog niet en toont van elk onderwerp ongeveer evenveel: ${aantalOnderwerpen.value} onderwerpen in ${PLAATSEN} berichten. ${klik} Het algoritme telt elke klik als 1,5 punt voor dat onderwerp.`
  const eind = ronde.value === RONDES
    ? ` Verdwenen uit de feed: ${lijstMet(verdwenen.value.map((x) => x.toLowerCase()))}. De kijker koos nooit om minder te zien: elke klik was gewoon een klik, en het algoritme gaf steeds meer van wat werkte.`
    : verdwenen.value.length ? ` Al verdwenen: ${lijstMet(verdwenen.value.map((x) => x.toLowerCase()))}.` : ''
  return `Door de klikken van de vorige ronde krijgt games nu ${v.plaatsen[0]} van de ${PLAATSEN} plaatsen (${pctGames.value}%), muziek ${v.plaatsen[1]} en de ${ONDERWERPEN.length - 2} andere onderwerpen samen ${rest}. ${klik}${eind}`
})
</script>

<template>
  <div class="fb">
    <div class="fb-kop">
      <span>Ronde <b>{{ ronde }}</b> van {{ RONDES }}</span>
      <span>Verschillende onderwerpen: <b>{{ aantalOnderwerpen }}</b> van {{ ONDERWERPEN.length }}</span>
    </div>
    <div class="fb-feed" aria-label="De feed van deze ronde">
      <div
        v-for="(b, i) in berichten" :key="i" class="fb-bericht" :class="{ 'is-geklikt': b.geklikt }"
        :style="{ background: KLEUREN[b.onderwerp], color: TEKSTKLEUR[b.onderwerp] }"
      >
        <b>{{ ONDERWERPEN[b.onderwerp] }}</b>
        <span v-if="b.geklikt">geklikt</span>
      </div>
    </div>
    <div class="fb-mix" role="img" :aria-label="`Verdeling van de feed: ${ONDERWERPEN.map((o, i) => `${o} ${nu.plaatsen[i]}`).join(', ')}`">
      <template v-for="(o, i) in ONDERWERPEN" :key="o">
        <div v-if="nu.plaatsen[i]" class="fb-deel" :style="{ flex: nu.plaatsen[i], background: KLEUREN[i], color: TEKSTKLEUR[i] }">{{ o }} {{ nu.plaatsen[i] }}</div>
      </template>
    </div>
    <p class="fb-tekst">{{ tekst }}</p>
  </div>
</template>

<style scoped>
.fb { width: 100%; max-width: 880px; margin: 0 auto; font-family: var(--f-sans, system-ui, sans-serif); color: var(--c-ink); }
.fb-kop { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 6px; font-size: 16px; margin-bottom: 10px; }
.fb-feed { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
.fb-bericht { border-radius: 10px; padding: 14px 10px; min-height: 70px; display: flex; flex-direction: column; justify-content: space-between; gap: 6px; font-size: 16px; box-sizing: border-box; }
.fb-bericht span { font-size: 12px; font-weight: 800; align-self: flex-start; background: rgb(255 255 255 / 0.9); color: var(--c-ink); border-radius: 6px; padding: 0 6px; }
.fb-bericht.is-geklikt { box-shadow: 0 0 0 3px #ffffff, 0 0 0 5px var(--c-ink); }
.fb-mix { display: flex; gap: 3px; margin-top: 12px; border-radius: 8px; overflow: hidden; }
.fb-deel { padding: 4px 6px; font-size: 13px; font-weight: 700; white-space: nowrap; overflow: hidden; transition: flex-grow 0.4s ease; }
.fb-tekst { margin: 12px 0 0; font-size: 17px; line-height: 1.45; min-height: 6em; }
@media (max-width: 520px) { .fb-feed { grid-template-columns: repeat(2, 1fr); } }
@media (prefers-reduced-motion: reduce) { .fb-deel { transition: none; } }
@container dia (max-width: 700px) {
  .fb-bericht span { font-size: 16px; }
  .fb-mix { flex-wrap: wrap; }
  .fb-deel { font-size: 16px; flex-basis: auto !important; }
}
</style>
