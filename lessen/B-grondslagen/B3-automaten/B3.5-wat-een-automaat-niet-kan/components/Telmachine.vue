<script setup lang="ts">
/**
 * De tel-automaat voor a^n b^n met een grens: hij kan tot en met k a's tellen en
 * daarna evenveel b's terugtellen. Toestand qi: je hebt i a's gezien. Toestand ri:
 * je moet nog i b's zien. Het woord a^n b^n loopt er klik voor klik doorheen
 * (zie <AutomaatSpoor>). Is n groter dan k, dan zit hij vast bij de (k+1)e a.
 *
 *   <Telmachine :k="3" :n="4" />
 *
 * Aantal klikken: 2n + 1 als n <= k, anders k + 1.
 */
import { computed } from 'vue'
import AutomaatSpoor from '../../../../../addon/components/AutomaatSpoor.vue'

const props = withDefaults(defineProps<{ k: number; n: number; at?: number }>(), { at: 1 })

const automaat = computed(() => {
  const k = props.k
  const dx = Math.min(150, 700 / Math.max(k, 1))
  const x = (i: number) => 100 + i * dx
  const toestanden: { naam: string; x: number; y: number; eind?: boolean }[] = []
  for (let i = 0; i <= k; i++) toestanden.push({ naam: `q${i}`, x: x(i), y: 55, eind: i === 0 })
  for (let j = 0; j < k; j++) toestanden.push({ naam: `r${j}`, x: x(j + 1), y: 190, eind: j === 0 })
  const overgangen: { van: string; naar: string; symbolen: string }[] = []
  for (let i = 0; i < k; i++) overgangen.push({ van: `q${i}`, naar: `q${i + 1}`, symbolen: 'a' })
  for (let i = 1; i <= k; i++) overgangen.push({ van: `q${i}`, naar: `r${i - 1}`, symbolen: 'b' })
  for (let j = 1; j < k; j++) overgangen.push({ van: `r${j}`, naar: `r${j - 1}`, symbolen: 'b' })
  return { begin: 'q0', toestanden, overgangen, breed: 848, hoog: 245 }
})
const woord = computed(() => 'a'.repeat(props.n) + 'b'.repeat(props.n))
</script>

<template>
  <AutomaatSpoor :automaat="automaat" :woord="woord" :at="at" />
</template>
