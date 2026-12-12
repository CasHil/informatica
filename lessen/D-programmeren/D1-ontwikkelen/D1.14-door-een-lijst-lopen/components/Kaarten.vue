<script setup lang="ts">
/**
 * Een rij dichte kaarten. Elke klik draait de volgende kaart om en legt de vorige weer
 * dicht: de klas ziet steeds één getal. Zo moet je zelf onthouden wat je nodig hebt,
 * net als een computer die door een lijst loopt. Na de laatste kaart legt één extra klik
 * alles open, met het antwoord erbij. Het beeld hangt alleen af van het kliknummer.
 *
 *   <Kaarten :getallen="[4, 9, 2, 7]" :markeer="[1]" uitkomst="Het grootste getal is 9." />
 *
 * Zet `clicks:` op de slide gelijk aan het aantal getallen plus 1.
 * - `markeer`: de indexen van de kaarten die bij het antwoord horen (lichten op bij de laatste klik).
 * - `uitkomst`: de zin die bij de laatste klik onder de kaarten komt.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  getallen: number[]
  markeer?: number[]
  uitkomst?: string
  at?: number
}>(), { at: 1, markeer: () => [], uitkomst: '' })

const { $clicks } = useSlideContext()
const n = computed(() => props.getallen.length)
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), n.value + 1))
const allesOpen = computed(() => stap.value > n.value)
const bijschrift = computed(() => {
  if (stap.value === 0) return `${n.value} kaarten. Je ziet er steeds één.`
  if (allesOpen.value) return props.uitkomst
  return `Kaart ${stap.value} van ${n.value}`
})
</script>

<template>
  <div class="kaarten">
    <div class="kaarten-rij">
      <div
        v-for="(g, i) in getallen"
        :key="i"
        class="kaart"
        :class="{
          'is-open': allesOpen || stap === i + 1,
          'is-geweest': !allesOpen && stap > i + 1,
          'is-antwoord': allesOpen && markeer.includes(i),
        }"
      >
        <span class="kaart-getal">{{ allesOpen || stap === i + 1 ? g : '' }}</span>
      </div>
    </div>
    <p class="kaarten-bijschrift">{{ bijschrift || '&nbsp;' }}</p>
  </div>
</template>

<style>
.kaarten { margin-top: 26px; }
.kaarten-rij { display: flex; gap: 12px; }
.kaart {
  width: 92px;
  height: 128px;
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--r-sm);
  background: var(--c-forest);
  transition: background-color 0.3s ease, opacity 0.3s ease, transform 0.3s ease;
}
.kaart.is-geweest { opacity: 0.45; }
.kaart.is-open {
  background: var(--c-sage);
  transform: translateY(-8px);
}
.kaart.is-antwoord { background: var(--c-sunflower); }
.kaart-getal {
  font-size: 52px;
  font-weight: 900;
  color: var(--c-ink);
  font-variant-numeric: tabular-nums;
}
.slidev-layout p.kaarten-bijschrift {
  font-size: var(--t-body);
  margin-top: 22px;
  min-height: 1.4em;
}

@container dia (max-width: 700px) {
  .kaarten-rij { flex-wrap: wrap; gap: 10px; }
  .kaart { width: 84px; height: 100px; }
  .kaart.is-open { transform: none; }
}
</style>
