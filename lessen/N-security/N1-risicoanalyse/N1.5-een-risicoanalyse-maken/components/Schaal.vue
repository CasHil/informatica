<script setup lang="ts">
/**
 * Twee schalen van 1 tot 3 naast elkaar, voor kans en voor gevolg. Klik 1 toont de kans,
 * klik 2 het gevolg. Het beeld hangt alleen van het kliknummer af. Zet `clicks: 2` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Kolom { naam: string; rijen: { cijfer: number; woord: string; anker: string }[] }

withDefaults(defineProps<{ kolommen?: Kolom[] }>(), {
  kolommen: () => [
    {
      naam: 'Kans',
      rijen: [
        { cijfer: 1, woord: 'zelden', anker: 'minder dan eens per jaar' },
        { cijfer: 2, woord: 'soms', anker: 'ongeveer eens per jaar' },
        { cijfer: 3, woord: 'vaak', anker: 'meer dan eens per jaar' },
      ],
    },
    {
      naam: 'Gevolg',
      rijen: [
        { cijfer: 1, woord: 'klein', anker: 'vervelend, snel hersteld' },
        { cijfer: 2, woord: 'middel', anker: 'dagen werk of wat geld' },
        { cijfer: 3, woord: 'groot', anker: 'gegevens van kinderen of veel geld' },
      ],
    },
  ],
})

const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)
</script>

<template>
  <div class="sc">
    <div v-for="(k, i) in kolommen" :key="k.naam" class="sc-kolom" :class="{ 'is-open': klik > i }">
      <p class="sc-naam">{{ k.naam }}</p>
      <div v-for="r in k.rijen" :key="r.cijfer" class="sc-rij">
        <span class="sc-cijfer">{{ r.cijfer }}</span>
        <span class="sc-tekst"><b>{{ r.woord }}</b><br>{{ r.anker }}</span>
      </div>
    </div>
  </div>
</template>

<style>
.sc { display: flex; gap: 56px; margin-top: 14px; }
.sc-kolom { flex: 1; opacity: 0; transition: opacity 0.4s; }
.sc-kolom.is-open { opacity: 1; }
.slidev-layout p.sc-naam { font-size: var(--t-heading); font-weight: 900; margin: 0 0 10px; color: var(--c-forest); }
.sc-rij { display: flex; align-items: center; gap: 16px; margin: 12px 0; }
.sc-cijfer { flex: none; width: 54px; height: 54px; border-radius: 50%; background: var(--c-forest); color: var(--c-cream); display: flex; align-items: center; justify-content: center; font-size: 30px; font-weight: 900; }
.sc-tekst { font-size: 22px; line-height: 1.2; }
@media (prefers-reduced-motion: reduce) { .sc-kolom { transition: none; } }
</style>
