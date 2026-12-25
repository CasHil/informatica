<script setup lang="ts">
/**
 * Buren tellen voor een paar cellen, daarna de hele nieuwe generatie. Eén klik per cel.
 * De cel waar ik naar kijk heeft een dikke rand, de acht buren een gele rand.
 * Laatste klik: het hele rooster na één stap. Het beeld hangt alleen af van het kliknummer.
 *
 * Zet `clicks:` op de slide gelijk aan het aantal cellen in `cellen` plus één.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  rijen?: number
  kolommen?: number
  start?: number[][]
  /** De cellen waar de docent naar kijkt, in volgorde: [rij, kolom]. */
  cellen?: number[][]
  cel?: number
}>(), {
  rijen: 5,
  kolommen: 5,
  start: () => [[0, 1], [1, 2], [2, 0], [2, 1], [2, 2]],
  cellen: () => [[0, 1], [1, 0], [1, 1], [1, 2]],
  cel: 70,
})

const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), props.cellen.length + 1))
const levend = computed(() => new Set(props.start.map(([r, k]) => r * props.kolommen + k)))

function buren(r: number, k: number) {
  let n = 0
  for (let dr = -1; dr <= 1; dr++) {
    for (let dk = -1; dk <= 1; dk++) {
      if ((dr || dk) && r + dr >= 0 && r + dr < props.rijen && k + dk >= 0 && k + dk < props.kolommen
        && levend.value.has((r + dr) * props.kolommen + k + dk)) n++
    }
  }
  return n
}
function wordt(r: number, k: number) {
  const n = buren(r, k)
  const leeft = levend.value.has(r * props.kolommen + k)
  return (leeft && (n === 2 || n === 3)) || (!leeft && n === 3)
}

const nieuw = computed(() => {
  const s = new Set<number>()
  for (let r = 0; r < props.rijen; r++) for (let k = 0; k < props.kolommen; k++) if (wordt(r, k)) s.add(r * props.kolommen + k)
  return s
})
const kijk = computed(() => (klik.value >= 1 && klik.value <= props.cellen.length ? props.cellen[klik.value - 1] : null))
const klaar = computed(() => klik.value === props.cellen.length + 1)

const vakjes = computed(() => {
  const uit: { r: number; k: number; leeft: boolean; focus: boolean; buur: boolean }[] = []
  const bron = klaar.value ? nieuw.value : levend.value
  for (let r = 0; r < props.rijen; r++) {
    for (let k = 0; k < props.kolommen; k++) {
      const focus = !!kijk.value && kijk.value[0] === r && kijk.value[1] === k
      const buur = !!kijk.value && !focus && Math.abs(kijk.value[0] - r) <= 1 && Math.abs(kijk.value[1] - k) <= 1
      uit.push({ r, k, leeft: bron.has(r * props.kolommen + k), focus, buur })
    }
  }
  return uit
})

function reden(leeft: boolean, n: number) {
  if (!leeft) return n === 3 ? 'precies 3 buren: wordt levend' : 'geen 3 buren: blijft dood'
  if (n < 2) return 'te weinig buren: dood'
  return n > 3 ? 'te veel buren: dood' : '2 of 3 is goed: blijft leven'
}

const tekst = computed(() => {
  if (klaar.value) return 'Alle cellen tegelijk: dit is de nieuwe generatie.'
  if (!kijk.value) return 'Dit is generatie 0. Bij een paar cellen zie je wat er gebeurt.'
  const [r, k] = kijk.value
  const n = buren(r, k)
  const leeft = levend.value.has(r * props.kolommen + k)
  const soort = leeft ? 'Levend' : 'Dood'
  return `${soort}, ${n} levende ${n === 1 ? 'buur' : 'buren'}: ${reden(leeft, n)}.`
})
</script>

<template>
  <div class="bt">
    <svg :width="kolommen * cel" :height="rijen * cel" :viewBox="`0 0 ${kolommen * cel} ${rijen * cel}`">
      <rect
        v-for="v in vakjes"
        :key="v.r * kolommen + v.k"
        :x="v.k * cel + 3"
        :y="v.r * cel + 3"
        :width="cel - 6"
        :height="cel - 6"
        rx="4"
        :class="['bt-vak', v.leeft ? 'is-leeft' : 'is-dood', { 'is-focus': v.focus, 'is-buur': v.buur }]"
      />
    </svg>
    <p class="bt-tekst">{{ tekst }}</p>
  </div>
</template>

<style>
.bt { display: grid; grid-template-columns: auto 1fr; column-gap: 36px; align-items: start; }
.bt p.bt-tekst, .slidev-layout p.bt-tekst { font-size: 28px; margin: 10px 0 0; max-width: 440px; }
.bt-vak { transition: fill 0.3s ease; }
.bt-vak.is-dood { fill: var(--c-sage); opacity: 0.45; }
.bt-vak.is-leeft { fill: var(--c-forest); opacity: 1; }
.bt-vak.is-buur { stroke: var(--c-sunflower); stroke-width: 6; opacity: 1; }
.bt-vak.is-focus { stroke: var(--c-ink); stroke-width: 6; opacity: 1; }
@container dia (max-width: 700px) {
.bt { grid-template-columns: 1fr; row-gap: 8px; }
.bt svg { max-width: 100%; height: auto; }
.bt p.bt-tekst, .slidev-layout p.bt-tekst { max-width: none; }
}
</style>
