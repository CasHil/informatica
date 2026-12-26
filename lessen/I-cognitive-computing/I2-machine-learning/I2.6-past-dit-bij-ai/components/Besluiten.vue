<script setup lang="ts">
/**
 * 24 besluiten uit het verleden: wie mocht meedoen aan een
 * talentprogramma. Elk blokje is een leerling: wijk en gemiddeld cijfer, geel is toegelaten.
 * Eén klik per indeling; het beeld hangt alleen af van het kliknummer:
 *   0 door elkaar, 1 per wijk, 2 per cijfer (7 of hoger), 3 per wijk en cijfer samen.
 * Zet `clicks: 3` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Rij { wijk: string; cijfer: number; toe: boolean }
const H = [8, 9, 7, 8, 9, 7]
const L = [5, 6, 6, 5, 4, 6]
function groep(wijk: string, hoog: boolean, toe: number[]): Rij[] {
  return toe.map((t, i) => ({ wijk, cijfer: (hoog ? H : L)[i], toe: t === 1 }))
}
const alle: Rij[] = [
  ...groep('A', true, [1, 1, 1, 1, 1, 0]),
  ...groep('A', false, [1, 1, 1, 1, 0, 0]),
  ...groep('B', true, [1, 0, 1, 0, 0, 0]),
  ...groep('B', false, [0, 0, 1, 0, 0, 0]),
]
const dooreen = alle.map((r, i) => ({ r, k: (i * 11) % 24 })).toSorted((a, b) => a.k - b.k).map(x => x.r)

const { $clicks } = useSlideContext()
const stand = computed(() => Math.min(3, Math.max(0, $clicks.value ?? 0)))

const groepen = computed(() => {
  const s = stand.value
  if (s === 0) return [{ naam: '', rijen: dooreen }]
  const sleutel = (r: Rij) =>
    s === 1 ? `Wijk ${r.wijk}` : s === 2 ? (r.cijfer >= 7 ? 'Cijfer 7 of hoger' : 'Cijfer lager dan 7')
      : `Wijk ${r.wijk}, cijfer ${r.cijfer >= 7 ? '7 of hoger' : 'lager dan 7'}`
  const namen = [...new Set(alle.map(sleutel))]
  return namen.map(naam => ({ naam, rijen: alle.filter(r => sleutel(r) === naam) }))
})
const aantal = (rijen: Rij[]) => rijen.filter(r => r.toe).length
</script>

<template>
  <div class="bs" :class="`bs-${stand}`">
    <div v-for="g in groepen" :key="g.naam" class="bs-groep">
      <p v-if="g.naam" class="bs-naam">{{ g.naam }}: <b>{{ aantal(g.rijen) }} van {{ g.rijen.length }}</b> toegelaten</p>
      <div class="bs-blokken">
        <span v-for="(r, i) in g.rijen" :key="i" class="bs-blok" :class="{ 'is-toe': r.toe }">{{ r.wijk }} {{ r.cijfer }}</span>
      </div>
    </div>
  </div>
</template>

<style>
.bs { display: flex; flex-wrap: wrap; gap: 22px 40px; margin-top: 12px; }
.bs-groep { flex: 0 0 auto; }
.bs-3 { gap: 22px 28px; }
.bs-3 .bs-groep { width: 400px; }
.bs-3 .bs-blok { width: 56px; }
.slidev-layout .bs-3 p.bs-naam { font-size: 19px; max-width: none; }
.slidev-layout p.bs-naam { font-size: 22px; margin: 0 0 6px; }
.bs-blokken { display: flex; flex-wrap: wrap; gap: 6px; max-width: 800px; }
.bs-groep:only-child .bs-blokken { max-width: 760px; }
.bs-blok {
  width: 62px; text-align: center; font-size: 20px; font-weight: 700; padding: 6px 0;
  border-radius: var(--r-sm); background: var(--c-sage); color: var(--c-forest);
}
.bs-blok.is-toe { background: var(--c-sunflower); color: var(--c-ink); }
@container dia (max-width: 700px) {
  .bs { gap: 16px; }
  .bs-groep, .bs-3 .bs-groep { flex: 1 1 100%; width: auto; min-width: 0; }
  .bs-blokken, .bs-groep:only-child .bs-blokken { max-width: 100%; }
}
</style>
