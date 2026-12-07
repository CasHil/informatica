<script setup lang="ts">
/**
 * Een afweging in vier delen: eis, voordeel, prijs, keuze. Het beeld hangt alleen af van het kliknummer.
 *
 *   modus "markeer" (standaard): de hele tekst staat er; klik k geeft deel k een kleur en een naam.
 *   modus "bouw":                de delen verschijnen één voor één, met hun naam.
 *
 * Zet `clicks:` op de slide op 4 (delen.length).
 *
 *   <Afweging :delen="[{ soort: 'Eis', tekst: '...' }, ...]" bouw />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Deel { soort: string; tekst: string }
const props = defineProps<{ delen: Deel[]; bouw?: boolean }>()
const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)
</script>

<template>
  <div class="af">
    <div
      v-for="(d, i) in delen" :key="i" class="af-rij"
      :class="{ 'is-weg': bouw && klik < i + 1, 'is-nu': klik === i + 1, 'is-klaar': klik > i + 1 }"
    >
      <span class="af-soort" :class="{ 'is-aan': klik >= i + 1 }">{{ klik >= i + 1 ? d.soort : '' }}</span>
      <span class="af-tekst">{{ d.tekst }}</span>
    </div>
  </div>
</template>

<style>
.af { display: flex; flex-direction: column; gap: 14px; margin-top: 8px; }
.af-rij { display: grid; grid-template-columns: 110px 1fr; gap: 16px; align-items: start; transition: opacity 0.3s; }
.af-rij.is-weg { opacity: 0; }
.af-soort { font-weight: 900; font-size: 22px; color: var(--c-forest); padding-top: 2px; }
.af-tekst { font-size: 24px; line-height: 1.3; padding: 2px 8px; border-radius: 4px; transition: background-color 0.3s; }
.af-rij.is-nu .af-tekst { background: var(--c-sunflower); }
.af-rij.is-klaar .af-tekst { background: var(--c-sage); }
</style>
