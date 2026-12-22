<script setup lang="ts">
/**
 * Ontdekopdracht: een lijn y = a·x + b door acht punten. De docent draait aan de
 * twee knoppen (a en b) en voert in wat de klas roept. Eerst zonder getallen
 * ("welke lijn past beter?"), dan met de afstanden, dan met de totale fout.
 * Interactief: het beeld hangt niet aan het kliknummer.
 */
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{
  uren?: number[]
  cijfers?: number[]
  /** Beginstand van de knoppen. */
  a0?: number
  b0?: number
  /** Alleen kijken: geen knoppen, de afstanden staan aan. */
  vast?: boolean
}>(), {
  a0: 0.3,
  b0: 3,
  vast: false,
  uren: () => [1, 2, 3, 4, 5, 6, 7, 8],
  cijfers: () => [3.5, 4.5, 4.0, 6.0, 6.5, 6.0, 8.0, 8.5],
})

const a = ref(props.a0)
const b = ref(props.b0)
const toonAfstand = ref(props.vast)
const toonFout = ref(false)
const pogingen = ref<{ a: number; b: number; f: number }[]>([])

const fout = computed(() => {
  let totaal = 0
  for (let i = 0; i < props.uren.length; i++) {
    totaal += (a.value * props.uren[i] + b.value - props.cijfers[i]) ** 2
  }
  return totaal
})

// Tekenvlak: x van 0 tot 9, y van 0 tot 10.
const W = 560
const H = 360
const L = 44
const R = 16
const T = 16
const B = 40
const px = (x: number) => L + (x / 9) * (W - L - R)
const py = (y: number) => H - B - (y / 10) * (H - T - B)
const clipId = 'lp-clip-' + Math.random().toString(36).slice(2)
const lijn = computed(() => ({
  x1: px(0), y1: py(b.value),
  x2: px(9), y2: py(a.value * 9 + b.value),
}))

const nl = (n: number, d = 1) => n.toFixed(d).replace('.', ',')
const kort = (n: number) => String(parseFloat(n.toFixed(3))).replace('.', ',')
const rond = (n: number) => Math.round(n * 10) / 10

function draai(kn: 'a' | 'b', stap: number) {
  if (kn === 'a') a.value = Math.min(2, Math.max(-1, rond(a.value + stap)))
  else b.value = Math.min(9, Math.max(-1, rond(b.value + stap)))
}
function bewaar() {
  pogingen.value = [...pogingen.value, { a: a.value, b: b.value, f: fout.value }]
}
function wis() { pogingen.value = [] }
const beste = computed(() =>
  pogingen.value.length ? Math.min(...pogingen.value.map(p => p.f)) : null)
</script>

<template>
  <div class="lp" :class="{ 'is-vast': vast }">
    <svg :viewBox="`0 0 ${W} ${H}`" class="lp-plot" role="img" aria-label="Acht punten en een lijn">
      <line :x1="L" :y1="py(0)" :x2="W - R" :y2="py(0)" class="lp-as" />
      <line :x1="L" :y1="py(0)" :x2="L" :y2="py(10)" class="lp-as" />
      <g v-for="t in [0, 2, 4, 6, 8, 10]" :key="'y' + t">
        <text :x="L - 8" :y="py(t) + 5" class="lp-tik" text-anchor="end">{{ t }}</text>
      </g>
      <g v-for="t in [1, 2, 3, 4, 5, 6, 7, 8]" :key="'x' + t">
        <text :x="px(t)" :y="py(0) + 22" class="lp-tik" text-anchor="middle">{{ t }}</text>
      </g>
      <text :x="W - R" :y="H - 6" class="lp-label" text-anchor="end">uren geoefend</text>
      <text :x="L + 6" :y="T + 8" class="lp-label">cijfer</text>
      <clipPath :id="clipId"><rect :x="L" :y="py(10)" :width="W - L - R" :height="py(0) - py(10)" /></clipPath>
      <g v-if="toonAfstand" :clip-path="`url(#${clipId})`">
        <line
          v-for="(x, i) in uren" :key="'d' + i"
          :x1="px(x)" :x2="px(x)"
          :y1="py(cijfers[i])" :y2="py(a * x + b)"
          class="lp-afstand"
        />
      </g>
      <line v-bind="lijn" class="lp-lijn" :clip-path="`url(#${clipId})`" />
      <circle v-for="(x, i) in uren" :key="'p' + i" :cx="px(x)" :cy="py(cijfers[i])" r="7" class="lp-punt" />
    </svg>

    <div class="lp-zij">
      <div class="lp-formule">y = <b>{{ kort(a) }}</b> · x + <b>{{ kort(b) }}</b></div>
      <template v-if="!vast">
      <div class="lp-rij">
        <span class="lp-naam">a</span>
        <button class="les-knop is-stil" @click.stop="draai('a', -0.1)">−</button>
        <button class="les-knop is-stil" @click.stop="draai('a', 0.1)">+</button>
      </div>
      <div class="lp-rij">
        <span class="lp-naam">b</span>
        <button class="les-knop is-stil" @click.stop="draai('b', -0.1)">−</button>
        <button class="les-knop is-stil" @click.stop="draai('b', 0.1)">+</button>
      </div>
      <div class="lp-rij">
        <button class="les-knop is-stil" @click.stop="draai('a', -0.5)">a −0,5</button>
        <button class="les-knop is-stil" @click.stop="draai('a', 0.5)">a +0,5</button>
      </div>
      <div class="lp-rij">
        <button class="les-knop is-stil" @click.stop="draai('b', -1)">b −1</button>
        <button class="les-knop is-stil" @click.stop="draai('b', 1)">b +1</button>
      </div>
      <label class="lp-vink"><input v-model="toonAfstand" type="checkbox" @click.stop> Toon afstanden</label>
      <label class="lp-vink"><input v-model="toonFout" type="checkbox" @click.stop> Toon totale fout</label>
      <div v-if="toonFout" class="lp-fout">fout: <b>{{ nl(fout, 2) }}</b></div>
      <div v-if="toonFout" class="lp-rij">
        <button class="les-knop" @click.stop="bewaar">Bewaar</button>
        <button class="les-knop is-stil" @click.stop="wis">Wis</button>
      </div>
      <ol v-if="toonFout && pogingen.length" class="lp-lijst">
        <li v-for="(p, i) in pogingen.slice(-4)" :key="i" :class="{ 'is-beste': p.f === beste }">
          a {{ nl(p.a) }}, b {{ nl(p.b) }}: {{ nl(p.f, 2) }}
        </li>
      </ol>
      </template>
    </div>
  </div>
</template>

<style>
.lp { display: flex; gap: 20px; align-items: flex-start; margin-top: 4px; }
.lp-plot { width: 560px; height: auto; flex: none; }
.lp.is-vast .lp-plot { width: 400px; }
.lp.is-vast { flex-direction: row; }
.lp-as { stroke: var(--c-moss); stroke-width: 2; }
.lp-tik, .lp-label { fill: var(--c-moss); font-size: 15px; font-family: var(--f-sans); }
.lp-lijn { stroke: var(--c-forest); stroke-width: 4; stroke-linecap: round; }
.lp-punt { fill: var(--c-sunflower); stroke: var(--c-ink); stroke-width: 2; }
.lp-afstand { stroke: var(--c-moss); stroke-width: 3; stroke-dasharray: 5 4; }
.lp-zij { display: flex; flex-direction: column; gap: 8px; font-size: 20px; }
.lp-formule { font-size: 24px; color: var(--c-forest); white-space: nowrap; }
.lp-rij { display: flex; gap: 8px; align-items: center; }
.lp-rij .les-knop { font-size: 16px; padding: 4px 10px; }
.lp-naam { width: 20px; font-weight: 700; color: var(--c-forest); }
.lp-vink { font-size: 18px; cursor: pointer; }
.lp-fout { font-size: 28px; color: var(--c-forest); }
.slidev-layout ol.lp-lijst { font-size: 16px; margin: 0; padding-left: 1.2em; }
.slidev-layout ol.lp-lijst > li { margin: 0.1em 0; }
.slidev-layout ol.lp-lijst > li.is-beste { font-weight: 700; color: var(--c-forest); }
@container dia (max-width: 700px) {
  .lp { flex-direction: column; gap: 10px; align-items: stretch; }
  .lp-plot, .lp.is-vast .lp-plot { width: 100%; }
  .lp-tik, .lp-label { font-size: 20px; }
  .lp-formule { white-space: normal; }
  .lp-rij .les-knop { font-size: 18px; min-height: 38px; min-width: 44px; }
  .lp-vink { display: flex; align-items: center; gap: 10px; font-size: 20px; }
  .lp-vink input { width: 34px; height: 34px; margin: 0; }
  .slidev-layout ol.lp-lijst { font-size: 18px; }
}
</style>
