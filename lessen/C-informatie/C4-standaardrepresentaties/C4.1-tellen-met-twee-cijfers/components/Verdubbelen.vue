<script setup lang="ts">
/**
 * Elke extra bit verdubbelt het aantal getallen. Bij klik 0 ligt er één kaart, bij elke klik komt
 * er links een kaart bij met dubbel zoveel waarde, tot er acht zijn: één byte.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 7` op de slide.
 *
 *   <Verdubbelen />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import KaartRij from './KaartRij.vue'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const k = computed(() => Math.min(8, 1 + Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const waarden = computed(() => Array.from({ length: k.value }, (_, i) => 2 ** (k.value - 1 - i)))
const aantal = computed(() => 2 ** k.value)
const trap = computed(() => Array.from({ length: k.value }, (_, i) => 2 ** (i + 1)))
const nl = new Intl.NumberFormat('nl-NL')
</script>

<template>
  <div class="vb">
    <div class="vb-kaarten">
      <KaartRij :waarden="waarden" :open="waarden.map(() => true)" klein :stippen="false" />
    </div>
    <p class="vb-label">{{ k }} {{ k === 1 ? 'bit' : 'bits' }}<span v-if="k === 8"> = 1 byte</span></p>
    <div class="vb-trap">
      <span v-for="(t, i) in trap" :key="t" :class="{ 'is-nu': i === k - 1 }">{{ t }}</span>
    </div>
    <p class="les-bijschrift">getallen die je kunt maken, van 0 tot en met <b>{{ nl.format(aantal - 1) }}</b></p>
  </div>
</template>

<style>
.vb { margin-top: 8px; }
.vb-kaarten { height: 108px; display: flex; justify-content: flex-start; }
.slidev-layout p.vb-label { font-size: 40px; font-weight: 900; margin: 18px 0 0; color: var(--c-forest); min-height: 1.2em; }
.vb-trap { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; min-height: 64px; }
.vb-trap span {
  font-family: var(--f-mono);
  font-size: 30px;
  font-weight: 700;
  min-width: 70px;
  text-align: center;
  padding: 6px 10px;
  border-radius: var(--r-sm);
  background: var(--c-sage);
  color: var(--c-ink);
}
.vb-trap span.is-nu { background: var(--c-sunflower); }
@container dia (max-width: 700px) { .vb-trap span { min-width: 0; font-size: 22px; } .slidev-layout p.vb-label { font-size: 32px; } }
</style>
