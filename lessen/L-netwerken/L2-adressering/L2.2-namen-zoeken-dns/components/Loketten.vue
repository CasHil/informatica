<script setup lang="ts">
/**
 * Vier loketten die elk maar een stukje van het telefoonboek kennen. Elke klik toont één stap van
 * de zoektocht naar www.fietsclub.example: welke regel je gebruikt en bij welk loket je dan uitkomt.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 3` op de slide.
 *
 *   <Loketten />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })

interface Loket { id: string; kop: string; rijen: { sleutel: string; naar: string }[] }
const loketten: Loket[] = [
  { id: 'P', kop: 'voor alle namen', rijen: [{ sleutel: '.example', naar: 'loket R' }, { sleutel: '.test', naar: 'loket S' }] },
  { id: 'R', kop: 'voor .example', rijen: [{ sleutel: 'fietsclub', naar: 'loket T' }, { sleutel: 'bakkerij', naar: 'loket U' }] },
  { id: 'S', kop: 'voor .test', rijen: [{ sleutel: 'klas', naar: 'loket V' }] },
  { id: 'T', kop: 'voor fietsclub.example', rijen: [{ sleutel: 'www', naar: '203.0.113.50' }, { sleutel: 'mail', naar: '203.0.113.51' }] },
]
/** Per stap: bij welk loket je bent en welke rij je gebruikt. */
const stappen = [
  { loket: 'P', rij: 0, zin: 'Je begint bij loket P. De naam eindigt op .example, dus de regel zegt: ga naar loket R.' },
  { loket: 'R', rij: 0, zin: 'Loket R kent .example. Voor fietsclub zegt de regel: ga naar loket T.' },
  { loket: 'T', rij: 0, zin: 'Loket T kent fietsclub.example. Voor www staat hier een adres: 203.0.113.50.' },
]
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), stappen.length))
const nu = computed(() => (stap.value > 0 ? stappen[stap.value - 1] : null))
const gebruikt = (id: string, i: number) => stappen.slice(0, stap.value).some(s => s.loket === id && s.rij === i)
const bezocht = (id: string) => stappen.slice(0, stap.value).some(s => s.loket === id)
const laatste = (id: string, i: number) => stap.value === stappen.length && id === 'T' && i === 0
</script>

<template>
  <div class="lk">
    <div class="lk-vraag">Zoek het adres van <strong>www.fietsclub.example</strong>. Begin bij loket P.</div>
    <div class="lk-rij">
      <div v-for="l in loketten" :key="l.id" class="lk-kaart" :class="{ 'is-bezocht': bezocht(l.id) }">
        <div class="lk-naam">loket {{ l.id }}</div>
        <div class="lk-kop">{{ l.kop }}</div>
        <div
          v-for="(r, i) in l.rijen" :key="i" class="lk-regel"
          :class="{ 'is-gebruikt': gebruikt(l.id, i), 'is-adres': laatste(l.id, i) }"
        >
          <span>{{ r.sleutel }}</span><span class="lk-pijl">&rarr;</span><span>{{ r.naar }}</span>
        </div>
      </div>
    </div>
    <p class="lk-zin">{{ nu ? nu.zin : 'Schrijf op je wisbordje: welke loketten, en in welke volgorde?' }}</p>
  </div>
</template>

<style>
.lk { margin-top: 4px; }
.lk-vraag { font-size: 24px; margin-bottom: 14px; }
.lk-rij { display: grid; grid-template-columns: 1fr 1fr 1fr 1.25fr; gap: 14px; }
.lk-kaart {
  padding: 12px 14px; border-radius: var(--r-sm);
  box-shadow: inset 0 0 0 2px var(--c-sage);
  transition: background-color 0.3s ease;
}
.lk-kaart.is-bezocht { background: var(--c-sage); box-shadow: none; }
.lk-naam { font-size: 24px; font-weight: 700; color: var(--c-forest); }
.lk-kop { font-size: 16px; color: var(--c-forest); margin-bottom: 8px; }
.lk-regel { display: flex; gap: 8px; font-size: 19px; padding: 3px 6px; border-radius: 4px; white-space: nowrap; font-variant-numeric: tabular-nums; }
.lk-regel.is-gebruikt { background: var(--c-forest); color: var(--c-cream); font-weight: 700; }
.lk-regel.is-adres { background: var(--c-sunflower); color: var(--c-ink); }
.lk-pijl { color: inherit; }
.slidev-layout p.lk-zin { font-size: 22px; min-height: 2.6em; margin-top: 16px; max-width: 848px; }
@container dia (max-width: 700px) {
  .lk-rij { grid-template-columns: 1fr; gap: 10px; }
  .slidev-layout p.lk-zin { max-width: 100%; }
}
</style>
