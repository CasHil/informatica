<script setup lang="ts">
/**
 * Zoekspel voor de ontdekking: soms springt het doel eruit, soms moet je zoeken.
 * De docent bedient: kies een soort, klik "Nieuwe ronde", de klas zoekt en steekt de
 * hand op, daarna "Toon". Met "Veel" of "Weinig" wijzigt het aantal elementen.
 * Het doel staat in elke ronde op een andere plek (vaste volgorde per ronde).
 */
import { computed, ref } from 'vue'
import { vind } from '../../../../../addon/gedeeld/vind'

type Soort = 'kleur' | 'vorm' | 'beide'
const soort = ref<Soort>('kleur')
const veel = ref(false)
const ronde = ref(1)
const toon = ref(false)

const soorten: { id: Soort; naam: string; opdracht: string }[] = [
  { id: 'kleur', naam: 'Kleur', opdracht: 'Zoek het blauwe rondje' },
  { id: 'vorm', naam: 'Vorm', opdracht: 'Zoek het vierkant' },
  { id: 'beide', naam: 'Kleur en vorm', opdracht: 'Zoek het blauwe rondje' },
]
const opdracht = computed(() => vind(soorten, s => s.id === soort.value).opdracht)

// Kleine vaste generator, zodat een ronde steeds hetzelfde laat zien.
function maakGenerator(zaad: number) {
  let s = zaad >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

const W = 800
const H = 330

interface Uiterlijk { vorm: 'rond' | 'vierkant'; geel: boolean }
const ZAAD: Record<Soort, number> = { kleur: 1, vorm: 2, beide: 3 }
const DOEL: Record<Soort, Uiterlijk> = {
  kleur: { vorm: 'rond', geel: true },
  vorm: { vorm: 'vierkant', geel: false },
  beide: { vorm: 'rond', geel: true },
}
function stoorder(rnd: () => number): Uiterlijk {
  const geel = soort.value === 'beide' && rnd() < 0.5
  return { vorm: geel ? 'vierkant' : 'rond', geel }
}

const items = computed(() => {
  const kolommen = veel.value ? 12 : 5
  const rijen = veel.value ? 6 : 3
  const celB = W / kolommen
  const celH = H / rijen
  const maat = veel.value ? 22 : 34
  const rnd = maakGenerator(ronde.value * 7919 + ZAAD[soort.value] + (veel.value ? 50 : 0))
  const n = kolommen * rijen
  const doel = Math.floor(rnd() * n)
  const lijst = []
  for (let i = 0; i < n; i++) {
    const kol = i % kolommen
    const rij = Math.floor(i / kolommen)
    const x = kol * celB + celB / 2 + (rnd() - 0.5) * (celB - maat - 6)
    const y = rij * celH + celH / 2 + (rnd() - 0.5) * (celH - maat - 6)
    const { vorm, geel } = i === doel ? DOEL[soort.value] : stoorder(rnd)
    lijst.push({ i, x, y, vorm, geel, doel: i === doel })
  }
  return { lijst, maat }
})

function kies(s: Soort) { soort.value = s; ronde.value++; toon.value = false }
function nieuw() { ronde.value++; toon.value = false }
function zetVeel(v: boolean) { veel.value = v; ronde.value++; toon.value = false }
</script>

<template>
  <div class="opv">
    <div class="opv-rij">
      <button v-for="s in soorten" :key="s.id" class="les-knop" :class="{ 'is-stil': s.id !== soort }" @click.stop="kies(s.id)">{{ s.naam }}</button>
      <span class="opv-ruimte" />
      <button class="les-knop" :class="{ 'is-stil': veel }" @click.stop="zetVeel(false)">Weinig</button>
      <button class="les-knop" :class="{ 'is-stil': !veel }" @click.stop="zetVeel(true)">Veel</button>
    </div>
    <p class="opv-opdracht">{{ opdracht }}</p>
    <svg :viewBox="`0 0 ${W} ${H}`" class="opv-bord" role="img" aria-label="Zoekspel">
      <template v-for="it in items.lijst" :key="`${ronde}-${soort}-${veel}-${it.i}`">
        <circle v-if="it.vorm === 'rond'" :cx="it.x" :cy="it.y" :r="items.maat / 2" :fill="it.geel ? 'var(--c-sunflower)' : 'var(--c-forest-deep)'" />
        <rect v-else :x="it.x - items.maat / 2" :y="it.y - items.maat / 2" :width="items.maat" :height="items.maat" :fill="it.geel ? 'var(--c-sunflower)' : 'var(--c-forest-deep)'" />
      </template>
      <template v-for="it in items.lijst.filter(d => d.doel)" :key="`ring-${ronde}`">
        <circle v-if="toon" class="opv-ring" :cx="it.x" :cy="it.y" :r="items.maat * 0.95" fill="none" stroke="var(--c-ink)" stroke-width="4" />
      </template>
    </svg>
    <div class="opv-rij">
      <button class="les-knop" @click.stop="nieuw()">Nieuwe ronde</button>
      <button class="les-knop" :class="{ 'is-stil': !toon }" @click.stop="toon = !toon">{{ toon ? 'Verberg' : 'Toon' }}</button>
    </div>
  </div>
</template>

<style>
.opv { display: flex; flex-direction: column; gap: 8px; }
.opv-rij { display: flex; gap: 8px; align-items: center; }
.opv-ruimte { flex: 1; }
.slidev-layout p.opv-opdracht { font-size: var(--t-heading); font-weight: 700; margin: 0; }
.opv-bord { width: 660px; height: 272px; background: var(--c-track); border-radius: var(--r-sm); }
.opv-ring { animation: opv-in 0.3s ease-out both; transform-box: fill-box; transform-origin: center; }
@keyframes opv-in { from { opacity: 0; transform: scale(1.8); } to { opacity: 1; transform: scale(1); } }
@media (prefers-reduced-motion: reduce) { .opv-ring { animation: none; } }
@container dia (max-width: 700px) {
  .opv-rij { flex-wrap: wrap; }
  .opv-ruimte { display: none; }
  .opv-bord { width: 100%; height: auto; }
  .opv .les-knop { padding: 10px 14px; }
}
</style>
