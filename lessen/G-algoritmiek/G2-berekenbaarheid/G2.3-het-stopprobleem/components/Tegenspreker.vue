<script setup lang="ts">
/**
 * Het bewijs dat `stopt` niet kan bestaan, één denkstap per klik: bovenaan de vraag wat
 * stopt(dwars, dwars) zegt, links het antwoord "ja", rechts het antwoord "nee", beide eindigen in een
 * tegenspraak, onderaan de conclusie. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 7` op de slide.
 *
 *   <Tegenspreker />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 0 })
const { $clicks } = useSlideContext()
const k = computed(() => Math.min(7, Math.max(0, ($clicks.value ?? 0) - props.at)))

const ja = [
  'stopt zegt: ja, dwars(dwars) stopt',
  'Dan voert dwars de lus uit: hij gaat eeuwig door',
  'Tegenspraak: stopt zei dat hij stopt',
]
const nee = [
  'stopt zegt: nee, dwars(dwars) gaat eeuwig door',
  'Dan slaat dwars de lus over: hij stopt meteen',
  'Tegenspraak: stopt zei dat hij eeuwig doorgaat',
]
</script>

<template>
  <div class="ts">
    <div class="ts-vraag">stopt(dwars, dwars): wat zegt dat?</div>
    <div class="ts-kolommen">
      <div class="ts-kolom">
        <div class="ts-kop">Stel: ja</div>
        <div v-for="(t, i) in ja" :key="'j' + i" class="ts-stap" :class="{ 'is-uit': k < i + 1, 'is-nu': k === i + 1, 'is-fout': i === 2 }">{{ t }}</div>
      </div>
      <div class="ts-kolom">
        <div class="ts-kop">Stel: nee</div>
        <div v-for="(t, i) in nee" :key="'n' + i" class="ts-stap" :class="{ 'is-uit': k < i + 4, 'is-nu': k === i + 4, 'is-fout': i === 2 }">{{ t }}</div>
      </div>
    </div>
    <div class="ts-slot" :class="{ 'is-uit': k < 7 }">Beide antwoorden zijn fout. Dus zo'n stopt bestaat niet.</div>
  </div>
</template>

<style>
.ts { margin-top: 6px; }
.ts-vraag { font-family: var(--f-mono); font-size: 26px; font-weight: 700; background: var(--c-forest); color: var(--c-cream); border-radius: var(--r-sm); padding: 8px 16px; display: inline-block; }
.ts-kolommen { display: flex; gap: 28px; margin-top: 10px; }
.ts-kolom { flex: 1; display: flex; flex-direction: column; gap: 8px; }
.ts-kop { font-size: 22px; font-weight: 700; color: var(--c-moss); }
.ts-stap { font-size: 24px; line-height: 1.2; background: var(--c-sage); color: var(--c-ink); border-radius: var(--r-sm); padding: 10px 14px; min-height: 74px; display: flex; align-items: center; transition: opacity 0.4s ease; }
.ts-stap.is-nu { box-shadow: inset 0 0 0 4px var(--c-forest); }
.ts-stap.is-fout { background: var(--c-sunflower); font-weight: 700; }
.ts-stap.is-uit { opacity: 0; }
.ts-slot { margin-top: 8px; font-size: 28px; font-weight: 700; color: var(--c-forest); transition: opacity 0.4s ease; }
.ts-slot.is-uit { opacity: 0; }
</style>
