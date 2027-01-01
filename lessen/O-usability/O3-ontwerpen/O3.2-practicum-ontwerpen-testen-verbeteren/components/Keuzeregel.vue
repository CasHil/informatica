<script setup lang="ts">
/**
 * Een ontwerpkeuze in drie delen: de keuze, het model uit thema O, de verwachting die een test kan weerleggen.
 * Eén klik per deel. Het beeld hangt alleen af van het kliknummer (zet `clicks:` op 3).
 *
 *   <Keuzeregel :keuze="'...'" :model="'...'" :verwachting="'...'" :slecht="'...'" />
 *
 * `slecht` is een verwachting die een test niet kan weerleggen; ze staat na klik 3 doorgestreept ernaast.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

defineProps<{ keuze: string; model: string; verwachting: string; slecht?: string }>()
const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))
</script>

<template>
  <div class="kr">
    <div class="kr-deel is-zicht"><b>Ontwerpkeuze</b><span>{{ keuze }}</span></div>
    <div class="kr-deel" :class="{ 'is-zicht': klik >= 1 }"><b>Model</b><span>{{ model }}</span></div>
    <div class="kr-deel" :class="{ 'is-zicht': klik >= 2 }"><b>Verwachting</b><span>{{ verwachting }}</span></div>
    <p v-if="slecht" class="kr-slecht" :class="{ 'is-zicht': klik >= 3 }"><s>{{ slecht }}</s> Dit kan een test niet weerleggen.</p>
  </div>
</template>

<style>
.kr { display: flex; flex-direction: column; gap: 12px; margin-top: 8px; }
.kr-deel { display: grid; grid-template-columns: 200px 1fr; gap: 10px; font-size: 24px; line-height: 1.25; padding: 10px 14px; border-left: 6px solid var(--c-forest); background: var(--c-track); border-radius: 0 var(--r-sm) var(--r-sm) 0; opacity: 0; transform: translateY(-6px); transition: opacity 0.4s, transform 0.4s; }
.kr-deel.is-zicht { opacity: 1; transform: none; }
.kr-deel b { color: var(--c-forest); }
.slidev-layout p.kr-slecht { font-size: 22px; margin: 10px 0 0; opacity: 0; transition: opacity 0.4s; max-width: 760px; }
.slidev-layout p.kr-slecht.is-zicht { opacity: 1; }
@media (prefers-reduced-motion: reduce) { .kr-deel, .kr-slecht { transition: none; } }
</style>
