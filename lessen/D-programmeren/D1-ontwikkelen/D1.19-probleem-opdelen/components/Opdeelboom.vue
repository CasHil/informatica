<script setup lang="ts">
/**
 * De quiz opgedeeld in deeltaken, als boom die per klik groeit.
 * Het beeld hangt alleen af van het kliknummer.
 *
 * Standen:
 *   0  alleen het hele probleem
 *   1  drie deeltaken
 *   2  één deeltaak licht op: nog te groot
 *   3  die deeltaak is verder opgedeeld
 *   4  onder elke deeltaak staat de functie (of: in het hoofdprogramma)
 *   5  per functie wat erin gaat en wat eruit komt
 *
 *   <Opdeelboom />              clicks: 3   (stand 0 tot en met 3)
 *   <Opdeelboom :start="3" />   clicks: 2   (stand 3, 4, 5)
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ start?: number }>(), { start: 0 })
const { $clicks } = useSlideContext()
const stand = computed(() => Math.min(5, Math.max(0, props.start + ($clicks.value ?? 0))))

interface Knoop {
  id: string
  tekst: string
  x: number // midden
  y: number // bovenkant
  vanaf: number
  functie?: string
  erin?: string
  eruit?: string
  ouder?: string
}
const B = 232
const H = 44
const knopen: Knoop[] = [
  { id: 'quiz', tekst: 'Een quiz', x: 440, y: 0, vanaf: 0 },
  { id: 'alle', tekst: 'stel alle vragen', x: 150, y: 80, vanaf: 1, ouder: 'quiz',
    functie: 'speel_quiz(vragen)', erin: 'de lijst met vragen', eruit: 'de score' },
  { id: 'oordeel', tekst: 'bepaal het oordeel', x: 440, y: 80, vanaf: 1, ouder: 'quiz',
    functie: 'geef_oordeel(score, aantal)', erin: 'score en aantal vragen', eruit: 'een tekst' },
  { id: 'toon', tekst: 'toon de uitslag', x: 730, y: 80, vanaf: 1, ouder: 'quiz',
    functie: '', erin: '', eruit: '' },
  { id: 'een', tekst: 'stel één vraag', x: 150, y: 222, vanaf: 3, ouder: 'alle',
    functie: 'stel_vraag(vraag)', erin: 'één vraag', eruit: 'True of False' },
]
const zichtbaar = computed(() => knopen.filter(k => stand.value >= k.vanaf))
const lijnen = computed(() =>
  zichtbaar.value
    .filter(k => k.ouder)
    .map((k) => {
      const o = knopen.find(n => n.id === k.ouder)!
      // Het kaartje onder een knoop ligt boven op de lijn.
      return { id: k.id, x1: o.x, y1: o.y + H, x2: k.x, y2: k.y }
    }))

const bijschrift = computed(() => [
  'Te groot om in één keer te bouwen.',
  'Drie deeltaken. Elke deeltaak begint met een werkwoord.',
  'Kun je deze in een paar regels bouwen?',
  'Nog niet. Dus deel je hem verder op.',
  'Een deeltaak die je los kunt testen, wordt een functie.',
  'Bij elke functie: wat gaat erin, wat komt eruit?',
][stand.value])
</script>

<template>
  <div class="ob">
    <div class="ob-veld">
      <svg class="ob-lijnen" viewBox="0 0 880 346" aria-hidden="true">
        <line v-for="l in lijnen" :key="l.id" :x1="l.x1" :y1="l.y1" :x2="l.x2" :y2="l.y2" />
      </svg>
      <div
        v-for="k in zichtbaar"
        :key="k.id"
        class="ob-knoop"
        :class="{ 'is-wortel': k.id === 'quiz', 'is-groot': k.id === 'alle' && stand === 2 }"
        :style="{ left: `${k.x - B / 2}px`, top: `${k.y}px`, width: `${B}px`, height: `${H}px` }"
      >
        {{ k.tekst }}
      </div>
      <template v-for="k in zichtbaar" :key="`k-${k.id}`">
        <div
          v-if="k.functie !== undefined && stand >= 4"
          class="ob-kaart"
          :style="{ left: `${k.x - 145}px`, top: `${k.y + H}px` }"
        >
          <code v-if="k.functie">{{ k.functie }}</code>
          <span v-else class="ob-hoofd">in het hoofdprogramma</span>
          <span v-if="k.functie && stand >= 5" class="ob-inuit">erin: {{ k.erin }}</span>
          <span v-if="k.functie && stand >= 5" class="ob-inuit">eruit: {{ k.eruit }}</span>
        </div>
      </template>
    </div>
    <p class="ob-bij">{{ bijschrift }}</p>
  </div>
</template>

<style>
.ob { margin-top: 6px; }
.ob-veld { position: relative; width: 880px; height: 346px; }
.ob-lijnen { position: absolute; inset: 0; width: 880px; height: 346px; }
.ob-lijnen line { stroke: var(--c-moss); stroke-width: 3; stroke-linecap: round; }
.ob-knoop {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  font-weight: 700;
  color: var(--c-ink);
  background: var(--c-sage);
  border-radius: var(--r-sm);
  transition: background-color 0.3s ease;
}
.ob-knoop.is-wortel { background: var(--c-forest); color: var(--c-cream); }
.ob-knoop.is-groot { background: var(--c-sunflower); }
.ob-kaart {
  position: absolute;
  width: 290px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 4px 0 3px;
  background: var(--c-cream);
}
.slidev-layout .ob-kaart code {
  font-family: var(--f-mono);
  font-size: 17px;
  font-weight: 700;
  white-space: nowrap;
  background: none;
  padding: 0;
  color: var(--c-forest);
}
.ob-hoofd { font-size: 18px; color: var(--c-moss); }
.ob-inuit { font-size: 18px; line-height: 1.2; color: var(--c-ink); }
.slidev-layout p.ob-bij { font-size: 22px; font-weight: 700; color: var(--c-forest); margin: 8px 0 0; }
</style>
