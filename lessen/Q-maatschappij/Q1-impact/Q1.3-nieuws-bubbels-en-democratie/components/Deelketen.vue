<script setup lang="ts">
/**
 * Een nepbericht en de correctie in een groep van 36 mensen (verzonnen speelgoedmodel).
 * Elk punt kent vier anderen: de punten 3 en 8 stappen verderop, links en rechts rond de cirkel.
 * Het bericht begint bij persoon 0. De correctie begint bij persoon 9, drie rondes later.
 * Wie het bericht ziet, stuurt het door met een vaste regel: 8 van de 10 mensen doen dat
 * (persoon u deelt als (7u + 1) mod 10 < 8). De correctie delen 4 van de 10 mensen door
 * ((7u + 4) mod 10 < 4). De beginpersoon deelt altijd. Elke klik is één ronde.
 * Het beeld hangt alleen af van het kliknummer (0 tot en met 8). Zet `clicks: 8` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const c = computed(() => Math.min(8, Math.max(0, $clicks.value ?? 0)))

const N = 36
const buren = (i: number) => {
  const s = new Set<number>()
  for (const d of [3, 8]) { s.add((i + d) % N); s.add(((i - d) % N + N) % N) }
  return [...s]
}
const deeltBericht = (u: number) => (7 * u + 1) % 10 < 8
const deeltCorrectie = (u: number) => (7 * u + 4) % 10 < 4

// de ronde waarin elke persoon het voor het eerst ziet (zichtbaar vanaf die klik)
function loop(start: number, deelt: (u: number) => boolean, begin: number, rondes: number) {
  const gezien = new Map<number, number>([[start, begin]])
  for (let r = begin; r < begin + rondes; r++) {
    for (const [u, ru] of [...gezien]) {
      if (ru === r && (u === start || deelt(u))) {
        for (const v of buren(u)) if (!gezien.has(v)) gezien.set(v, r + 1)
      }
    }
  }
  return gezien
}
const bericht = loop(0, deeltBericht, 0, 12)
const correctie = loop(9, deeltCorrectie, 3, 12)

const zienB = (i: number) => bericht.has(i) && bericht.get(i)! <= c.value
const zienC = (i: number) => correctie.has(i) && correctie.get(i)! <= c.value
const nB = computed(() => Array.from({ length: N }, (_, i) => i).filter(zienB).length)
const nC = computed(() => Array.from({ length: N }, (_, i) => i).filter(zienC).length)

const R = 150
const punten = Array.from({ length: N }, (_, i) => {
  const hoek = (i / N) * 2 * Math.PI - Math.PI / 2
  return { i, x: 180 + R * Math.cos(hoek), y: 180 + R * Math.sin(hoek) }
})
const stand = (i: number) => (zienB(i) && zienC(i) ? 'beide' : zienB(i) ? 'bericht' : zienC(i) ? 'correctie' : 'geen')
</script>

<template>
  <div class="dk">
    <svg viewBox="0 0 360 360" class="dk-kaart">
      <circle v-for="p in punten" :key="p.i" :cx="p.x" :cy="p.y" r="12" class="dk-punt" :class="'is-' + stand(p.i)" />
    </svg>
    <div class="dk-tel">
      <div class="dk-ronde">Ronde {{ c }}</div>
      <div class="dk-kaartje dk-b"><span class="dk-leg" /><b>{{ nB }}</b> van 36 zien het nepbericht</div>
      <div class="dk-kaartje dk-c"><span class="dk-leg" /><b>{{ nC }}</b> van 36 zien de correctie</div>
      <div class="dk-uitleg"><span class="dk-leg dk-beide" /> beide gezien</div>
      <div class="dk-regel">
        <template v-if="c === 0">Eén persoon plaatst een nepbericht.</template>
        <template v-else-if="c < 3">Het bericht gaat van hand tot hand.</template>
        <template v-else-if="c === 3">Nu komt de correctie, bij een andere persoon.</template>
        <template v-else-if="c < 8">Wie het bericht al zag, ziet de correctie later.</template>
        <template v-else>Het bericht bereikte iedereen. De correctie niet.</template>
      </div>
    </div>
  </div>
</template>

<style>
.dk { display: grid; grid-template-columns: 380px 1fr; gap: 28px; align-items: center; }
.dk-kaart { width: 360px; height: 360px; }
.dk-punt { fill: var(--c-sage); stroke: var(--c-moss); stroke-width: 1.5; transition: fill 0.35s ease; }
.dk-punt.is-bericht { fill: var(--c-sunflower); stroke: var(--c-ink); }
.dk-punt.is-correctie { fill: var(--c-forest); stroke: var(--c-forest); }
.dk-punt.is-beide { fill: var(--c-forest); stroke: var(--c-sunflower); stroke-width: 5; }
.dk-tel { display: flex; flex-direction: column; gap: 12px; }
.dk-ronde { font-size: 20px; font-weight: 900; color: var(--c-moss); }
.dk-kaartje { display: flex; align-items: center; gap: 12px; background: #F3EDDD; border-radius: var(--r-sm); padding: 12px 16px; font-size: 24px; }
.dk-kaartje b { font-size: 40px; color: var(--c-forest); min-width: 56px; text-align: right; }
.dk-leg { display: inline-block; width: 22px; height: 22px; border-radius: 50%; flex: none; }
.dk-b .dk-leg { background: var(--c-sunflower); box-shadow: inset 0 0 0 2px var(--c-ink); }
.dk-c .dk-leg { background: var(--c-forest); }
.dk-uitleg { display: flex; align-items: center; gap: 10px; font-size: 18px; color: var(--c-moss); font-weight: 700; }
.dk-beide { width: 18px; height: 18px; background: var(--c-forest); box-shadow: 0 0 0 3px var(--c-sunflower); }
.dk-regel { font-size: 24px; line-height: 1.25; color: var(--c-ink); margin-top: 4px; }
@media (prefers-reduced-motion: reduce) { .dk-punt { transition: none; } }
@container dia (max-width: 700px) {
.dk { grid-template-columns: 1fr; gap: 14px; }
.dk-kaart { width: min(360px, 100%); height: auto; justify-self: center; }
}
</style>
