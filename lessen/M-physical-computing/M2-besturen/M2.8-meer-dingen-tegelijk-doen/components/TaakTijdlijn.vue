<script setup lang="ts">
/**
 * De tijdlijn van één van de vier programma's uit materiaal/ (variant 1 tot en met 4):
 * bovenaan de knop (de wereld), dan de lamp, onderaan wat het programma doet.
 * Elke klik laat meer van de tijdlijn zien. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks:` op de slide gelijk aan het aantal getallen in `tot` min één.
 *
 *   <TaakTijdlijn :variant="1" :tot="[0, 3000, 7000]" />
 *
 * - `tot`: tot welk moment (ms) de tijdlijn is getekend bij klik 0, 1, 2, ...
 *   Bij klik 0 met `tot[0]` is 0 staat alleen wanneer de knop wordt ingedrukt.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'
import { loop, DRUKKEN, EINDE, NOODSTOP_BINNEN, type Variant } from './taken'

const props = withDefaults(defineProps<{ variant: Variant; tot?: number[] }>(),
  { tot: () => [0, 3000, 7000] })

const { $clicks } = useSlideContext()
const klik = computed(() => Math.min($clicks.value ?? 0, props.tot.length - 1))
const tot = computed(() => props.tot[klik.value])
const run = computed(() => loop(props.variant))

const stageB = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960)) // 960 in the deck
const smal = computed(() => stageB.value < 700)
const B = computed(() => (smal.value ? Math.max(300, stageB.value - 40) : 860))
const L = computed(() => (smal.value ? 8 : 150))
const R = 10
// Narrow: each row gets its label above it instead of to the left; dK, dL and dP move the rows down.
const dK = computed(() => (smal.value ? 26 : 0))
const dL = computed(() => (smal.value ? 44 : 0))
const dP = computed(() => (smal.value ? 62 : 0))
const hoog = computed(() => (smal.value ? 384 : 330))
const naamY = (wijd: number, smalY: number) => (smal.value ? smalY : wijd)
const meldingAnker = (b: number) => (smal.value && X(b) > B.value - 110 ? 'end' : 'start')
const meldingPos = (b: number) => (meldingAnker(b) === 'end' ? X(b) + 90 > B.value ? B.value - 2 : X(b) + 4 : X(b) + 4)
const X = (ms: number) => L.value + (Math.min(ms, EINDE) / EINDE) * (B.value - L.value - R)

// De lamp is aan tussen een oneven en het volgende even omwisselmoment.
const lampBlokken = computed(() => {
  const uit: [number, number][] = []
  const l = run.value.lamp
  for (let i = 0; i < l.length; i += 2) {
    const van = l[i]
    const tot2 = i + 1 < l.length ? l[i + 1] : EINDE
    if (van < tot.value) uit.push([van, Math.min(tot2, tot.value)])
  }
  return uit
})
const blokken = computed(() => run.value.blokken
  .filter((b) => b.van < tot.value)
  .map((b) => ({ ...b, tot: Math.min(b.tot, tot.value) })))
const meldingen = computed(() => run.value.reacties.map((r) => {
  const klaarOp = r.gezien ?? r.eind
  if (tot.value < klaarOp) return null
  const tekst = r.na === null ? 'gemist' : `na ${r.na} ms`
  const soort = r.na === null ? 'gemist' : r.na <= NOODSTOP_BINNEN ? 'optijd' : 'telaat'
  return { begin: r.begin, eind: r.eind, tekst, soort }
}))
const metBezig = computed(() => run.value.metingBezig.filter(([a]) => a < tot.value))
const stand = computed(() => tot.value)
</script>

<template>
  <div class="tl">
    <svg :viewBox="`0 0 ${B} ${hoog}`" class="tl-svg" role="img" aria-label="Tijdlijn van wat het programma doet">
      <!-- tijdas -->
      <g class="tl-as">
        <template v-for="s in [0, 1, 2, 3, 4, 5, 6, 7]" :key="s">
          <line :x1="X(s * 1000)" :x2="X(s * 1000)" :y1="smal ? 34 : 40" :y2="smal ? 322 : 266" class="tl-raster" />
          <text :x="X(s * 1000)" :y="smal ? 346 : 290" text-anchor="middle">{{ s }}</text>
        </template>
        <text :x="B - R" :y="smal ? 374 : 318" text-anchor="end">seconden</text>
      </g>
      <!-- knop -->
      <text x="0" :y="naamY(62, 20)" class="tl-naam">De knop</text>
      <g v-for="([b, e], i) in DRUKKEN" :key="'k' + i" :transform="`translate(0 ${dK})`">
        <rect :x="X(b)" y="42" :width="Math.max(4, X(e) - X(b))" height="30"
          :class="['tl-druk', meldingen[i] ? 'is-' + meldingen[i]!.soort : '']" />
      </g>
      <g v-for="(m, i) in meldingen" :key="'m' + i" :transform="`translate(0 ${dK})`">
        <text v-if="m" :x="meldingPos(m.begin)" y="36" :text-anchor="meldingAnker(m.begin)" class="tl-melding" :class="'is-' + m.soort">{{ m.tekst }}</text>
      </g>
      <!-- lamp -->
      <text x="0" :y="naamY(132, 146)" class="tl-naam">De lamp</text>
      <g :transform="`translate(0 ${dL})`">
        <line :x1="L" :x2="B - R" y1="142" y2="142" class="tl-basis" />
        <rect v-for="([a, b], i) in lampBlokken" :key="'l' + i" :x="X(a)" y="112" :width="Math.max(2, X(b) - X(a))" height="30" class="tl-lamp" />
      </g>
      <!-- programma -->
      <text x="0" :y="naamY(212, 242)" class="tl-naam">Het programma</text>
      <g :transform="`translate(0 ${dP})`">
        <line :x1="L" :x2="B - R" y1="222" y2="222" class="tl-basis" />
        <line v-if="variant !== 1 && stand > 0" :x1="X(0)" :x2="X(stand)" y1="204" y2="204" class="tl-kijkt" />
        <rect v-for="(b, i) in blokken" :key="'b' + i" :x="X(b.van)" y="190" :width="Math.max(2, X(b.tot) - X(b.van))" height="32"
          :class="['tl-blok', 'is-' + b.soort]" />
        <rect v-for="([a, b], i) in metBezig" :key="'s' + i" :x="X(a)" y="232" :width="X(Math.min(b, stand)) - X(a)" height="14" class="tl-sensor" />
      </g>
      <!-- nu -->
      <line v-if="stand > 0" :x1="X(stand)" :x2="X(stand)" :y1="smal ? 34 : 40" :y2="smal ? 322 : 266" class="tl-nu" />
    </svg>
    <div class="tl-legenda">
      <span><i class="tl-sw is-optijd" />op tijd gezien</span>
      <span><i class="tl-sw is-telaat" />te laat gezien</span>
      <span><i class="tl-sw is-gemist" />gemist</span>
      <span v-if="variant === 1 || variant === 3"><i class="tl-sw is-slaap" />slaapt, ziet niets</span>
      <span v-if="variant !== 1"><i class="tl-sw is-kijkt" />kijkt steeds rond</span>
      <span v-if="variant === 4"><i class="tl-sw is-sensor" />sensor meet</span>
    </div>
  </div>
</template>

<style>
.tl { margin-top: 4px; }
.tl-svg { width: 860px; }
.tl-as text { font-size: 15px; fill: var(--c-moss); font-family: var(--f-sans); }
.tl-raster { stroke: var(--c-sage); stroke-width: 1; }
.tl-naam { font-size: 17px; font-weight: 700; fill: var(--c-forest); font-family: var(--f-sans); }
.tl-basis { stroke: var(--c-forest); stroke-width: 1.5; }
.tl-druk { fill: var(--c-cream); stroke: var(--c-ink); stroke-width: 2; stroke-dasharray: 5 4; }
.tl-druk.is-optijd { fill: var(--c-moss); stroke: var(--c-moss); stroke-dasharray: none; }
.tl-druk.is-telaat { fill: var(--c-sunflower); stroke: var(--c-ink); stroke-dasharray: none; }
.tl-druk.is-gemist { fill: var(--c-cream); stroke: var(--c-ink); }
.tl-melding { font-size: 17px; font-weight: 700; fill: var(--c-ink); font-family: var(--f-sans); }
.tl-melding.is-optijd { fill: var(--c-moss); }
.tl-lamp { fill: var(--c-sunflower); }
.tl-blok.is-slaap, .tl-blok.is-wacht { fill: var(--c-sage); }
.tl-blok.is-meting { fill: var(--c-forest); }
.tl-kijkt { stroke: var(--c-moss); stroke-width: 6; stroke-dasharray: 2 2; }
.tl-sensor { fill: var(--c-sunflower); }
.tl-nu { stroke: var(--c-forest); stroke-width: 2; }
.tl-legenda { display: flex; flex-wrap: wrap; gap: 6px 22px; font-size: 17px; color: var(--c-forest); margin-top: -8px; }
.tl-legenda span { display: inline-flex; align-items: center; gap: 8px; }
.tl-sw { display: inline-block; width: 22px; height: 14px; border: 2px solid var(--c-ink); border-radius: 3px; background: var(--c-cream); }
.tl-sw.is-optijd { background: var(--c-moss); border-color: var(--c-moss); }
.tl-sw.is-telaat { background: var(--c-sunflower); }
.tl-sw.is-gemist { border-style: dashed; }
.tl-sw.is-slaap { background: var(--c-sage); border-color: var(--c-sage); }
.tl-sw.is-kijkt { background: var(--c-moss); border-color: var(--c-moss); height: 6px; }
.tl-sw.is-sensor { background: var(--c-sunflower); border-color: var(--c-sunflower); }
@container dia (max-width: 700px) {
  .tl-svg { width: 100%; }
  .tl-as text { font-size: 16px; }
}
</style>
