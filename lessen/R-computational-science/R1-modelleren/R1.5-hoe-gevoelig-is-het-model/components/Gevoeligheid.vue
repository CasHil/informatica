<script setup lang="ts">
/**
 * Gevoeligheid van een model: de algengroei in een vijver, drie keer met één
 * instelling 10% hoger. Het beeld hangt alleen af van het kliknummer.
 *
 *   klik 0: de basis (grafiek en uitkomst)
 *   klik 1: start 10% hoger
 *   klik 2: groei 10% hoger
 *   klik 3: maximum 10% hoger
 *   klik 4: de drie op volgorde van invloed
 *
 * Zet `clicks: 4` op de slide. `stappen` is het aantal dagen waarna je kijkt.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  stappen?: number
  start?: number
  groei?: number
  maximum?: number
  at?: number
}>(), { stappen: 12, start: 10, groei: 0.5, maximum: 1000, at: 1 })

/** Hetzelfde model als in de les: elke dag groeit het meer als de vijver leger is. */
function simuleer(start: number, groei: number, maximum: number, stappen: number): number[] {
  const rij = [start]
  let n = start
  for (let s = 0; s < stappen; s++) {
    n = n + groei * n * (1 - n / maximum)
    rij.push(n)
  }
  return rij
}

const namen = ['start', 'groei', 'maximum']
const basisRij = computed(() => simuleer(props.start, props.groei, props.maximum, props.stappen))
const altRijen = computed(() => [
  simuleer(props.start * 1.1, props.groei, props.maximum, props.stappen),
  simuleer(props.start, props.groei * 1.1, props.maximum, props.stappen),
  simuleer(props.start, props.groei, props.maximum * 1.1, props.stappen),
])
const basis = computed(() => basisRij.value[props.stappen])
const waarden = computed(() => altRijen.value.map(r => r[props.stappen]))
const procenten = computed(() => waarden.value.map(w => (w - basis.value) / basis.value * 100))
const grootste = computed(() => {
  let g = 0
  procenten.value.forEach((p, i) => { if (Math.abs(p) > Math.abs(procenten.value[g])) g = i })
  return g
})
const schaal = computed(() => Math.max(...procenten.value.map(p => Math.abs(p)), 0.01))
const volgorde = computed(() => {
  const idx = [0, 1, 2].toSorted((a, b) => Math.abs(procenten.value[b]) - Math.abs(procenten.value[a]))
  const rang: number[] = [0, 0, 0]
  idx.forEach((i, r) => { rang[i] = r + 1 })
  return rang
})

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

// Grafiek
const B = 500
const H = 280
const L = 46
const T = 14
const R = 84
const bodem = 36
const yMax = computed(() => {
  const m = Math.max(...basisRij.value, ...altRijen.value.flat())
  return m * 1.08
})
function x(i: number) { return L + (i / props.stappen) * (B - L - R) }
function y(w: number) { return T + (1 - w / yMax.value) * (H - T - bodem) }
function pad(r: number[]) { return r.map((w, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(w).toFixed(1)}`).join(' ') }

const nu = computed(() => (stap.value >= 1 && stap.value <= 3 ? stap.value - 1 : -1))
function fmt(w: number, d = 0) {
  return w.toFixed(d).replace('.', ',')
}
function procent(p: number) {
  return `${p >= 0 ? '+' : '−'}${fmt(Math.abs(p), 1)}%`
}
const zin = computed(() => {
  if (stap.value === 0) return `Basis: na ${props.stappen} dagen zijn er ${fmt(basis.value)} algen.`
  if (stap.value === 4) return `Op volgorde van invloed: ${namen[volgorde.value.indexOf(1)]}, ${namen[volgorde.value.indexOf(2)]}, ${namen[volgorde.value.indexOf(3)]}.`
  const i = stap.value - 1
  return `${namen[i]} 10% hoger: ${fmt(waarden.value[i])} algen, ${procent(procenten.value[i])}.`
})
const stijlen = ['gev-alt-a', 'gev-alt-b', 'gev-alt-c']
</script>

<template>
  <div class="gev">
    <div class="gev-links">
      <svg :viewBox="`0 0 ${B} ${H}`" class="gev-svg" role="img" aria-label="Algen in de tijd">
        <line :x1="L" :y1="T" :x2="L" :y2="H - bodem" class="gev-as" />
        <line :x1="L" :y1="H - bodem" :x2="B - R + 10" :y2="H - bodem" class="gev-as" />
        <text :x="L - 8" :y="H - bodem + 5" class="gev-tik" text-anchor="end">0</text>
        <text :x="L" :y="H - bodem + 24" class="gev-tik" text-anchor="middle">0</text>
        <text :x="x(props.stappen)" :y="H - bodem + 24" class="gev-tik" text-anchor="middle">{{ props.stappen }}</text>
        <text :x="(L + x(props.stappen)) / 2" :y="H - 4" class="gev-tik" text-anchor="middle">dagen</text>
        <path
          v-for="(r, i) in altRijen"
          :key="i"
          :d="pad(r)"
          class="gev-lijn"
          :class="[stijlen[i], { 'is-aan': stap === 4 || nu === i, 'is-winnaar': stap === 4 && grootste === i }]"
        />
        <path :d="pad(basisRij)" class="gev-lijn gev-basis" />
        <text :x="x(props.stappen) + 8" :y="y(basis) + 5" class="gev-label">{{ fmt(basis) }}</text>
        <text
          v-for="(w, i) in waarden"
          :key="'t' + i"
          :x="x(props.stappen) + 8"
          :y="y(w) + (w >= basis ? -4 : 16)"
          class="gev-label gev-label-alt"
          :class="{ 'is-aan': nu === i }"
        >{{ fmt(w) }}</text>
      </svg>
    </div>
    <div class="gev-rechts">
      <div
        v-for="(naam, i) in namen"
        :key="i"
        class="gev-rij"
        :class="{ 'is-aan': stap >= i + 1, 'is-nu': nu === i, 'is-winnaar': stap === 4 && grootste === i }"
      >
        <span class="gev-rang">{{ stap === 4 ? volgorde[i] : '' }}</span>
        <span class="gev-naam">{{ naam }} +10%</span>
        <span class="gev-balk"><span class="gev-vul" :style="{ width: stap >= i + 1 ? `${Math.abs(procenten[i]) / schaal * 100}%` : '0%' }" /></span>
        <span class="gev-pct">{{ stap >= i + 1 ? procent(procenten[i]) : '' }}</span>
      </div>
    </div>
    <p class="gev-zin">{{ zin }}</p>
  </div>
</template>

<style>
.gev {
  display: grid;
  grid-template-columns: 500px 1fr;
  column-gap: 28px;
  align-items: center;
  margin-top: 4px;
}
.gev-svg { width: 500px; height: 280px; display: block; }
.gev-as { stroke: var(--c-moss); stroke-width: 2; }
.gev-tik { font-size: 16px; fill: var(--c-moss); font-variant-numeric: tabular-nums; }
.gev-lijn { fill: none; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
.gev-basis { stroke: var(--c-forest); stroke-width: 5; }
.gev-alt-a, .gev-alt-b, .gev-alt-c { stroke: var(--c-moss); stroke-dasharray: 3 8; opacity: 0; transition: opacity 0.4s ease; }
.gev-alt-b { stroke-dasharray: 10 6; }
.gev-alt-c { stroke-dasharray: 1 7; }
.gev-lijn.is-aan { opacity: 1; stroke: var(--c-moss); }
.gev-lijn.is-aan.gev-alt-a, .gev-lijn.is-aan.gev-alt-b, .gev-lijn.is-aan.gev-alt-c { stroke-dasharray: none; }
.gev-lijn.is-winnaar { stroke: var(--c-sunflower); stroke-width: 6; }
.gev-label { font-size: 18px; font-weight: 700; fill: var(--c-forest); font-variant-numeric: tabular-nums; }
.gev-label-alt { fill: var(--c-moss); opacity: 0; transition: opacity 0.4s ease; }
.gev-label-alt.is-aan { opacity: 1; }
.gev-rechts { display: flex; flex-direction: column; gap: 14px; }
.gev-rij {
  display: grid;
  grid-template-columns: 26px 180px 1fr 74px;
  align-items: center;
  column-gap: 8px;
}
.gev-rij .gev-naam { color: var(--c-muted); }
.gev-rij.is-aan .gev-naam { color: var(--c-forest); }
.gev-rang { font-size: 22px; font-weight: 900; color: var(--c-forest); }
.gev-naam { font-size: 22px; font-weight: 700; color: var(--c-forest); }
.gev-balk { height: 22px; background: var(--c-sage); border-radius: var(--r-sm); overflow: hidden; display: block; }
.gev-vul { display: block; height: 100%; background: var(--c-moss); border-radius: var(--r-sm); transition: width 0.6s cubic-bezier(0.65, 0, 0.35, 1); }
.gev-rij.is-winnaar .gev-vul { background: var(--c-sunflower); }
.gev-pct { font-size: 22px; font-weight: 700; color: var(--c-forest); text-align: right; font-variant-numeric: tabular-nums; }
.slidev-layout p.gev-zin {
  grid-column: 1 / -1;
  margin-top: 6px;
  font-size: var(--t-body);
  min-height: 1.4em;
  max-width: 848px;
}
@container dia (max-width: 700px) {
.gev { grid-template-columns: 1fr; row-gap: 10px; }
.gev-svg { width: 100%; height: auto; }
.gev-tik { font-size: 19px; }
.gev-label { font-size: 21px; }
.gev-rij { grid-template-columns: 26px auto 1fr 64px; }
}
</style>
