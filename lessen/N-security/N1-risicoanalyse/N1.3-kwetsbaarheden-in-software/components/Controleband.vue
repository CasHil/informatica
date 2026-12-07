<script setup lang="ts">
/**
 * Dezelfde invoer door twee versies van een functie: zonder en met controle.
 * Klik 1 toont de uitkomsten zonder controle (de schadelijke gemarkeerd),
 * klik 2 toont de uitkomsten met controle. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 2` op de slide.
 *
 *   <Controleband :rijen="[{ invoer: '-3', zonder: '-7.5', schade: true, met: 'ongeldig' }]" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Rij { invoer: string; zonder: string; schade?: boolean; met: string }

const props = withDefaults(defineProps<{ rijen: Rij[]; at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))
</script>

<template>
  <div class="cb">
    <div class="cb-rij cb-kop">
      <span>Invoer</span>
      <span>Zonder controle</span>
      <span>Met controle</span>
    </div>
    <div v-for="(r, i) in rijen" :key="i" class="cb-rij">
      <code class="cb-invoer">{{ r.invoer }}</code>
      <span class="cb-cel" :class="{ 'is-open': stap >= 1, 'is-schade': r.schade }">{{ r.zonder }}</span>
      <span class="cb-cel is-goed" :class="{ 'is-open': stap >= 2 }">{{ r.met }}</span>
    </div>
  </div>
</template>

<style>
.cb { margin-top: 18px; }
.cb-rij { display: grid; grid-template-columns: 150px 1fr 1fr; gap: 16px; align-items: center; margin: 10px 0; }
.cb-kop { font-weight: 700; color: var(--c-moss); font-size: 22px; }
.slidev-layout .cb-invoer { font-family: var(--f-mono); font-size: 28px; font-weight: 700; background: none; padding: 0; }
.cb-cel {
  font-family: var(--f-mono); font-size: 24px; padding: 8px 14px; border-radius: var(--r-sm);
  background: var(--c-sage); opacity: 0; transition: opacity 0.3s ease, background-color 0.3s ease;
}
.cb-cel.is-open { opacity: 1; }
.cb-cel.is-schade { background: var(--c-sunflower); }
</style>
