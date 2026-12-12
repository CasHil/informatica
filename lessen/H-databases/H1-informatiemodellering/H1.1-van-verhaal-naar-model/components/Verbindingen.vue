<script setup lang="ts">
/**
 * Twee rijen kaartjes met lijnen ertussen: welk ding hoort bij welk ding.
 * Eén klik per stap. Het beeld hangt alleen af van het kliknummer; zet `clicks:` op de slide
 * op stappen.length - 1. Elke stap beschrijft de hele stand:
 *
 *   <Verbindingen :links="{ titel: 'lid', items: ['Sam', 'Noor'] }"
 *                 :rechts="{ titel: 'team', items: ['Dames 1', 'Jeugd 16'] }"
 *                 :lijnen="[[0, 1], [1, 1]]"
 *                 :stappen="[{}, { lijnen: true }, { lijnen: true, licht: { kant: 'links', index: 0 } }]" />
 *
 * - `lijnen`: paren [index links, index rechts] van de lijnen die bestaan.
 * - stap.lijnen: toon alle lijnen. stap.licht: licht één kaartje op (en zijn lijnen) en zeg hoeveel lijnen eraan zitten.
 * - stap.zeg: eigen tekst onder de kaartjes (anders komt de telling automatisch).
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Kant { titel: string; items: string[] }
interface Stap { lijnen?: boolean; licht?: { kant: 'links' | 'rechts'; index: number }; zeg?: string }

const props = withDefaults(defineProps<{
  links: Kant
  rechts: Kant
  lijnen: [number, number][]
  stappen?: Stap[]
}>(), { stappen: () => [{ lijnen: true }] })

const { $clicks } = useSlideContext()
const stap = computed<Stap>(() => {
  const i = Math.min(Math.max(0, $clicks.value ?? 0), props.stappen.length - 1)
  return props.stappen[i] ?? {}
})

const H = 30
const GAP = 5
const stageB = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => stageB.value < 700)
const BREEDTE = computed(() => (smal.value ? 150 : 220))
const TUSSEN = computed(() => (smal.value ? 120 : 300))
const KOP = 34
const hoogte = computed(() => Math.max(props.links.items.length, props.rechts.items.length) * (H + GAP) - GAP)
const offset = (n: number) => (hoogte.value - (n * (H + GAP) - GAP)) / 2
const yMidden = (kant: 'links' | 'rechts', i: number) => {
  const n = kant === 'links' ? props.links.items.length : props.rechts.items.length
  return KOP + offset(n) + i * (H + GAP) + H / 2
}

const aantal = computed(() => {
  const l = stap.value.licht
  if (!l) return 0
  return props.lijnen.filter(p => (l.kant === 'links' ? p[0] : p[1]) === l.index).length
})
const naamLicht = computed(() => {
  const l = stap.value.licht
  if (!l) return ''
  return (l.kant === 'links' ? props.links : props.rechts).items[l.index]
})
const tekst = computed(() => {
  if (stap.value.zeg) return stap.value.zeg
  if (!stap.value.licht) return ''
  return `${naamLicht.value}: ${aantal.value} ${aantal.value === 1 ? 'lijn' : 'lijnen'}`
})
const lijnAan = (p: [number, number]) => {
  const l = stap.value.licht
  return !!l && (l.kant === 'links' ? p[0] : p[1]) === l.index
}
const totaal = computed(() => BREEDTE.value * 2 + TUSSEN.value)
</script>

<template>
  <div class="vbd" :style="{ width: totaal + 'px' }">
    <div class="vbd-vlak" :style="{ height: KOP + hoogte + 'px', width: totaal + 'px' }">
      <p class="vbd-kop" :style="{ left: 0, width: BREEDTE + 'px' }">{{ links.titel }}</p>
      <p class="vbd-kop" :style="{ left: BREEDTE + TUSSEN + 'px', width: BREEDTE + 'px' }">{{ rechts.titel }}</p>
      <svg class="vbd-svg" :width="totaal" :height="KOP + hoogte">
        <template v-if="stap.lijnen || stap.licht">
          <line
            v-for="(p, i) in lijnen" :key="i"
            :x1="BREEDTE" :y1="yMidden('links', p[0])"
            :x2="BREEDTE + TUSSEN" :y2="yMidden('rechts', p[1])"
            :class="['vbd-lijn', { 'is-aan': lijnAan(p), 'is-stil': !!stap.licht && !lijnAan(p) }]"
          />
        </template>
      </svg>
      <div
        v-for="(t, i) in links.items" :key="'l' + i"
        class="vbd-kaart" :class="{ 'is-aan': stap.licht?.kant === 'links' && stap.licht.index === i }"
        :style="{ left: 0, top: yMidden('links', i) - H / 2 + 'px', width: BREEDTE + 'px', height: H + 'px' }"
      >{{ t }}</div>
      <div
        v-for="(t, i) in rechts.items" :key="'r' + i"
        class="vbd-kaart" :class="{ 'is-aan': stap.licht?.kant === 'rechts' && stap.licht.index === i }"
        :style="{ left: BREEDTE + TUSSEN + 'px', top: yMidden('rechts', i) - H / 2 + 'px', width: BREEDTE + 'px', height: H + 'px' }"
      >{{ t }}</div>
    </div>
    <p class="vbd-zeg">{{ tekst }}&nbsp;</p>
  </div>
</template>

<style>
.vbd { margin-top: 6px; }
.vbd-vlak { position: relative; }
.vbd-svg { position: absolute; left: 0; top: 0; overflow: visible; }
.slidev-layout p.vbd-kop { position: absolute; top: 0; margin: 0; font-size: 22px; font-weight: 900; color: var(--c-forest); text-align: center; }
.vbd-kaart {
  position: absolute; box-sizing: border-box; display: flex; align-items: center; justify-content: center;
  font-size: 20px; line-height: 1; color: var(--c-ink);
  background: var(--c-sage); border-radius: var(--r-sm);
  transition: background-color 0.3s;
}
.vbd-kaart.is-aan { background: var(--c-sunflower); font-weight: 700; }
.vbd-lijn { stroke: var(--c-forest); stroke-width: 2.5; stroke-linecap: round; transition: stroke 0.3s, opacity 0.3s; }
.vbd-lijn.is-stil { stroke: var(--c-sage); opacity: 0.8; stroke-width: 2; }
.vbd-lijn.is-aan { stroke: var(--c-sunflower); stroke-width: 5; }
.slidev-layout p.vbd-zeg { font-size: 24px; font-weight: 700; color: var(--c-forest); margin: 12px 0 0; min-height: 32px; }
</style>
