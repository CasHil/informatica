<script setup lang="ts">
/**
 * Een keten in rijen: links een label, rechts de zin. Elke klik toont de volgende rij,
 * de nieuwste rij staat in het geel. Het beeld hangt alleen af van het kliknummer.
 * Met `vooraf` staan de eerste rijen er al zonder klik (bijvoorbeeld de ontwerpkeuze).
 * Zet `clicks:` op de slide gelijk aan het aantal rijen min `vooraf`.
 *
 * <Keten :rijen="[{ kop: 'Ontwerpkeuze', tekst: '…' }, { kop: 'Effect', tekst: '…' }]" :vooraf="1" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  rijen: { kop: string, tekst: string }[]
  vooraf?: number
  at?: number
}>(), { vooraf: 0, at: 1 })

const { $clicks } = useSlideContext()
const zichtbaar = computed(() => props.vooraf + Math.max(0, ($clicks.value ?? 0) - props.at + 1))
</script>

<template>
  <div class="kt">
    <div
      v-for="(r, i) in rijen"
      :key="i"
      class="kt-rij"
      :class="{ 'is-open': i < zichtbaar, 'is-nu': i === zichtbaar - 1 && zichtbaar > vooraf }"
    >
      <div class="kt-kop">{{ r.kop }}</div>
      <div class="kt-tekst">{{ r.tekst }}</div>
    </div>
  </div>
</template>

<style>
.kt { display: flex; flex-direction: column; gap: 12px; margin-top: 18px; max-width: 840px; }
.kt-rij {
  display: grid;
  grid-template-columns: 190px 1fr;
  gap: 18px;
  align-items: baseline;
  padding: 10px 14px;
  border-left: 6px solid var(--c-sage);
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.35s ease, transform 0.35s ease;
}
.kt-rij.is-open { opacity: 1; transform: none; }
.kt-rij.is-nu { border-left-color: var(--c-sunflower); background: rgba(242, 183, 5, 0.18); }
.kt-kop { font-weight: 900; font-size: 22px; color: var(--c-forest); }
.kt-tekst { font-size: 22px; line-height: 1.3; color: var(--c-ink); }
</style>
