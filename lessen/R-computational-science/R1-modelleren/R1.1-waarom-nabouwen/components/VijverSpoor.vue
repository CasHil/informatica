<script setup lang="ts">
/**
 * De vijver jaar voor jaar met de hand uitgerekend, één klik per jaar. De balken laten
 * zien hoeveel vissen er zijn; boven de balken staat de som van het jaar dat net
 * is gedaan. Het beeld hangt alleen af van het kliknummer, dus terugstappen en direct
 * naar de slide springen werkt.
 *
 * Zet `clicks:` op de slide gelijk aan het aantal jaren (8 voor de standaardvijver).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  start?: number
  groei?: number
  vangst?: number
  at?: number
}>(), { start: 150, groei: 0.2, vangst: 40, at: 1 })

const { $clicks } = useSlideContext()

/** Alle jaren tot de vijver leeg is. Het laatste getal mag onder nul komen, zoals in het programma. */
const jaren = computed(() => {
  const uit = [props.start]
  while (uit[uit.length - 1] > 0 && uit.length < 30) {
    const v = uit[uit.length - 1]
    uit.push(v + props.groei * v - props.vangst)
  }
  return uit
})
const nu = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), jaren.value.length - 1))

const SCHAAL = 1.35
const fmt = (x: number) => (Math.round(x * 10) / 10).toString().replace('.', ',').replace('-', '−')
const hoogte = (x: number) => Math.max(0, x) * SCHAAL

const som = computed(() => {
  if (nu.value === 0) return `Begin: ${fmt(props.start)} vissen`
  const v = jaren.value[nu.value - 1]
  const n = jaren.value[nu.value]
  return `Jaar ${nu.value}:  ${fmt(v)} + ${fmt(props.groei * v)} − ${props.vangst} = ${fmt(n)}`
})
const leeg = computed(() => nu.value > 0 && jaren.value[nu.value] <= 0)
</script>

<template>
  <div class="vij">
    <p class="vij-som" :class="{ 'is-leeg': leeg }">{{ som }}<span v-if="leeg"> : de vijver is leeg</span></p>
    <div class="vij-balken" :class="{ 'is-veel': jaren.length > 12 }" :style="{ gridTemplateColumns: `repeat(${Math.max(9, jaren.length)}, minmax(0, 1fr))` }">
      <div
        v-for="(w, i) in jaren"
        :key="i"
        class="vij-kolom"
        :class="{ 'is-weg': i > nu, 'is-nu': i === nu }"
      >
        <span class="vij-waarde">{{ i === 0 ? fmt(w) : (w <= 0 ? '0' : fmt(w)) }}</span>
        <div class="vij-balk" :style="{ height: `${hoogte(w)}px` }" />
        <span class="vij-jaar">{{ i }}</span>
      </div>
    </div>
    <p class="les-bijschrift">Onder elke balk staat het jaar. Jaar 0 is het begin.</p>
  </div>
</template>

<style>
.vij { margin-top: 8px; }
.slidev-layout p.vij-som {
  font-size: 30px;
  font-weight: 700;
  color: var(--c-forest);
  margin: 0 0 6px;
  min-height: 44px;
  font-variant-numeric: tabular-nums;
}
.slidev-layout p.vij-som.is-leeg { color: var(--c-ink); }
.vij-balken {
  display: grid;
  gap: 10px;
  align-items: end;
  height: 270px;
}
.vij-kolom {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  height: 100%;
  transition: opacity 0.35s ease;
}
.vij-kolom.is-weg { opacity: 0; }
.vij-balken.is-veel { gap: 3px; }
.vij-balken.is-veel .vij-kolom:not(.is-nu) .vij-waarde { visibility: hidden; }
.vij-balk {
  width: 100%;
  background: var(--c-sage);
  border-radius: 4px 4px 0 0;
  transition: height 0.45s cubic-bezier(0.33, 1, 0.68, 1), background-color 0.3s ease;
}
.vij-kolom.is-nu .vij-balk { background: var(--c-forest); }
.vij-waarde {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 4px;
  font-variant-numeric: tabular-nums;
}
.vij-jaar {
  font-size: 18px;
  color: var(--c-moss);
  margin-top: 4px;
  border-top: 2px solid var(--c-forest);
  width: 100%;
  text-align: center;
  padding-top: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .vij-balk, .vij-kolom { transition: none; }
}
@container dia (max-width: 700px) {
.vij-balken { gap: 3px; }
.vij-waarde { font-size: 16px; }
}
</style>
