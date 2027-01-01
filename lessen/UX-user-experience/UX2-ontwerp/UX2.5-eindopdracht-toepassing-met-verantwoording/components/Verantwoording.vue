<script setup lang="ts">
/**
 * Een verantwoording van één ontwerpkeuze in vier delen, een klik per deel:
 * de keuze, voor wie en waar, het effect, en het bewijs met wat het betekent.
 * Het beeld hangt alleen af van het kliknummer (zet `clicks:` op 3 bij vier delen).
 *
 *   <Verantwoording :delen="[{ kop: 'De keuze', tekst: '...' }, ...]" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

defineProps<{ delen: { kop: string; tekst: string }[] }>()
const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))
</script>

<template>
  <div class="vw">
    <div v-for="(d, i) in delen" :key="i" class="vw-deel" :class="{ 'is-zicht': klik >= i }">
      <b>{{ d.kop }}</b><span>{{ d.tekst }}</span>
    </div>
  </div>
</template>

<style>
.vw { display: flex; flex-direction: column; gap: 9px; margin-top: 6px; width: 880px; }
.vw-deel { display: grid; grid-template-columns: 200px 1fr; gap: 10px; font-size: 20px; line-height: 1.25; padding: 9px 14px; border-left: 6px solid var(--c-forest); background: var(--c-track); border-radius: 0 var(--r-sm) var(--r-sm) 0; opacity: 0; transform: translateY(-6px); transition: opacity 0.4s, transform 0.4s; }
.vw-deel.is-zicht { opacity: 1; transform: none; }
.vw-deel b { color: var(--c-forest); }
@media (prefers-reduced-motion: reduce) { .vw-deel { transition: none; } }
@container dia (max-width: 700px) {
.vw { width: 100%; }
.vw-deel { grid-template-columns: 1fr; gap: 2px; }
}
</style>
