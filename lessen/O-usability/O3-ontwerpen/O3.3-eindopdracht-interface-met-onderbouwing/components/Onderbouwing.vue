<script setup lang="ts">
/**
 * Een onderbouwing van één ontwerpkeuze in vier zinnen, een klik per zin:
 * de keuze, het model in eigen woorden, de verwachting met de uitslag, en wat er daarom verandert.
 * Het beeld hangt alleen af van het kliknummer (zet `clicks:` op 4).
 *
 *   <Onderbouwing :delen="[{ kop: 'Keuze', tekst: '...' }, ...]" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

defineProps<{ delen: { kop: string; tekst: string }[] }>()
const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))
</script>

<template>
  <div class="ob">
    <div v-for="(d, i) in delen" :key="i" class="ob-deel" :class="{ 'is-zicht': klik >= i }">
      <b>{{ d.kop }}</b><span>{{ d.tekst }}</span>
    </div>
  </div>
</template>

<style>
.ob { display: flex; flex-direction: column; gap: 10px; margin-top: 6px; }
.ob-deel { display: grid; grid-template-columns: 190px 1fr; gap: 10px; font-size: 21px; line-height: 1.25; padding: 10px 14px; border-left: 6px solid var(--c-forest); background: var(--c-track); border-radius: 0 var(--r-sm) var(--r-sm) 0; opacity: 0; transform: translateY(-6px); transition: opacity 0.4s, transform 0.4s; }
.ob-deel.is-zicht { opacity: 1; transform: none; }
.ob-deel b { color: var(--c-forest); }
@media (prefers-reduced-motion: reduce) { .ob-deel { transition: none; } }
</style>
