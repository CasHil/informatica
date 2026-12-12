<script setup lang="ts">
/**
 * Selection sort en insertion sort naast elkaar op dezelfde rij. Eén klik is één
 * ronde voor allebei. Naast elke rij lopen de tellers voor vergelijkingen en wissels.
 * Selection sort wisselt alleen als het kleinste getal niet al vooraan het
 * ongesorteerde deel staat (zo tellen we in B1.5).
 * Het beeld hangt alleen af van het kliknummer.
 *
 * Zet `clicks:` op de slide op de lengte van de rij min één (8 getallen: 7).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  rij?: number[]
  at?: number
}>(), {
  rij: () => [1, 2, 3, 4, 5, 6, 7, 8],
  at: 1,
})

interface Kaart { id: number; waarde: number }
interface Stand { kaarten: Kaart[]; v: number; w: number }

function selectie(rij: number[]): Stand[] {
  const k: Kaart[] = rij.map((waarde, id) => ({ id, waarde }))
  const uit: Stand[] = [{ kaarten: k.map(x => ({ ...x })), v: 0, w: 0 }]
  let v = 0
  let w = 0
  for (let i = 0; i < k.length - 1; i++) {
    let kleinste = i
    for (let j = i + 1; j < k.length; j++) {
      v++
      if (k[j].waarde < k[kleinste].waarde) kleinste = j
    }
    if (kleinste !== i) {
      const hulp = k[i]
      k[i] = k[kleinste]
      k[kleinste] = hulp
      w++
    }
    uit.push({ kaarten: k.map(x => ({ ...x })), v, w })
  }
  return uit
}

function invoegen(rij: number[]): Stand[] {
  const k: Kaart[] = rij.map((waarde, id) => ({ id, waarde }))
  const uit: Stand[] = [{ kaarten: k.map(x => ({ ...x })), v: 0, w: 0 }]
  let v = 0
  let w = 0
  for (let i = 1; i < k.length; i++) {
    let j = i
    while (j > 0) {
      v++
      if (k[j - 1].waarde > k[j].waarde) {
        const hulp = k[j - 1]
        k[j - 1] = k[j]
        k[j] = hulp
        w++
        j--
      }
      else break
    }
    uit.push({ kaarten: k.map(x => ({ ...x })), v, w })
  }
  return uit
}

const rijen = computed(() => [
  { naam: 'selection sort', standen: selectie(props.rij), klaarTot: (r: number) => (r === props.rij.length - 1 ? r : r - 1) },
  { naam: 'insertion sort', standen: invoegen(props.rij), klaarTot: (r: number) => (r === 0 ? -1 : r) },
])

const { $clicks } = useSlideContext()
const ronde = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.rij.length - 1))
const hoogste = computed(() => Math.max(...props.rij))
const breed = 54
</script>

<template>
  <div class="wed">
    <p class="les-bijschrift wed-ronde">Ronde {{ ronde }} van {{ rij.length - 1 }}</p>
    <div v-for="r in rijen" :key="r.naam" class="wed-baan">
      <div class="wed-naam">{{ r.naam }}</div>
      <div class="wed-rij" :style="{ width: `${rij.length * breed}px` }">
        <div
          v-for="(waarde, id) in rij"
          :key="id"
          class="wed-kaart"
          :class="{ 'is-gesorteerd': r.standen[ronde].kaarten.findIndex(k => k.id === id) <= r.klaarTot(ronde) }"
          :style="{
            transform: `translateX(${r.standen[ronde].kaarten.findIndex(k => k.id === id) * breed}px)`,
            height: `${20 + (waarde / hoogste) * 96}px`,
          }"
        >
          {{ waarde }}
        </div>
      </div>
      <div class="wed-tel">
        <span><strong>{{ r.standen[ronde].v }}</strong> vergelijkingen</span>
        <span><strong>{{ r.standen[ronde].w }}</strong> wissels</span>
      </div>
    </div>
  </div>
</template>

<style>
.wed { margin-top: 2px; }
.slidev-layout p.wed-ronde { margin: 0 0 8px; }
.wed-baan {
  display: grid;
  grid-template-columns: 160px auto 1fr;
  white-space: nowrap;
  align-items: end;
  column-gap: 24px;
  margin-bottom: 22px;
}
.wed-naam { font-size: var(--t-heading); font-weight: 700; padding-bottom: 4px; }
.wed-rij { position: relative; height: 116px; }
.wed-kaart {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 46px;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 2px;
  box-sizing: border-box;
  border-radius: var(--r-sm);
  background: var(--c-sage);
  color: var(--c-ink);
  font-size: 20px;
  font-weight: 700;
  transition: transform 0.5s cubic-bezier(0.65, 0, 0.35, 1), background-color 0.3s ease;
}
.wed-kaart.is-gesorteerd { background: var(--c-forest); color: var(--c-cream); }
.wed-tel {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 22px;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.wed-tel strong { display: inline-block; min-width: 1.6em; text-align: right; color: var(--c-forest); }
@container dia (max-width: 700px) {
  .wed-baan { grid-template-columns: 1fr auto; grid-template-areas: 'naam tel' 'rij rij'; row-gap: 6px; margin-bottom: 14px; align-items: center; }
  .wed-naam { grid-area: naam; }
  .wed-rij { grid-area: rij; }
  .wed-tel { grid-area: tel; font-size: 18px; }
}
</style>
