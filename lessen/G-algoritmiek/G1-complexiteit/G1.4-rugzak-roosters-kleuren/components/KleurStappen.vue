<script setup lang="ts">
/**
 * Een kleuring stap voor stap opbouwen, één klik per knoop, met de hardop-gedachte eronder.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks:` gelijk aan het aantal stappen.
 *
 *   <KleurStappen />    (standaard: de kleurpuzzel van G1.4)
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import KleurGraaf from './KleurGraaf.vue'
import { knopen as k0, kanten as e0, stappen as s0 } from './data'

const props = withDefaults(defineProps<{
  knopen?: { id: string; x: number; y: number }[]
  kanten?: [string, string][]
  stappen?: { knoop: string; kleur: number; zeg: string }[]
  at?: number
}>(), { knopen: () => k0, kanten: () => e0, stappen: () => s0, at: 1 })

const { $clicks } = useSlideContext()
const n = computed(() => Math.min(props.stappen.length, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const kleur = computed(() => {
  const m: Record<string, number> = {}
  for (const s of props.stappen.slice(0, n.value)) m[s.knoop] = s.kleur
  return m
})
const nu = computed(() => (n.value > 0 ? props.stappen[n.value - 1] : null))
</script>

<template>
  <div>
    <KleurGraaf :knopen="knopen" :kanten="kanten" :kleur="kleur" :markeer="nu ? [nu.knoop] : []" teller />
    <p class="les-bijschrift ks-zeg">{{ nu ? nu.zeg : 'Nog geen enkele knoop heeft een kleur.' }}</p>
  </div>
</template>

<style>
.slidev-layout p.ks-zeg { font-size: 24px; color: var(--c-ink); min-height: 34px; margin-top: 6px; }
@container dia (max-width: 700px) {
  .slidev-layout p.ks-zeg { font-size: 20px; }
}
</style>
