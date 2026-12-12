<script setup lang="ts">
/**
 * Acht flipflops naast elkaar: samen een byte. Elke klik schrijft het volgende getal
 * uit `waarden`; het beeld hangt alleen af van het kliknummer. De eerste waarde is de
 * beginstand bij klik 0. Zet `clicks:` op de slide gelijk aan `waarden.length - 1`.
 *
 * <Register :waarden="[0, 5, 200]" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  waarden: number[]
  /** Tekst onder het beeld, per kliknummer (de laatste blijft staan). */
  tekst?: string[]
}>(), {})

const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), props.waarden.length - 1))
const getal = computed(() => props.waarden[klik.value])
const gewichten = [128, 64, 32, 16, 8, 4, 2, 1]
const bits = computed(() => gewichten.map(g => ((getal.value >> Math.log2(g)) & 1)))
const regel = computed(() => props.tekst?.[Math.min(klik.value, (props.tekst?.length ?? 1) - 1)] ?? '')
</script>

<template>
  <div class="reg">
    <div class="reg-rij">
      <div v-for="(g, i) in gewichten" :key="g" class="reg-cel">
        <span class="reg-gewicht">{{ g }}</span>
        <span class="reg-bit" :class="{ 'is-aan': bits[i] === 1 }">{{ bits[i] }}</span>
        <span class="reg-naam">flipflop</span>
      </div>
    </div>
    <p class="reg-getal">= <strong>{{ getal }}</strong></p>
    <p v-if="tekst" class="les-bijschrift reg-tekst">{{ regel }}</p>
  </div>
</template>

<style>
.reg-rij { display: grid; grid-template-columns: repeat(8, 1fr); gap: 10px; margin-top: 10px; }
.reg-cel { display: flex; flex-direction: column; align-items: center; }
.reg-gewicht { font-size: 20px; font-weight: 700; color: var(--c-moss); font-variant-numeric: tabular-nums; }
.reg-bit {
  width: 100%; height: 76px; margin: 4px 0;
  display: flex; align-items: center; justify-content: center;
  font-size: 40px; font-weight: 700; border-radius: var(--r-sm);
  background: var(--c-sage); color: var(--c-ink);
  transition: background-color 0.3s ease, color 0.3s ease;
}
.reg-bit.is-aan { background: var(--c-forest); color: var(--c-cream); }
.reg-naam { font-size: 15px; color: var(--c-moss); }
.slidev-layout p.reg-getal { font-size: 56px; font-weight: 700; color: var(--c-forest); margin-top: 18px; font-variant-numeric: tabular-nums; }
.slidev-layout p.reg-tekst { font-size: var(--t-body); color: var(--c-ink); min-height: 1.6em; }
@container dia (max-width: 700px) {
  .reg-rij { grid-template-columns: repeat(4, 1fr); gap: 10px 8px; }
  .reg-naam { font-size: 16px; }
}
</style>
