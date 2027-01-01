<script setup lang="ts">
/**
 * De tabel van een router met voorvoegsels van verschillende lengte. Per bestemming drie klikken:
 * 1 het adres verschijnt, 2 de regels die passen lichten op, 3 de langste passende regel wint.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks:` op 3 keer het aantal bestemmingen.
 * Alleen prefixlengtes van 0, 8, 16 en 24 (hele getallen).
 *
 *   <Routekiezer :doelen="['10.4.8.77', '198.51.100.7']" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Regel { net: string; lengte: number; naar: string }

const props = withDefaults(defineProps<{
  regels?: Regel[]
  doelen?: string[]
  at?: number
}>(), {
  regels: () => [
    { net: '0.0.0.0', lengte: 0, naar: 'R5' },
    { net: '10.0.0.0', lengte: 8, naar: 'R2' },
    { net: '10.4.0.0', lengte: 16, naar: 'R3' },
    { net: '10.4.8.0', lengte: 24, naar: 'R4' },
  ],
  doelen: () => ['10.4.8.77', '10.4.200.9', '198.51.100.7'],
  at: 1,
})

const g = (a: string) => a.split('.').map(Number)
const past = (r: Regel, doel: string) => {
  const hele = Math.floor(r.lengte / 8)
  const n = g(r.net)
  const d = g(doel)
  return n.slice(0, hele).every((x, i) => x === d[i])
}

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.doelen.length * 3))
/** Welke bestemming en welke fase (0 niets, 1 adres, 2 passende regels, 3 winnaar). */
const index = computed(() => (stap.value === 0 ? -1 : Math.floor((stap.value - 1) / 3)))
const fase = computed(() => (stap.value === 0 ? 0 : ((stap.value - 1) % 3) + 1))
const doel = computed(() => (index.value >= 0 ? props.doelen[index.value] : null))
const passend = computed(() => {
  const adres = doel.value
  return adres === null ? [] : props.regels.filter(r => past(r, adres))
})
const winnaar = computed(() => {
  const langste = Math.max(...passend.value.map(r => r.lengte))
  return props.regels.findIndex(r => r.lengte === langste && passend.value.includes(r))
})
const zin = computed(() => {
  if (doel.value === null) return 'Dit is de tabel van een router. Elke regel heeft een begin met een lengte.'
  if (fase.value === 1) return `Een pakketje voor ${doel.value}. Welke regels passen?`
  if (fase.value === 2) return `Passende regels: ${passend.value.map(r => '/' + r.lengte).join(', ')}. Welke is het langst?`
  const w = props.regels[winnaar.value]
  return `De langste is /${w.lengte}: het pakketje gaat naar ${w.naar}.`
})
</script>

<template>
  <div class="rk">
    <div class="rk-doel">
      <span class="rk-label">pakketje voor</span>
      <span class="rk-adres" :class="{ 'is-aan': doel !== null }">{{ doel ?? '...' }}</span>
    </div>
    <table class="rk-tabel">
      <thead><tr><th>begin</th><th>lengte</th><th>geef door aan</th></tr></thead>
      <tbody>
        <tr
          v-for="(r, i) in regels" :key="i"
          :class="{
            'is-past': doel !== null && fase >= 2 && past(r, doel),
            'is-niet': doel !== null && fase >= 2 && !past(r, doel),
            'is-winnaar': doel !== null && fase === 3 && i === winnaar,
          }"
        >
          <td>{{ r.net }}</td><td>/{{ r.lengte }}</td><td>{{ r.naar }}</td>
        </tr>
      </tbody>
    </table>
    <p class="rk-zin">{{ zin }}</p>
  </div>
</template>

<style>
.rk { margin-top: 6px; }
.rk-doel { display: flex; align-items: baseline; gap: 16px; }
.rk-label { font-size: 20px; color: var(--c-moss); font-weight: 700; }
.rk-adres { font-size: 36px; font-weight: 700; color: var(--c-moss); font-variant-numeric: tabular-nums; }
.rk-adres.is-aan { color: var(--c-forest); }
.slidev-layout table.rk-tabel { font-size: 26px; margin-top: 10px; font-variant-numeric: tabular-nums; }
.slidev-layout table.rk-tabel td, .slidev-layout table.rk-tabel th { padding: 6px 36px 6px 8px; }
.slidev-layout table.rk-tabel tr { transition: background-color 0.3s ease, opacity 0.3s ease; }
.slidev-layout table.rk-tabel tr.is-past { background: var(--c-sage); }
.slidev-layout table.rk-tabel tr.is-niet { color: var(--c-muted); text-decoration: line-through; }
.slidev-layout table.rk-tabel tr.is-winnaar { background: var(--c-sunflower); font-weight: 700; opacity: 1; }
.slidev-layout p.rk-zin { font-size: 24px; min-height: 2.6em; margin-top: 10px; max-width: 848px; }
</style>
