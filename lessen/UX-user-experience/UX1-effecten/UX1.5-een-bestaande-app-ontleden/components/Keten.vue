<script setup lang="ts">
/**
 * De keten van een ontleding: keuze, effect, voor wie, en daarna (op de slide over
 * zekerheid) het meetteken. Elke klik onthult één rij. Het beeld hangt alleen af van
 * het kliknummer. Zet `clicks:` op de slide gelijk aan het aantal rijen.
 *
 *   <Keten :rijen="[{ naam: 'Keuze', tekst: '...' }, { naam: 'Effect', tekst: '...', soort: 'doen' }]" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

defineProps<{ rijen: { naam: string; tekst: string; soort?: string }[] }>()
const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))
</script>

<template>
  <div class="kt">
    <div v-for="(r, i) in rijen" :key="i" class="kt-rij" :class="{ 'is-open': klik > i }">
      <p class="kt-naam">{{ r.naam }}</p>
      <p class="kt-tekst">{{ r.tekst }}<span v-if="r.soort" class="kt-soort"> {{ r.soort }}</span></p>
    </div>
  </div>
</template>

<style>
.kt { display: flex; flex-direction: column; gap: 22px; margin-top: 16px; }
.kt-rij {
  display: grid; grid-template-columns: 190px 1fr; column-gap: 24px; align-items: baseline;
  opacity: 0; transform: translateY(8px); transition: opacity 0.3s, transform 0.3s;
}
.kt-rij.is-open { opacity: 1; transform: none; }
.slidev-layout .kt-rij p { margin: 0; }
.slidev-layout p.kt-naam { font-size: 30px; font-weight: 900; color: var(--c-forest); }
.slidev-layout p.kt-tekst { font-size: 26px; line-height: 1.25; }
.kt-soort { font-weight: 900; color: var(--c-forest); background: var(--c-sunflower); border-radius: var(--r-sm); padding: 0 8px; margin-left: 6px; }
@media (prefers-reduced-motion: reduce) { .kt-rij { transition: none; } }
</style>
