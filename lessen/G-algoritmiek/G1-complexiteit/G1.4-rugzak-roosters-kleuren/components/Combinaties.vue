<script setup lang="ts">
/**
 * Hoeveel kandidaten zijn er? Een tabel die per klik een rij langer wordt:
 * n, het aantal kandidaten (basis^n) en hoe lang alles proberen duurt.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks:` gelijk aan het aantal rijen.
 *
 *   <Combinaties :basis="2" woord="spullen" kandidaat="rugzakken" :ns="[1, 2, 3, 8, 20, 40, 60]" />
 *
 * - `perSeconde`: hoeveel kandidaten de computer per seconde nakijkt (standaard 1 miljard).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  basis?: number
  ns: number[]
  woord?: string
  kandidaat?: string
  perSeconde?: number
  at?: number
}>(), { basis: 2, woord: 'spullen', kandidaat: 'kandidaten', perSeconde: 1e9, at: 1 })

const { $clicks } = useSlideContext()
const aantalRijen = computed(() => Math.min(props.ns.length, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const nl = new Intl.NumberFormat('nl-NL')
function groot(x: number): string {
  if (x < 1e7) return nl.format(x)
  const namen: [number, string][] = [[1e21, 'triljard'], [1e18, 'triljoen'], [1e15, 'biljard'], [1e12, 'biljoen'], [1e9, 'miljard'], [1e6, 'miljoen']]
  const schaal = namen.find(([g]) => x >= g)
  if (!schaal) return nl.format(x)
  const v = x / schaal[0]
  return `${v.toFixed(v >= 10 ? 0 : 1).replace('.', ',')} ${schaal[1]}`
}
function tijd(s: number): string {
  if (s < 0.001) return 'bijna niets'
  if (s < 1) return 'minder dan een seconde'
  if (s < 90) return `${Math.round(s)} seconden`
  if (s < 5400) return `${Math.round(s / 60)} minuten`
  if (s < 172800) return `${Math.round(s / 3600)} uur`
  if (s < 86400 * 400) return `${Math.round(s / 86400)} dagen`
  const j = s / (86400 * 365)
  if (j < 1e6) return `${nl.format(Math.round(j))} jaar`
  return `${groot(j)} jaar`
}
const rijen = computed(() => props.ns.slice(0, aantalRijen.value).map(n => {
  const k = Math.pow(props.basis, n)
  return { n, k: groot(k), t: tijd(k / props.perSeconde) }
}))
</script>

<template>
  <table class="comb">
    <thead>
      <tr><th>{{ woord }}</th><th>{{ kandidaat }}</th><th>alles proberen</th></tr>
    </thead>
    <tbody>
      <tr v-for="(r, i) in rijen" :key="r.n" :class="{ 'is-nu': i === rijen.length - 1 }">
        <td>{{ r.n }}</td><td>{{ r.k }}</td><td>{{ r.t }}</td>
      </tr>
    </tbody>
  </table>
</template>

<style>
.slidev-layout table.comb { font-size: 23px; margin-top: 0; }
.comb td, .comb th { padding: 5px 44px 5px 0; font-variant-numeric: tabular-nums; }
.comb tr.is-nu td { font-weight: 900; color: var(--c-forest); }
.comb tr.is-nu td:nth-child(2) { background: var(--c-sunflower); color: var(--c-ink); border-radius: var(--r-sm); padding-left: 8px; }
.comb th:nth-child(3), .comb td:nth-child(3) { padding-left: 14px; }
@container dia (max-width: 700px) {
  .slidev-layout table.comb { font-size: 20px; }
  .comb td, .comb th { padding-right: 14px; }
}
</style>
