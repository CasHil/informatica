<script setup lang="ts">
/**
 * De schakeling "meerderheid van drie": de uitgang is 1 als minstens twee van de drie ingangen 1 zijn.
 * Elke klik zet de ingangen op de volgende combinatie van de waarheidstabel (000 tot en met 111) en
 * kleurt elke draad met zijn waarde (geel is 1, lichtpaars is 0). Klik 0 toont de schakeling met alles 0
 * en een lege tabel. Het beeld hangt alleen af van het kliknummer. Zet `clicks: 8` op de slide.
 * Poorten: drie AND, twee OR (vijf poorten, drie lagen).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(8, Math.max(0, $clicks.value ?? 0)))
const rij = computed(() => Math.max(0, klik.value - 1))
const a = computed(() => (rij.value >> 2) & 1)
const b = computed(() => (rij.value >> 1) & 1)
const c = computed(() => rij.value & 1)
const en = (x: number, y: number) => (x === 1 && y === 1 ? 1 : 0)
const of = (x: number, y: number) => (x === 1 || y === 1 ? 1 : 0)
const e1 = computed(() => en(a.value, b.value))
const e2 = computed(() => en(b.value, c.value))
const e3 = computed(() => en(a.value, c.value))
const o1 = computed(() => of(e1.value, e2.value))
const uit = computed(() => of(o1.value, e3.value))
const kleur = (v: number) => (v === 1 ? 'var(--c-sunflower)' : 'var(--c-sage)')
const tabel = Array.from({ length: 8 }, (_, i) => {
  const [x, y, z] = [(i >> 2) & 1, (i >> 1) & 1, i & 1]
  return { x, y, z, u: x + y + z >= 2 ? 1 : 0 }
})
</script>

<template>
  <div class="mh">
    <svg viewBox="0 0 600 260" width="600" height="260" class="mh-svg">
      <!-- draden van de ingangen -->
      <g fill="none" stroke-width="5" stroke-linecap="round">
        <polyline points="60,50 170,40" :stroke="kleur(a)" />
        <polyline points="60,130 170,60" :stroke="kleur(b)" />
        <polyline points="60,130 170,120" :stroke="kleur(b)" />
        <polyline points="60,210 170,140" :stroke="kleur(c)" />
        <polyline points="60,50 170,200" :stroke="kleur(a)" />
        <polyline points="60,210 170,220" :stroke="kleur(c)" />
        <!-- tussen de poorten -->
        <polyline points="240,50 300,80" :stroke="kleur(e1)" />
        <polyline points="240,130 300,100" :stroke="kleur(e2)" />
        <polyline points="240,210 430,160" :stroke="kleur(e3)" />
        <polyline points="370,90 430,140" :stroke="kleur(o1)" />
        <polyline points="500,150 560,150" :stroke="kleur(uit)" />
      </g>
      <!-- poorten -->
      <g style="font-family: var(--f-sans); font-weight: 700" text-anchor="middle">
        <rect x="170" y="30" width="70" height="40" rx="6" fill="var(--c-forest)" /><text x="205" y="56" style="font-size: 20px" fill="var(--c-cream)">AND</text>
        <rect x="170" y="110" width="70" height="40" rx="6" fill="var(--c-forest)" /><text x="205" y="136" style="font-size: 20px" fill="var(--c-cream)">AND</text>
        <rect x="170" y="190" width="70" height="40" rx="6" fill="var(--c-forest)" /><text x="205" y="216" style="font-size: 20px" fill="var(--c-cream)">AND</text>
        <rect x="300" y="70" width="70" height="40" rx="6" fill="var(--c-moss)" /><text x="335" y="96" style="font-size: 20px" fill="var(--c-cream)">OR</text>
        <rect x="430" y="130" width="70" height="40" rx="6" fill="var(--c-moss)" /><text x="465" y="156" style="font-size: 20px" fill="var(--c-cream)">OR</text>
        <!-- ingangen en uitgang -->
        <circle cx="45" cy="50" r="18" :fill="kleur(a)" /><text x="45" y="57" style="font-size: 20px" fill="var(--c-ink)">{{ a }}</text>
        <circle cx="45" cy="130" r="18" :fill="kleur(b)" /><text x="45" y="137" style="font-size: 20px" fill="var(--c-ink)">{{ b }}</text>
        <circle cx="45" cy="210" r="18" :fill="kleur(c)" /><text x="45" y="217" style="font-size: 20px" fill="var(--c-ink)">{{ c }}</text>
        <circle cx="575" cy="150" r="20" :fill="kleur(uit)" /><text x="575" y="158" style="font-size: 22px" fill="var(--c-ink)">{{ uit }}</text>
        <text x="45" y="20" style="font-size: 18px" fill="var(--c-moss)">A</text>
        <text x="45" y="100" style="font-size: 18px" fill="var(--c-moss)">B</text>
        <text x="45" y="250" style="font-size: 18px" fill="var(--c-moss)">C</text>
        <text x="575" y="120" style="font-size: 18px" fill="var(--c-moss)">uit</text>
      </g>
    </svg>
    <table class="mh-tabel">
      <thead><tr><th>A</th><th>B</th><th>C</th><th>uit</th></tr></thead>
      <tbody>
        <tr v-for="(r, i) in tabel" :key="i" :class="{ 'is-nu': klik === i + 1, 'is-weg': klik <= i }">
          <td>{{ r.x }}</td><td>{{ r.y }}</td><td>{{ r.z }}</td><td>{{ r.u }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style>
.mh { display: flex; gap: 20px; align-items: flex-start; margin-top: 4px; }
.mh-svg { flex: none; }
.slidev-layout table.mh-tabel { margin-top: 0; font-size: 20px; }
.mh-tabel th, .mh-tabel td { padding: 3px 18px 3px 0 !important; }
.mh-tabel tr { transition: opacity 0.3s ease, background-color 0.3s ease; }
.mh-tabel tr.is-nu { background: var(--c-sunflower); }
.mh-tabel tr.is-weg { color: var(--c-muted); text-decoration: line-through; }
@container dia (max-width: 700px) {
  .mh { flex-direction: column; gap: 8px; }
  .mh-svg { width: 100%; height: auto; }
  .mh-svg text { font-size: 22px !important; }
}
</style>
