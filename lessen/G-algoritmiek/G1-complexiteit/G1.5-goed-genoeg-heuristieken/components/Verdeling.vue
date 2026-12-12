<script setup lang="ts">
/**
 * Hoe lang zijn alle 20 160 rondes? Een staafdiagram met drie markeringen die per klik verschijnen:
 * de beste ronde, de gulzige ronde en het gemiddelde. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 3` op de slide.
 *
 *   <Verdeling />
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'
import { verdeling, verdelingStart, verdelingBreedte } from './data'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const k = computed(() => Math.min(3, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => breedte.value < 700)
const W = computed(() => (smal.value ? Math.max(300, breedte.value - 40) : 880))
const H = 270
const links = 10
const onder = 40
const max = Math.max(...verdeling)
const staafB = computed(() => (W.value - links) / verdeling.length)
const x = (lengte: number) => links + ((lengte - verdelingStart) / verdelingBreedte) * staafB.value
const markeringen = [
  { l: 21.8, tekst: 'beste: 21,8', kleur: 'zon' },
  { l: 28.3, tekst: 'gulzig: 28,3', kleur: 'bos' },
  { l: 41.9, tekst: 'gemiddeld: 41,9', kleur: 'mos' },
]
const eindig = (l: number) => smal.value && x(l) > W.value * 0.4
const as = [20, 30, 40, 50]
const zin = ['Elke staaf: hoeveel routes ongeveer zo lang zijn.', 'De beste route is 21,8. Er is er maar één.', 'De gulzige route: 28,3. Slechts 74 routes zijn korter.', 'Een willekeurige route is gemiddeld 41,9.']
</script>

<template>
  <div class="vd">
    <svg :viewBox="`0 0 ${W} ${H + onder}`" :width="W" :height="H + onder">
      <rect
        v-for="(n, i) in verdeling"
        :key="i"
        :x="links + i * staafB + 2"
        :y="H - (n / max) * (H - 40)"
        :width="staafB - 4"
        :height="(n / max) * (H - 40)"
        class="vd-staaf"
      />
      <line :x1="links" :x2="W" :y1="H" :y2="H" class="vd-as" />
      <g v-for="a in as" :key="a">
        <text :x="x(a)" :y="H + 26" text-anchor="middle" class="vd-getal">{{ a }}</text>
      </g>
      <g v-for="(m, i) in markeringen" :key="m.tekst">
        <g v-if="k > i" class="vd-merk" :class="`is-${m.kleur}`">
          <line :x1="x(m.l)" :x2="x(m.l)" y1="14" :y2="H" />
          <text :x="eindig(m.l) ? x(m.l) - 8 : x(m.l) + 8" :y="30 + (smal ? i * 26 : 0)" :text-anchor="eindig(m.l) ? 'end' : 'start'" class="vd-etiket">{{ m.tekst }}</text>
        </g>
      </g>
    </svg>
    <p class="les-bijschrift vd-zin">{{ zin[k] }}</p>
  </div>
</template>

<style>
.vd { margin-top: 8px; }
.vd svg { display: block; }
.vd-staaf { fill: var(--c-sage); }
.vd-as { stroke: var(--c-forest); stroke-width: 2; }
.vd-getal { font-family: var(--f-sans); font-size: 20px; fill: var(--c-moss); }
.vd-merk line { stroke-width: 5; }
.vd-merk.is-zon line { stroke: var(--c-sunflower); }
.vd-merk.is-bos line { stroke: var(--c-forest); }
.vd-merk.is-mos line { stroke: var(--c-moss); }
.vd-etiket { font-family: var(--f-sans); font-size: 22px; font-weight: 900; fill: var(--c-ink); }
.slidev-layout p.vd-zin { font-size: 24px; color: var(--c-ink); margin-top: 4px; }
@container dia (max-width: 700px) {
  .vd-getal { font-size: 18px; }
  .vd-etiket { font-size: 18px; paint-order: stroke; stroke: var(--c-cream); stroke-width: 4px; }
  .vd svg { max-width: 100%; height: auto; }
}
</style>
