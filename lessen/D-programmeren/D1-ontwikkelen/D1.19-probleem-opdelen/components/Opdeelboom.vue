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
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'
import { vind } from '../../../../../addon/gedeeld/vind'

const props = withDefaults(defineProps<{ start?: number }>(), { start: 0 })
const { $clicks } = useSlideContext()
// Stage width on /vis/ (960 in the deck). Narrow: a vertical tree instead of three columns.
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => breedte.value < 700)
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
// Smal: de knopen onder elkaar, deeltaken ingesprongen; het kaartje staat onder zijn knoop.
const BREED = computed(() => Math.max(300, breedte.value - 90))
const IN = 36
const VOLGORDE = ['quiz', 'alle', 'een', 'oordeel', 'toon']
const INSPRING: Record<string, number> = { quiz: 0, een: 2 }
function kaartHoogte(k: Knoop) {
  if (k.functie === undefined || stand.value < 4) return 0
  if (!k.functie) return 30
  return stand.value >= 5 ? 84 : 32
}
const smalPlek = computed(() => {
  const m: Record<string, { l: number; t: number; w: number; kaart: number }> = {}
  let y = 0
  for (const id of VOLGORDE) {
    const k = vind(knopen, n => n.id === id)
    if (stand.value < k.vanaf) continue
    const l = (INSPRING[id] ?? 1) * IN
    const kaart = kaartHoogte(k)
    m[id] = { l, t: y, w: BREED.value - l, kaart }
    y += H + kaart + 16
  }
  return m
})
const veldHoogte = computed(() => {
  if (!smal.value) return 346
  const v = Object.values(smalPlek.value)
  return Math.max(...v.map(p => p.t + H + p.kaart))
})
const pos = (k: Knoop) => smal.value
  ? { left: `${smalPlek.value[k.id].l}px`, top: `${smalPlek.value[k.id].t}px`, width: `${smalPlek.value[k.id].w}px`, height: `${H}px` }
  : { left: `${k.x - B / 2}px`, top: `${k.y}px`, width: `${B}px`, height: `${H}px` }
const kaartPos = (k: Knoop) => smal.value
  ? { left: `${smalPlek.value[k.id].l}px`, top: `${smalPlek.value[k.id].t + H}px`, width: `${smalPlek.value[k.id].w}px` }
  : { left: `${k.x - 145}px`, top: `${k.y + H}px` }
const lijnen = computed(() =>
  zichtbaar.value
    .filter(k => k.ouder)
    .map((k) => {
      const o = vind(knopen, n => n.id === k.ouder)
      if (smal.value) {
        const po = smalPlek.value[o.id]; const pk = smalPlek.value[k.id]
        const x = po.l + 14, y = pk.t + H / 2
        return { id: k.id, d: `M${x} ${po.t + H} V${y} H${pk.l}` }
      }
      // Het kaartje onder een knoop ligt boven op de lijn.
      return { id: k.id, d: `M${o.x} ${o.y + H} L${k.x} ${k.y}` }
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
    <div class="ob-veld" :style="smal ? { width: `${BREED}px`, height: `${veldHoogte}px` } : undefined">
      <svg class="ob-lijnen" :viewBox="smal ? `0 0 ${BREED} ${veldHoogte}` : '0 0 880 346'" :style="smal ? { width: `${BREED}px`, height: `${veldHoogte}px` } : undefined" aria-hidden="true">
        <path v-for="l in lijnen" :key="l.id" :d="l.d" />
      </svg>
      <div
        v-for="k in zichtbaar"
        :key="k.id"
        class="ob-knoop"
        :class="{ 'is-wortel': k.id === 'quiz', 'is-groot': k.id === 'alle' && stand === 2 }"
        :style="pos(k)"
      >
        {{ k.tekst }}
      </div>
      <template v-for="k in zichtbaar" :key="`k-${k.id}`">
        <div
          v-if="k.functie !== undefined && stand >= 4"
          class="ob-kaart"
          :style="kaartPos(k)"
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
.ob-lijnen path { stroke: var(--c-moss); stroke-width: 3; stroke-linecap: round; fill: none; }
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
