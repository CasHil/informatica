<script setup lang="ts">
/**
 * Map, filter en reduce als lopende band: links in de rij staan de elementen, elk gaat
 * één voor één door de functie (het blok in het midden) en de uitkomst komt onderaan.
 * Eén klik per element. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks:` op de slide gelijk aan het aantal elementen.
 *
 *   <BandSpoor soort="map" naam="dubbel" :fn="(x) => x * 2" :items="[3, 5, 2, 7]" />
 *   <BandSpoor soort="filter" naam="is_even" :fn="(x) => x % 2 === 0" :items="[4, 7, 10]" />
 *   <BandSpoor soort="reduce" naam="plus" :fn="(a, b) => a + b" :items="[3, 5, 2]" :start="0" />
 *
 * - map: de uitkomst van elke aanroep komt in de uitvoerrij.
 * - filter: de aanroep geeft True of False; alleen True komt in de uitvoerrij, de rest valt af.
 * - reduce: de aanroep krijgt (stand, element) en de uitkomst is de nieuwe stand.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  soort: 'map' | 'filter' | 'reduce'
  naam: string
  fn: (...a: number[]) => number | boolean
  items: number[]
  start?: number
  at?: number
}>(), { start: 0, at: 1 })

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.items.length))

function py(v: unknown) {
  if (v === true) return 'True'
  if (v === false) return 'False'
  return String(v)
}

const rondes = computed(() => {
  const uit: { aanroep: string; uitkomst: number | boolean; stand?: number }[] = []
  let stand = props.start
  for (const x of props.items) {
    if (props.soort === 'reduce') {
      const nieuw = Number(props.fn(stand, x))
      uit.push({ aanroep: `${props.naam}(${stand}, ${x})`, uitkomst: nieuw, stand: nieuw })
      stand = nieuw
    }
    else {
      uit.push({ aanroep: `${props.naam}(${x})`, uitkomst: props.fn(x) })
    }
  }
  return uit
})

const nu = computed(() => (stap.value > 0 ? rondes.value[stap.value - 1] : undefined))
const klaar = computed(() => rondes.value.slice(0, stap.value))
const uitvoer = computed(() => {
  if (props.soort === 'map') return klaar.value.map(r => r.uitkomst)
  if (props.soort === 'filter') return props.items.filter((_, i) => i < stap.value && rondes.value[i].uitkomst)
  return []
})
const stand = computed(() => (props.soort === 'reduce' ? (nu.value ? nu.value.stand : props.start) : null))
const gevallen = computed(() => props.soort === 'filter' && !!nu.value && !nu.value.uitkomst)
</script>

<template>
  <div class="band">
    <div class="band-kop">in</div>
    <div class="band-rij">
      <span
        v-for="(x, i) in items"
        :key="i"
        class="band-vak"
        :class="{ 'is-nu': i === stap - 1, 'is-klaar': i < stap - 1, 'is-af': soort === 'filter' && i < stap && !rondes[i].uitkomst }"
      >{{ x }}</span>
    </div>
    <div class="band-machine">
      <span class="band-naam">{{ naam }}</span>
      <span class="band-som">{{ nu ? `${nu.aanroep} = ${py(nu.uitkomst)}` : '' }}</span>
      <span v-if="gevallen" class="band-valt">valt af</span>
    </div>
    <div class="band-kop">{{ soort === 'reduce' ? 'stand' : 'uit' }}</div>
    <div v-if="soort === 'reduce'" class="band-rij">
      <span class="band-vak is-uit is-groot">{{ stand }}</span>
    </div>
    <div v-else class="band-rij">
      <span v-for="(x, i) in uitvoer" :key="i" class="band-vak is-uit">{{ x }}</span>
      <span v-if="!uitvoer.length" class="band-vak is-leeg" />
    </div>
  </div>
</template>

<style>
.band { margin-top: 6px; }
.band-kop { font-size: 16px; font-weight: 700; color: var(--c-moss); margin: 4px 0 2px; }
.band-rij { display: flex; gap: 8px; min-height: 58px; }
.band-vak {
  min-width: 62px;
  height: 54px;
  padding: 0 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sage);
  border-radius: var(--r-sm);
  font-size: 24px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  transition: background-color 0.3s ease, opacity 0.3s ease, transform 0.3s ease;
}
.band-vak.is-nu { background: var(--c-forest); color: var(--c-cream); transform: translateY(4px); }
.band-vak.is-klaar { background: var(--c-cream); color: var(--c-muted); outline: 2px dashed var(--c-muted); outline-offset: -2px; }
.band-vak.is-af { color: var(--c-muted); text-decoration: line-through; }
.band-vak.is-uit { background: var(--c-sunflower); color: var(--c-ink); }
.band-vak.is-groot { min-width: 90px; font-size: 30px; }
.band-vak.is-leeg { background: transparent; box-shadow: inset 0 0 0 2px var(--c-sage); }
.band-machine {
  display: flex;
  align-items: center;
  gap: 18px;
  margin: 8px 0;
  padding: 10px 18px;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm);
  min-height: 52px;
}
.band-naam { font-family: var(--f-mono); font-size: 24px; font-weight: 700; color: var(--c-sunflower); }
.band-som { font-family: var(--f-mono); font-size: 22px; }
.band-valt { margin-left: auto; font-size: 20px; font-weight: 700; color: var(--c-sunflower); }
</style>
