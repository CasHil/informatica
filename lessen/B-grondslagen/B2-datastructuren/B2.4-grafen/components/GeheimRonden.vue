<script setup lang="ts">
/**
 * Een geheim gaat ronde na ronde door de vriendengroep: in elke ronde vertelt iedereen die
 * het weet het aan al zijn vrienden. Eén klik per ronde (4 voor de standaardgroep vanaf Sam).
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import Graaf from './Graaf.vue'
import { ronden, kanten } from './graafdata'

const props = withDefaults(defineProps<{ start?: string; at?: number }>(), { start: 'Sam', at: 1 })
const { $clicks } = useSlideContext()
const r = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))
const alle = computed(() => ronden(props.start))
const maxRonde = computed(() => Math.max(...Object.values(alle.value)))

const toestand = computed(() => {
  const t: Record<string, string> = {}
  for (const [naam, ronde] of Object.entries(alle.value)) {
    if (ronde < r.value) t[naam] = 'klaar'
    else if (ronde === r.value) t[naam] = 'wacht'
  }
  return t
})
const ronde = computed(() => {
  const t: Record<string, number> = {}
  for (const [naam, nr] of Object.entries(alle.value)) if (nr <= r.value) t[naam] = nr
  return t
})
const nieuwKanten = computed<[string, string][]>(() =>
  kanten.filter(([a, b]) => {
    const x = alle.value[a]
    const y = alle.value[b]
    return (x === r.value - 1 && y === r.value) || (y === r.value - 1 && x === r.value)
  }),
)
const wie = computed(() =>
  Object.entries(alle.value).filter(([, nr]) => nr === r.value).map(([n]) => n))
const weten = computed(() => Object.values(alle.value).filter(nr => nr <= r.value).length)
const tekst = computed(() => {
  if (r.value === 0) return `Alleen ${props.start} weet het geheim.`
  return `Ronde ${r.value}: ${wie.value.join(' en ')} ${wie.value.length > 1 ? 'horen' : 'hoort'} het.`
})
</script>

<template>
  <div class="gr">
    <Graaf :toestand="toestand" :ronde="ronde" :kanten-markeer="nieuwKanten" :breedte="440" />
    <div class="gr-rechts">
      <p class="gr-tekst">{{ tekst }}</p>
      <p class="les-bijschrift">Ze weten het: <strong>{{ weten }}</strong> van de {{ Object.keys(alle).length }}</p>
    </div>
  </div>
</template>

<style>
.gr { display: flex; gap: 32px; align-items: center; margin-top: 4px; }
.gr-rechts { flex: 1; }
.slidev-layout p.gr-tekst { font-size: 28px; font-weight: 700; min-height: 3.2em; }
</style>
