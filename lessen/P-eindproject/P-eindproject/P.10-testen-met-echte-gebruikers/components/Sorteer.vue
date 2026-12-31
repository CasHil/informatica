<script setup lang="ts">
/**
 * Problemen uit een test ordenen: eerst op ernst, dan op het aantal testers, en dan zien wat er
 * past in de tijd die de groep heeft (25 minuten). Het beeld hangt alleen af van het kliknummer.
 * Klik 0: in de volgorde waarin ze gevonden zijn. Klik 1: gesorteerd. Klik 2: wat past in 25 minuten.
 * Zet `clicks: 2` op de slide.
 *
 *   <Sorteer />
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => breedte.value <= 700)
const ROW = computed(() => (smal.value ? 116 : 62))
const BUDGET = 25
const lijst = [
  { id: 'A', tekst: 'Hele woord typen geeft "Onbekende keuze."', testers: 2, ernst: 2, min: 5 },
  { id: 'B', tekst: 'Dag als getal van 1 tot 7', testers: 3, ernst: 2, min: 5 },
  { id: 'C', tekst: 'Het menu staat in één lange regel', testers: 2, ernst: 1, min: 5 },
  { id: 'D', tekst: 'Tekst bij Nummer stopt het programma', testers: 1, ernst: 3, min: 5 },
  { id: 'E', tekst: 'De lijst is weg na afsluiten', testers: 3, ernst: 3, min: 15 },
]
const { $clicks } = useSlideContext()
const k = computed(() => Math.max(0, $clicks.value ?? 0))
const gesorteerd = lijst.toSorted((a, b) => b.ernst - a.ernst || b.testers - a.testers)
const volgorde = computed(() => (k.value >= 1 ? gesorteerd : lijst))
const plek = (id: string) => volgorde.value.findIndex((r) => r.id === id)
let som = 0
const cumul: Record<string, number> = {}
for (const r of gesorteerd) { som += r.min; cumul[r.id] = som }
const past = (id: string) => cumul[id] <= BUDGET
</script>

<template>
  <div class="so">
    <div class="so-kop"><span>Probleem</span><span>Testers</span><span>Ernst</span><span>Minuten</span><span>Besluit</span></div>
    <div class="so-lijst" :style="{ height: lijst.length * ROW + (smal ? 0 : 10) + 'px' }">
      <div v-for="r in lijst" :key="r.id" class="so-rij" :style="{ top: plek(r.id) * ROW + 'px' }"
        :class="{ 'is-ja': k >= 2 && past(r.id), 'is-nee': k >= 2 && !past(r.id) }">
        <span class="so-tekst"><b>{{ r.id }}</b> {{ r.tekst }}</span>
        <span data-k="Testers: ">{{ r.testers }} van 3</span>
        <span data-k="Ernst: ">{{ r.ernst }}</span>
        <span data-k="Minuten: ">{{ r.min }}</span>
        <span class="so-besluit" data-k="Besluit: ">
          <template v-if="k >= 2">{{ past(r.id) ? 'Oplossen' : 'Bekend gebrek' }}</template>
        </span>
      </div>
    </div>
    <div class="so-voet" :class="{ 'is-zichtbaar': k >= 2 }">We hebben {{ BUDGET }} minuten. Samen: 15 + 5 + 5 = 25.</div>
  </div>
</template>

<style>
.so { margin-top: 10px; font-size: 22px; }
.so-kop, .so-rij { display: grid; grid-template-columns: 1fr 110px 80px 100px 190px; gap: 12px; align-items: center; }
.so-kop { font-size: 16px; font-weight: 900; color: var(--c-moss); padding: 0 16px; }
.so-lijst { position: relative; height: 320px; margin-top: 6px; }
.so-rij { position: absolute; left: 0; right: 0; height: 54px; padding: 0 16px; background: var(--c-track); border-radius: 6px; transition: top 0.6s ease, background 0.3s; line-height: 1.1; }
.so-tekst b { color: var(--c-forest); margin-right: 6px; }
.so-rij.is-ja { background: var(--c-sunflower); }
.so-rij.is-nee { color: var(--c-muted); outline: 2px dashed var(--c-muted); outline-offset: -2px; }
.so-rij.is-nee .so-tekst b, .so-rij.is-nee .so-besluit { color: var(--c-muted); }
.so-besluit { font-weight: 900; color: var(--c-forest); }
.so-voet { margin-top: 6px; color: var(--c-moss); opacity: 0; transition: opacity 0.4s; }
.so-voet.is-zichtbaar { opacity: 1; }

/* Telefoon: elke rij is een kaart; probleem bovenaan, de cijfers in twee kolommen eronder. */
@container dia (max-width: 700px) {
  .so { font-size: 18px; }
  .so-kop { display: none; }
  .so-rij { grid-template-columns: 1fr 1fr; height: 108px; row-gap: 4px; padding: 6px 12px; align-content: center; }
  .so-tekst { grid-column: 1 / -1; }
  .so-rij > span[data-k]::before { content: attr(data-k); color: var(--c-muted-text); font-weight: 400; }
  .so-rij.is-ja > span[data-k]::before { color: var(--c-ink); }
  .so-rij.is-nee > span[data-k]::before { color: var(--c-muted); }
  .so-besluit::before { content: '' !important; }
  .so-besluit { grid-column: 2; }
}
</style>
