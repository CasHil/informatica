<script setup lang="ts">
/**
 * K1: een formule regel voor regel uitrekenen of herschrijven. Elke klik toont één regel
 * extra, met rechts een korte uitleg. Het beeld hangt alleen af van het kliknummer.
 *
 *   <LogicaRegels :regels="[
 *     { tekst: 'A AND NOT B', zeg: 'de formule' },
 *     { tekst: '1 AND NOT 0', zeg: 'vul A = 1 en B = 0 in' },
 *   ]" />
 *
 * Klik 0 toont de eerste regel. Zet `clicks:` op de slide op het aantal regels min 1.
 * `at` is de klik waarop de tweede regel verschijnt (standaard 1).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  regels: { tekst: string; zeg?: string }[]
  at?: number
}>(), { at: 1 })

const { $clicks } = useSlideContext()
const n = computed(() => Math.min(props.regels.length, 1 + Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
</script>

<template>
  <div class="rg">
    <div v-for="(r, i) in regels.slice(0, n)" :key="i" class="rg-rij" :class="{ 'is-nu': i === n - 1 }">
      <span class="rg-tekst">{{ r.tekst }}</span>
      <span v-if="r.zeg" class="rg-zeg">{{ r.zeg }}</span>
    </div>
  </div>
</template>

<style>
.rg { display: flex; flex-direction: column; gap: 10px; margin-top: 18px; }
.rg-rij { display: flex; align-items: baseline; gap: 28px; padding: 8px 16px; border-left: 6px solid var(--c-sage); color: var(--c-moss); }
.rg-rij.is-nu { border-left-color: var(--c-sunflower); color: var(--c-ink); background: rgba(214, 211, 232, 0.35); }
.rg-tekst { font-family: var(--f-mono); font-size: 30px; font-weight: 700; min-width: 480px; }
.rg-zeg { font-size: 22px; }
@container dia (max-width: 700px) {
  .rg-rij { flex-wrap: wrap; gap: 2px 28px; }
  .rg-tekst { min-width: 0; font-size: 26px; }
}
</style>
