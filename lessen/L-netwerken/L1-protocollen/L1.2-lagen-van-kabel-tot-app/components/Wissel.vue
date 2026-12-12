<script setup lang="ts">
/**
 * Lagen zijn los van elkaar te vervangen. Klik 1: wifi wordt kabel, alleen de laag verbinding
 * verandert. Klik 2: ook de browser wordt een andere browser, alleen de laag toepassing verandert.
 * De rest blijft staan. Het beeld hangt alleen af van het kliknummer. Zet `clicks: 2` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(2, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const lagen = computed(() => [
  { naam: 'Toepassing', ding: stap.value >= 2 ? 'andere browser, HTTP' : 'browser, HTTP', nieuw: stap.value === 2 },
  { naam: 'Transport', ding: 'TCP', nieuw: false },
  { naam: 'Internet', ding: 'IP', nieuw: false },
  { naam: 'Verbinding', ding: stap.value >= 1 ? 'kabel' : 'wifi', nieuw: stap.value === 1 },
])
const regel = [
  'Sam surft via wifi.',
  'Sam pakt een kabel. Alleen de laag verbinding is anders.',
  'Sam gebruikt een andere browser. Alleen de laag toepassing is anders.',
]
</script>

<template>
  <div class="ws">
    <div v-for="(l, i) in lagen" :key="i" class="ws-laag" :class="{ 'is-nieuw': l.nieuw }">
      <span class="ws-naam">{{ l.naam }}</span>
      <span class="ws-ding">{{ l.ding }}</span>
      <span class="ws-vlag" :style="{ visibility: stap >= 1 ? 'visible' : 'hidden' }">{{ l.nieuw ? 'nieuw' : 'gelijk' }}</span>
    </div>
    <p class="ws-regel">{{ regel[stap] }}</p>
  </div>
</template>

<style>
.ws { margin-top: 12px; display: flex; flex-direction: column; gap: 8px; }
.ws-laag {
  display: grid;
  grid-template-columns: 210px 1fr 110px;
  align-items: center;
  height: 54px;
  padding: 0 16px;
  border-radius: var(--r-sm);
  background: var(--c-sage);
  font-size: 26px;
  transition: background-color 0.3s ease;
}
.ws-laag.is-nieuw { background: var(--c-sunflower); }
.ws-naam { font-weight: 900; color: var(--c-forest); }
.ws-laag.is-nieuw .ws-naam { color: var(--c-ink); }
.ws-ding { font-family: var(--f-mono); font-weight: 700; }
.ws-vlag { font-size: 18px; font-weight: 900; text-align: center; color: var(--c-cream); background: var(--c-forest); border-radius: var(--r-sm); padding: 2px 0; }
.ws-laag.is-nieuw .ws-vlag { opacity: 1; background: var(--c-ink); }
.slidev-layout .ws-regel { margin-top: 12px; font-size: 26px; font-weight: 700; min-height: 36px; }
@container dia (max-width: 700px) {
  .ws-laag { grid-template-columns: 150px 1fr 90px; padding: 0 10px; font-size: 24px; }
  .ws-vlag { font-size: 16px; }
}
</style>
