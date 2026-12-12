<script setup lang="ts">
/**
 * Een rooster van cellen, generatie voor generatie. Levende cellen zijn donker,
 * een cel die in de vorige getoonde generatie leefde en nu niet meer, heeft een rand.
 * Elke klik springt naar de volgende generatie uit `gens`. Het beeld wordt uitgerekend
 * uit het kliknummer (de regels van Conway, dode rand), dus terug en springen werkt.
 *
 *   <LifeSpoor :rijen="8" :kolommen="8" :start="[[0,1],[1,2],[2,0],[2,1],[2,2]]" :gens="[0,1,2,3,4]" />
 *
 * Zet `clicks:` op de slide gelijk aan het aantal getoonde generaties min één.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  rijen?: number
  kolommen?: number
  start?: number[][]
  gens?: number[]
  /** Breedte van één cel in px. */
  cel?: number
  at?: number
}>(), {
  rijen: 8,
  kolommen: 8,
  start: () => [[0, 1], [1, 2], [2, 0], [2, 1], [2, 2]],
  gens: () => [0, 1, 2, 3, 4],
  cel: 44,
  at: 1,
})

const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.gens.length - 1))

function volgende(l: Set<number>): Set<number> {
  const R = props.rijen
  const K = props.kolommen
  const uit = new Set<number>()
  for (let r = 0; r < R; r++) {
    for (let k = 0; k < K; k++) {
      let n = 0
      for (let dr = -1; dr <= 1; dr++) {
        for (let dk = -1; dk <= 1; dk++) {
          if ((dr || dk) && r + dr >= 0 && r + dr < R && k + dk >= 0 && k + dk < K && l.has((r + dr) * K + k + dk)) n++
        }
      }
      const leeft = l.has(r * K + k)
      if ((leeft && (n === 2 || n === 3)) || (!leeft && n === 3)) uit.add(r * K + k)
    }
  }
  return uit
}

const toestand = (g: number) => {
  let l = new Set<number>(props.start.map(([r, k]) => r * props.kolommen + k))
  for (let i = 0; i < g; i++) l = volgende(l)
  return l
}
const nu = computed(() => toestand(props.gens[klik.value]))
const vorig = computed(() => (klik.value === 0 ? new Set<number>() : toestand(props.gens[klik.value - 1])))
const cellen = computed(() => {
  const uit: { r: number; k: number; staat: string }[] = []
  for (let r = 0; r < props.rijen; r++) {
    for (let k = 0; k < props.kolommen; k++) {
      const i = r * props.kolommen + k
      uit.push({ r, k, staat: nu.value.has(i) ? 'leeft' : vorig.value.has(i) ? 'spoor' : 'dood' })
    }
  }
  return uit
})
</script>

<template>
  <div class="ls">
    <svg :width="kolommen * cel" :height="rijen * cel" :viewBox="`0 0 ${kolommen * cel} ${rijen * cel}`">
      <rect
        v-for="c in cellen"
        :key="c.r * kolommen + c.k"
        :x="c.k * cel + 1.5"
        :y="c.r * cel + 1.5"
        :width="cel - 3"
        :height="cel - 3"
        rx="3"
        :class="`ls-${c.staat}`"
      />
    </svg>
    <p class="ls-tekst">
      generatie <strong>{{ gens[klik] }}</strong>, levend: <strong>{{ nu.size }}</strong>
    </p>
  </div>
</template>

<style>
.ls-dood { fill: var(--c-sage); opacity: 0.35; }
.ls-leeft { fill: var(--c-forest); }
.ls-spoor { fill: none; stroke: var(--c-moss); stroke-width: 2.5; stroke-dasharray: 5 4; }
.slidev-layout p.ls-tekst { font-size: 26px; margin: 10px 0 0; }
@container dia (max-width: 700px) {
.ls svg { max-width: 100%; height: auto; }
}
</style>
