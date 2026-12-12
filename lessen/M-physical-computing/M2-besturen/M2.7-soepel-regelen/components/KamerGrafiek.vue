<script setup lang="ts">
/**
 * De temperatuur van de nagebootste kamer als lijn, met het doel (20 graden) als streeplijn
 * en het gevraagde vermogen als balkjes eronder. Elke klik laat een stuk meer van de run zien.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks:` op de slide gelijk aan
 * het aantal getallen in `tot` min één.
 *
 *   <KamerGrafiek regeling="p" :kp="40" :tot="[0, 15, 30, 60]" />
 *
 * - `regeling`: 'aanuit' of 'p' (proportioneel, met `kp`).
 * - `tot`: tot welke minuut de lijn getekend is bij klik 0, 1, 2, ...
 * - `cijfersVanaf`: vanaf deze klik staan de getallen (hoogste, laagste, eind) rechts.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'
import { aanUit, proportioneel, simuleer, cijfers, komma, DOEL, type Punt } from './kamer'

const props = withDefaults(defineProps<{
  regeling?: 'aanuit' | 'p'
  kp?: number
  tot?: number[]
  cijfersVanaf?: number
}>(), { regeling: 'p', kp: 40, tot: () => [0, 15, 30, 60], cijfersVanaf: 3 })

const { $clicks } = useSlideContext()
const klik = computed(() => Math.min($clicks.value ?? 0, props.tot.length - 1))
const minuten = computed(() => props.tot[klik.value])

const reeks = computed<Punt[]>(() =>
  simuleer(props.regeling === 'aanuit' ? aanUit : proportioneel(props.kp)))
const zichtbaar = computed(() => reeks.value.filter((p) => p.minuut <= minuten.value))
const stats = computed(() => cijfers(reeks.value))

// Tekenvlak
const stageBreedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960)) // 960 in the deck
const B = 640, H = 266, T0 = 28
const L = stageBreedte.value < 700 ? 74 : 50
const X = (m: number) => L + (m / 60) * (B - L - 10)
const Y = (t: number) => T0 + ((24 - t) / 10) * (H - T0 - 8)   // 14 graden onder, 24 boven
const lijn = computed(() => zichtbaar.value.map((p, i) => `${i ? 'L' : 'M'}${X(p.minuut).toFixed(1)},${Y(p.temperatuur).toFixed(1)}`).join(' '))
const nu = computed(() => zichtbaar.value[zichtbaar.value.length - 1])
const BALK0 = H + 18, BALKH = 58
</script>

<template>
  <div class="kg">
    <svg :viewBox="`0 0 ${B} ${BALK0 + BALKH + 52}`" class="kg-svg" role="img"
      aria-label="Temperatuur van de kamer in de tijd">
      <!-- as -->
      <g class="kg-as">
        <template v-for="t in [14, 16, 18, 20, 22, 24]" :key="t">
          <line :x1="L" :x2="B - 10" :y1="Y(t)" :y2="Y(t)" class="kg-raster" />
          <text :x="L - 8" :y="Y(t) + 6" text-anchor="end">{{ t }}</text>
        </template>
        <template v-for="m in [0, 15, 30, 45, 60]" :key="m">
          <text :x="X(m)" :y="BALK0 + BALKH + 24" text-anchor="middle">{{ m }}</text>
        </template>
        <text :x="L - 8" :y="T0 - 14" text-anchor="end" class="kg-eenheid">°C</text>
        <text :x="B - 10" :y="BALK0 + BALKH + 46" text-anchor="end" class="kg-eenheid">minuten</text>
      </g>
      <!-- doel -->
      <line :x1="L" :x2="B - 10" :y1="Y(DOEL)" :y2="Y(DOEL)" class="kg-doel" />
      <text :x="B - 12" :y="Y(DOEL) - 8" text-anchor="end" class="kg-doeltekst">doel 20</text>
      <!-- temperatuur -->
      <path :d="lijn" class="kg-lijn" />
      <circle v-if="nu" :cx="X(nu.minuut)" :cy="Y(nu.temperatuur)" r="6" class="kg-punt" />
      <!-- vermogen -->
      <text :x="L - 8" :y="BALK0 + 12" text-anchor="end" class="kg-eenheid">100%</text>
      <text :x="L - 8" :y="BALK0 + BALKH" text-anchor="end" class="kg-eenheid">0</text>
      <line :x1="L" :x2="B - 10" :y1="BALK0 + BALKH" :y2="BALK0 + BALKH" class="kg-raster" />
      <g v-for="p in zichtbaar.filter((q) => q.minuut > 0)" :key="p.minuut">
        <rect :x="X(p.minuut) - 4" :y="BALK0 + BALKH - (p.gevraagd / 100) * (BALKH - 8)"
          width="8" :height="(p.gevraagd / 100) * (BALKH - 8)" class="kg-balk" />
      </g>
      <text :x="L + 6" :y="BALK0 - 4" class="kg-eenheid">gevraagd vermogen</text>
    </svg>
    <div v-if="klik >= cijfersVanaf" class="kg-cijfers">
      <div><b>{{ komma(stats.hoogste) }}</b><span>hoogste</span></div>
      <div><b>{{ komma(stats.laagsteNa20) }}</b><span>laagste na minuut 20</span></div>
      <div><b>{{ komma(stats.eind) }}</b><span>na 60 minuten</span></div>
    </div>
  </div>
</template>

<style>
.kg { display: flex; align-items: center; gap: 24px; margin-top: 8px; }
.kg-svg { width: 640px; flex: none; }
.kg-as text { font-size: 15px; fill: var(--c-moss); font-family: var(--f-sans); }
.kg-eenheid { font-size: 14px; fill: var(--c-moss); font-family: var(--f-sans); }
.kg-raster { stroke: var(--c-sage); stroke-width: 1; }
.kg-doel { stroke: var(--c-forest); stroke-width: 2; stroke-dasharray: 8 6; }
.kg-doeltekst { font-size: 16px; font-weight: 700; fill: var(--c-forest); font-family: var(--f-sans); }
.kg-lijn { fill: none; stroke: var(--c-forest); stroke-width: 4; stroke-linejoin: round; stroke-linecap: round; }
.kg-punt { fill: var(--c-sunflower); stroke: var(--c-forest); stroke-width: 2; }
.kg-balk { fill: var(--c-moss); }
.kg-cijfers { display: flex; flex-direction: column; gap: 14px; }
.kg-cijfers div { display: flex; flex-direction: column; }
.kg-cijfers b { font-size: 40px; line-height: 1; color: var(--c-forest); }
.kg-cijfers span { font-size: 17px; color: var(--c-moss); }
@container dia (max-width: 700px) {
  .kg { flex-direction: column; align-items: stretch; gap: 12px; }
  .kg-svg { width: 100%; }
  .kg-as text, .kg-eenheid, .kg-doeltekst { font-size: 24px; }
  .kg-cijfers { flex-direction: row; flex-wrap: wrap; gap: 8px 24px; }
}
</style>
