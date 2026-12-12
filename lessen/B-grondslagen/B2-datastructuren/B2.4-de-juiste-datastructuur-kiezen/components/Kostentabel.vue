<script setup lang="ts">
/**
 * De kostentabel: per bewerking het aantal stappen bij 10 000 elementen, per structuur (rij, keten, boom).
 * Eén klik per rij. Voor elke klik zegt de klas wat er in de rij komt te staan.
 * Zet `clicks: 4` op de slide. Het beeld hangt alleen af van het kliknummer.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { bewerkingen, structuren, fmt } from './kosten'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const open = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))
</script>

<template>
  <table class="kt">
    <thead>
      <tr>
        <th>Bewerking</th>
        <th v-for="s in structuren" :key="s">{{ s }}</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(b, i) in bewerkingen" :key="b.id" :class="{ 'is-open': open > i, 'is-nu': open === i + 1 }">
        <td>{{ b.naam }}</td>
        <td v-for="(k, j) in b.kosten" :key="j" :class="{ 'is-kan-niet': k === null, 'is-een': k === 1 }">
          <span class="kt-waarde">{{ k === null ? 'kan niet' : fmt(k) }}</span>
          <span class="kt-vraag">?</span>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<style>
.slidev-layout table.kt { width: 100%; font-size: 22px; }
.kt td:first-child { width: 36%; }
.kt td:not(:first-child) { text-align: left; font-variant-numeric: tabular-nums; font-weight: 700; }
.kt .kt-waarde { display: none; }
.kt .kt-vraag { color: var(--c-moss); }
.kt tr.is-open .kt-waarde { display: inline; }
.kt tr.is-open .kt-vraag { display: none; }
.kt tr.is-nu td:not(:first-child) { color: var(--c-forest); }
.kt td.is-een { color: var(--c-forest); }
.kt tr.is-open td.is-kan-niet { color: var(--c-moss); font-weight: 400; }
.kt tr.is-nu td:first-child { font-weight: 700; }
</style>
