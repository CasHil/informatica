<script setup lang="ts">
/**
 * Zes jaar verzonnen gegevens (scholen die een leerhulp-app gebruiken, van de 1000 scholen in de regio)
 * en drie lijnen die er allemaal doorheen passen maar anders doorlopen.
 * Klik 1: lineair (elk jaar evenveel erbij), klik 2: exponentieel (elk jaar evenveel keer zoveel, afgekapt bij 1000),
 * klik 3: verzadiging (er is een grens van 400), klik 4: de aannames onder de grafiek.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const c = computed(() => $clicks.value ?? 0)

const data = [6, 12, 25, 48, 90, 160] // 2021 tot en met 2026 (verzonnen)
// Narrow stage (/vis/ on a phone): a narrower drawing, so its text keeps its size.
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const B = computed(() => (breedte.value < 700 ? 430 : 880))
const X0 = 70, Y0 = 330, Y1 = 20
const X1 = computed(() => B.value - 40)
const x = (j: number) => X0 + ((j - 2021) / 15) * (X1.value - X0)
const y = (v: number) => Y0 - (Math.min(v, 1000) / 1000) * (Y0 - Y1)

const stap = data[5] - data[4]
const factor = (data[5] / data[0]) ** (1 / 5)
const lin = (j: number) => data[5] + stap * (j - 2026)
const exp = (j: number) => data[5] * factor ** (j - 2026)
const log = (j: number) => 400 / (1 + Math.exp(-0.79 * (j - 2026.5)))

const jaren = Array.from({ length: 11 }, (_, i) => 2026 + i)
const lijn = (f: (j: number) => number, tot = 2036) =>
  jaren.filter(j => j <= tot).map(j => `${x(j)},${y(f(j))}`).join(' ')
// Exponentieel loopt door de bovenrand: kap af waar het 1000 passeert.
const expTot = jaren.find(j => exp(j) >= 1000) ?? 2036
const expPunten = computed(() => {
  const punten = jaren.filter(j => j < expTot).map(j => `${x(j)},${y(exp(j))}`)
  const vorig = expTot - 1
  const deel = (1000 - exp(vorig)) / (exp(expTot) - exp(vorig))
  punten.push(`${x(vorig + deel)},${y(1000)}`)
  return punten.join(' ')
})
const gegevens = data.map((v, i) => ({ cx: x(2021 + i), cy: y(v) }))
const assen = [2021, 2026, 2031, 2036]
</script>

<template>
  <div class="tl">
    <svg :viewBox="`0 0 ${B} 370`" class="tl-svg" role="img" aria-label="Drie lijnen door dezelfde gegevens">
      <line :x1="X0" :y1="Y0" :x2="X1" :y2="Y0" class="tl-as" />
      <line :x1="X0" :y1="Y0" :x2="X0" :y2="Y1" class="tl-as" />
      <text v-for="j in assen" :key="j" :x="x(j)" :y="Y0 + 26" class="tl-tik" text-anchor="middle">{{ j }}</text>
      <text :x="X0 - 8" :y="Y1 + 6" class="tl-tik" text-anchor="end">1000</text>
      <text :x="X0 - 8" :y="y(400) + 6" class="tl-tik" text-anchor="end">400</text>
      <text :x="X0 - 8" :y="Y0 + 6" class="tl-tik" text-anchor="end">0</text>
      <line :x1="X0" :y1="Y1" :x2="X1" :y2="Y1" class="tl-rand" />
      <line :x1="x(2026)" :y1="Y0" :x2="x(2026)" :y2="Y1" class="tl-nu" />
      <text :x="x(2026) + 6" :y="Y1 + 20" class="tl-tik">nu</text>

      <polyline v-if="c >= 1" :points="lijn(lin)" class="tl-lijn tl-lin" />
      <polyline v-if="c >= 2" :points="expPunten" class="tl-lijn tl-exp" />
      <polyline v-if="c >= 3" :points="lijn(log)" class="tl-lijn tl-log" />
      <circle v-for="(p, i) in gegevens" :key="i" :cx="p.cx" :cy="p.cy" r="6" class="tl-punt" />

      <text v-if="c >= 1" :x="x(2036) - 4" :y="y(lin(2036)) - 8" class="tl-naam" text-anchor="end">lineair</text>
      <text v-if="c >= 2" :x="x(2028.3)" :y="Y1 + 40" class="tl-naam">exponentieel</text>
      <text v-if="c >= 3" :x="x(2036) - 4" :y="y(400) + 26" class="tl-naam" text-anchor="end">verzadiging</text>
    </svg>
    <div class="tl-aanname" :class="{ 'is-open': c >= 4 }">
      <template v-if="c >= 4">
        <span><b>Lineair:</b> elk jaar evenveel erbij</span>
        <span><b>Exponentieel:</b> elk jaar evenveel keer zoveel</span>
        <span><b>Verzadiging:</b> er is een grens</span>
      </template>
    </div>
  </div>
</template>

<style>
.tl-svg { width: 100%; height: auto; }
.tl-as { stroke: var(--c-forest); stroke-width: 2; }
.tl-rand { stroke: var(--c-sage); stroke-width: 1; stroke-dasharray: 4 6; }
.tl-nu { stroke: var(--c-sage); stroke-width: 2; }
.tl-tik { font-size: 16px; fill: var(--c-moss); font-family: var(--f-sans); }
.tl-punt { fill: var(--c-forest); }
.tl-lijn { fill: none; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; animation: tl-in 0.4s ease both; }
.tl-lin { stroke: var(--c-moss); stroke-dasharray: 2 9; }
.tl-exp { stroke: var(--c-sunflower); }
.tl-log { stroke: var(--c-forest); }
.tl-naam { font-size: 18px; font-weight: 700; fill: var(--c-forest); font-family: var(--f-sans); }
.tl-aanname { min-height: 34px; display: flex; gap: 26px; font-size: 18px; margin-top: 2px; }
.tl-aanname.is-open { animation: tl-in 0.4s ease both; }
@keyframes tl-in { from { opacity: 0; } to { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .tl-lijn, .tl-aanname.is-open { animation: none; } }
</style>
