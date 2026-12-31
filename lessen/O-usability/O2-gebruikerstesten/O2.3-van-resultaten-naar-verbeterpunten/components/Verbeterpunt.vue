<script setup lang="ts">
/**
 * Een verbeterpunt bouwen: eerst de vage versie, dan één voor één de drie delen.
 * Het beeld hangt alleen af van het kliknummer (zet `clicks:` op 3).
 *
 *   const vaag = 'Maak de reserveerknop duidelijker.'
 *   const delen = [
 *     { kop: 'Probleem en bewijs', tekst: '...' },
 *     { kop: 'Verandering', tekst: '...' },
 *     { kop: 'Controle', tekst: '...' },
 *   ]
 *   <Verbeterpunt :vaag="vaag" :delen="delen" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

defineProps<{ vaag: string; delen: { kop: string; tekst: string }[] }>()
const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))
</script>

<template>
  <div class="vb">
    <p class="vb-vaag" :class="{ 'is-oud': klik >= 1 }">{{ vaag }}</p>
    <div v-for="(d, i) in delen" :key="i" class="vb-deel" :class="{ 'is-zicht': klik >= i + 1 }">
      <b>{{ d.kop }}</b><span>{{ d.tekst }}</span>
    </div>
  </div>
</template>

<style>
.vb { display: flex; flex-direction: column; gap: 12px; }
.slidev-layout p.vb-vaag { font-size: 26px; font-weight: 700; margin: 0 0 6px; padding: 10px 16px; border-radius: var(--r-sm); background: var(--c-track); transition: opacity 0.4s; max-width: 780px; }
.slidev-layout p.vb-vaag.is-oud { color: var(--c-muted); text-decoration: line-through; }
.vb-deel { display: grid; grid-template-columns: 210px 1fr; gap: 10px; font-size: 22px; line-height: 1.25; opacity: 0; transform: translateY(-6px); transition: opacity 0.4s, transform 0.4s; padding: 8px 14px; border-left: 6px solid var(--c-forest); }
.vb-deel.is-zicht { opacity: 1; transform: none; }
.vb-deel b { color: var(--c-forest); }
@media (prefers-reduced-motion: reduce) { .vb-deel, .vb-vaag { transition: none; } }
</style>
