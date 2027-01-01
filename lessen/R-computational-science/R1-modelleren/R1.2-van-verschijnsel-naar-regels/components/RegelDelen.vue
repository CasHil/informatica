<script setup lang="ts">
/**
 * De modelregel van de thee in één regel code, met de delen gekleurd en benoemd.
 * `fase="toestand"`: één klik, het getal dat verandert krijgt zijn naam.
 * `fase="modelregel"`: twee klikken. Eerst de vaste getallen (instellingen, bekend uit R1.1),
 * dan de hele regel (de modelregel). Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks` op de slide: 1 voor toestand, 2 voor modelregel.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  fase?: 'toestand' | 'modelregel'
  at?: number
}>(), { fase: 'toestand', at: 1 })

const { $clicks } = useSlideContext()
const k = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))
const toestand = computed(() => k.value >= 1)
const instelling = computed(() => props.fase === 'modelregel' && k.value >= 1)
const regel = computed(() => props.fase === 'modelregel' && k.value >= 2)

const label = computed(() => {
  if (props.fase === 'toestand') return toestand.value ? 'toestand: het getal dat verandert' : ''
  if (regel.value) return 'modelregel: hoe de toestand in één stap verandert'
  if (instelling.value) return 'instellingen: vaste getallen'
  return ''
})
</script>

<template>
  <div class="rd">
    <p class="rd-regel" :class="{ 'is-regel': regel }">
      <span :class="{ 'is-toestand': toestand }">temp</span> =
      <span :class="{ 'is-toestand': toestand }">temp</span> -
      <span :class="{ 'is-instelling': instelling }">factor</span> * (<span :class="{ 'is-toestand': toestand }">temp</span> -
      <span :class="{ 'is-instelling': instelling }">kamer</span>)
    </p>
    <p class="rd-label" :class="{ 'is-leeg': !label }">{{ label || 'x' }}</p>
  </div>
</template>

<style>
.rd { margin-top: 40px; }
.slidev-layout p.rd-regel {
  font-family: var(--f-mono);
  font-size: 30px;
  white-space: nowrap;
  line-height: 1.4;
  padding: 28px 24px;
  background: var(--c-track);
  border-radius: var(--r-sm);
  border: 4px solid transparent;
  transition: border-color 0.4s ease;
  max-width: none;
}
.slidev-layout p.rd-regel.is-regel { border-color: var(--c-forest); }
.rd-regel span { padding: 2px 6px; border-radius: 4px; transition: background-color 0.4s ease; }
.rd-regel .is-toestand { background: var(--c-sunflower); }
.rd-regel .is-instelling { background: var(--c-sage); }
.slidev-layout p.rd-label { font-size: 30px; font-weight: 700; color: var(--c-forest); margin-top: 24px; max-width: none; }
.rd-label.is-leeg { visibility: hidden; }
@media (prefers-reduced-motion: reduce) { .rd-regel, .rd-regel span { transition: none; } }
</style>
