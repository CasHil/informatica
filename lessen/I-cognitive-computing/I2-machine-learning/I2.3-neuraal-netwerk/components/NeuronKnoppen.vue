<script setup lang="ts">
/**
 * Puzzel: één neuron met drie knoppen (w1, w2 en b). De uitvoer is 1 als
 * w1·x1 + w2·x2 + b groter is dan 0, anders 0. Stel de knoppen zo in dat de
 * uitvoer bij alle vier de invoeren klopt voor het gekozen doel (EN, OF of XOR).
 * Optioneel laat het vierkant zien waarom: een neuron trekt één rechte lijn.
 * Interactief: het beeld hangt niet aan het kliknummer; de docent bedient het.
 *
 *   <NeuronKnoppen doel="EN" />
 *   <NeuronKnoppen doel="XOR" vierkant />
 */
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{
  doel?: 'EN' | 'OF' | 'XOR'
  /** Toon het vierkant met de scheidingslijn al bij het begin. */
  vierkant?: boolean
  /** Beginstand van w1, w2 en b. */
  start?: number[]
}>(), { doel: 'EN', vierkant: false, start: () => [0, 0, 0] })

const doelNu = ref<'EN' | 'OF' | 'XOR'>(props.doel)
const w1 = ref(props.start[0])
const w2 = ref(props.start[1])
const b = ref(props.start[2])
const toonVierkant = ref(props.vierkant)

const tabellen: Record<string, number[]> = {
  EN: [0, 0, 0, 1],
  OF: [0, 1, 1, 1],
  XOR: [0, 1, 1, 0],
}
const invoeren = [[0, 0], [0, 1], [1, 0], [1, 1]]

const rijen = computed(() => invoeren.map(([x1, x2], i) => {
  const som = w1.value * x1 + w2.value * x2 + b.value
  const uit = som > 0 ? 1 : 0
  const moet = tabellen[doelNu.value][i]
  return { x1, x2, som, uit, moet, klopt: uit === moet }
}))
const knoppen = computed(() => [
  { n: 'w1' as const, v: w1.value },
  { n: 'w2' as const, v: w2.value },
  { n: 'b' as const, v: b.value },
])
const aantalGoed = computed(() => rijen.value.filter(r => r.klopt).length)

function draai(kn: 'w1' | 'w2' | 'b', stap: number) {
  const r = kn === 'w1' ? w1 : kn === 'w2' ? w2 : b
  r.value = Math.min(3, Math.max(-3, r.value + stap))
}
function kies(d: 'EN' | 'OF' | 'XOR') { doelNu.value = d }
function nul() { w1.value = 0; w2.value = 0; b.value = 0 }
const teken = (n: number) => (n < 0 ? `−${Math.abs(n)}` : String(n))

// Het vierkant: x1 horizontaal, x2 vertikaal, van -0,5 tot 1,5.
const S = 280
const sx = (v: number) => 20 + ((v + 0.5) / 2) * (S - 40)
const sy = (v: number) => S - 20 - ((v + 0.5) / 2) * (S - 40)
/** Punten van de lijn w1·x1 + w2·x2 + b = 0 binnen het vierkant. */
const lijn = computed(() => {
  const pts: [number, number][] = []
  const lo = -0.5
  const hi = 1.5
  const A = w1.value
  const B = w2.value
  const C = b.value
  if (A === 0 && B === 0) return null
  // Snijpunten met de vier randen.
  const kandidaten: [number, number][] = []
  if (B !== 0) {
    for (const x of [lo, hi]) { const y = -(A * x + C) / B; if (y >= lo - 1e-9 && y <= hi + 1e-9) kandidaten.push([x, y]) }
  }
  if (A !== 0) {
    for (const y of [lo, hi]) { const x = -(B * y + C) / A; if (x >= lo - 1e-9 && x <= hi + 1e-9) kandidaten.push([x, y]) }
  }
  for (const k of kandidaten) if (!pts.some(p => Math.abs(p[0] - k[0]) < 1e-6 && Math.abs(p[1] - k[1]) < 1e-6)) pts.push(k)
  return pts.length >= 2 ? pts : null
})
const gebied = computed(() => {
  // Het deel van het vierkant waar de uitvoer 1 is, als veelhoek (afknippen van het vierkant).
  const hoeken: [number, number][] = [[-0.5, -0.5], [1.5, -0.5], [1.5, 1.5], [-0.5, 1.5]]
  const f = (p: [number, number]) => w1.value * p[0] + w2.value * p[1] + b.value
  const uit: [number, number][] = []
  for (let i = 0; i < 4; i++) {
    const p = hoeken[i]
    const q = hoeken[(i + 1) % 4]
    const fp = f(p)
    const fq = f(q)
    if (fp > 0) uit.push(p)
    if ((fp > 0) !== (fq > 0)) {
      const t = fp / (fp - fq)
      uit.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])])
    }
  }
  return uit.length >= 3 ? uit.map(p => `${sx(p[0])},${sy(p[1])}`).join(' ') : ''
})
</script>

<template>
  <div class="nk">
    <div class="nk-links">
      <div class="nk-doel">
        Doel:
        <button class="les-knop" :class="{ 'is-stil': doelNu !== 'EN' }" @click.stop="kies('EN')">EN</button>
        <button class="les-knop" :class="{ 'is-stil': doelNu !== 'OF' }" @click.stop="kies('OF')">OF</button>
        <button class="les-knop" :class="{ 'is-stil': doelNu !== 'XOR' }" @click.stop="kies('XOR')">XOR</button>
      </div>
      <div class="nk-knoppen">
        <div v-for="k in knoppen" :key="k.n" class="nk-knop">
          <span class="nk-naam">{{ k.n }}</span>
          <button class="les-knop is-stil" @click.stop="draai(k.n, -1)">−</button>
          <span class="nk-waarde">{{ teken(k.v) }}</span>
          <button class="les-knop is-stil" @click.stop="draai(k.n, 1)">+</button>
        </div>
        <button class="les-knop is-stil nk-nul" @click.stop="nul">Alles op 0</button>
      </div>
      <table class="nk-tabel">
        <thead><tr><th>x1</th><th>x2</th><th>som</th><th>uitvoer</th><th>moet</th><th /></tr></thead>
        <tbody>
          <tr v-for="(r, i) in rijen" :key="i" :class="{ 'is-fout': !r.klopt }">
            <td>{{ r.x1 }}</td><td>{{ r.x2 }}</td><td>{{ teken(r.som) }}</td>
            <td><b>{{ r.uit }}</b></td><td>{{ r.moet }}</td>
            <td class="nk-vink">{{ r.klopt ? '✓' : '✗' }}</td>
          </tr>
        </tbody>
      </table>
      <div class="nk-uit" :class="{ 'is-klaar': aantalGoed === 4 }">
        {{ aantalGoed === 4 ? 'Gelukt: 4 van 4' : `${aantalGoed} van 4 goed` }}
      </div>
      <label class="nk-vink2"><input v-model="toonVierkant" type="checkbox" @click.stop> Toon het vierkant</label>
    </div>
    <svg v-if="toonVierkant" :viewBox="`0 0 ${S} ${S}`" class="nk-vierkant" role="img" aria-label="De vier invoeren als hoeken van een vierkant, met de lijn van het neuron">
      <rect :x="sx(-0.5)" :y="sy(1.5)" :width="sx(1.5) - sx(-0.5)" :height="sy(-0.5) - sy(1.5)" class="nk-vlak" />
      <polygon v-if="gebied" :points="gebied" class="nk-aan" />
      <line v-if="lijn" :x1="sx(lijn[0][0])" :y1="sy(lijn[0][1])" :x2="sx(lijn[1][0])" :y2="sy(lijn[1][1])" class="nk-lijn" />
      <g v-for="(r, i) in rijen" :key="'h' + i">
        <circle :cx="sx(r.x1)" :cy="sy(r.x2)" r="13" :class="r.moet ? 'nk-hoek is-een' : 'nk-hoek'" />
        <text :x="sx(r.x1)" :y="sy(r.x2) + 5" text-anchor="middle" class="nk-hoektekst">{{ r.moet }}</text>
      </g>
      <text :x="S - 10" :y="sy(-0.5) - 6" text-anchor="end" class="nk-as">x1</text>
      <text :x="sx(-0.5) + 6" :y="26" class="nk-as">x2</text>
    </svg>
  </div>
</template>

<style>
.nk { display: flex; gap: 28px; align-items: flex-start; margin-top: 4px; }
.nk-links { display: flex; flex-direction: column; gap: 10px; font-size: 20px; }
.nk-doel { display: flex; gap: 8px; align-items: center; }
.nk-doel .les-knop { font-size: 16px; padding: 4px 12px; }
.nk-knoppen { display: flex; gap: 14px; align-items: center; flex-wrap: wrap; }
.nk-knop { display: flex; gap: 6px; align-items: center; }
.nk-knop .les-knop { font-size: 16px; padding: 2px 10px; }
.nk-naam { font-weight: 700; color: var(--c-forest); width: 26px; }
.nk-waarde { font-size: 26px; font-weight: 900; min-width: 28px; text-align: center; color: var(--c-forest); }
.nk-nul { font-size: 14px !important; }
.slidev-layout table.nk-tabel { font-size: 20px; margin-top: 4px; }
.nk-tabel th, .nk-tabel td { padding: 3px 16px 3px 0; font-variant-numeric: tabular-nums; }
.nk-tabel tr.is-fout td { color: var(--c-moss); }
.nk-vink { font-weight: 900; color: var(--c-forest); }
.nk-tabel tr.is-fout .nk-vink { color: var(--c-ink); }
.nk-uit { font-size: 24px; color: var(--c-forest); }
.nk-uit.is-klaar { background: var(--c-sunflower); display: inline-block; padding: 2px 12px; border-radius: var(--r-sm); color: var(--c-ink); font-weight: 700; align-self: flex-start; }
.nk-vink2 { font-size: 16px; cursor: pointer; }
.nk-vierkant { width: 300px; height: auto; flex: none; }
.nk-vlak { fill: var(--c-cream); stroke: var(--c-sage); stroke-width: 2; }
.nk-aan { fill: var(--c-sage); opacity: 0.6; }
.nk-lijn { stroke: var(--c-forest); stroke-width: 4; stroke-linecap: round; }
.nk-hoek { fill: var(--c-cream); stroke: var(--c-ink); stroke-width: 2.5; }
.nk-hoek.is-een { fill: var(--c-sunflower); }
.nk-hoektekst { font-size: 15px; font-weight: 900; fill: var(--c-ink); font-family: var(--f-sans); }
.nk-as { font-size: 15px; fill: var(--c-forest); font-family: var(--f-sans); }
@container dia (max-width: 700px) {
  .nk { flex-direction: column; gap: 12px; align-items: stretch; }
  .nk-doel .les-knop, .nk-knop .les-knop { font-size: 18px; min-height: 38px; min-width: 44px; }
  .nk-nul { font-size: 16px !important; min-height: 38px; }
  .nk-tabel th, .nk-tabel td { padding-right: 10px; }
  .nk-vink2 { display: flex; align-items: center; gap: 10px; font-size: 18px; }
  .nk-vink2 input { width: 34px; height: 34px; margin: 0; }
  .nk-vierkant { width: min(100%, 340px); }
}
</style>
