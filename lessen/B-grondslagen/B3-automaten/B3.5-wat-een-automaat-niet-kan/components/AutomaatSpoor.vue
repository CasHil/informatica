<script setup lang="ts">
/**
 * Een woord door een eindige automaat laten lopen, één klik per symbool.
 * Boven de tekening staat de invoerband met de leeskop, in de tekening licht de
 * huidige toestand en de gebruikte pijl op, onder de band staat wat er gebeurde.
 * De laatste klik geeft het oordeel: geaccepteerd (zonnebloem) of afgewezen.
 * Zonder pijl voor het symbool is de automaat vast: dat is meteen het oordeel.
 * Het beeld hangt alleen af van het kliknummer, dus terug en springen werkt.
 *
 *   <script setup>
 *   const a = {
 *     begin: 'q0',
 *     toestanden: [{ naam: 'q0', x: 120, y: 110 }, { naam: 'q1', x: 424, y: 110, eind: true }],
 *     overgangen: [{ van: 'q0', naar: 'q1', symbolen: 'a' }],
 *   }
 *   <\/script>
 *   <AutomaatSpoor :automaat="a" woord="aa" />
 *
 * Zet `clicks:` op de slide op het aantal stappen: de lengte van het woord plus 1
 * (korter als de automaat eerder vast zit). `stap` zet het beeld vast op een stap
 * (0 is voor het lezen), voor een stilstaande slide. `band={false}` laat de band weg.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import AutomaatTekening from './AutomaatTekening.vue'

interface Toestand { naam: string; x: number; y: number; eind?: boolean }
interface Overgang { van: string; naar: string; symbolen: string; buig?: number; lus?: 'boven' | 'onder' }
interface Automaat {
  begin: string
  toestanden: Toestand[]
  overgangen: Overgang[]
  beginBoven?: boolean
  breed?: number
  hoog?: number
}
interface Stap { pos: number; toestand: string; pijl: number | null; vast: boolean; oordeel: '' | 'goed' | 'af'; tekst: string }

const props = withDefaults(defineProps<{
  automaat: Automaat
  woord: string
  at?: number
  stap?: number
  band?: boolean
}>(), { at: 1, band: true })

const stappen = computed<Stap[]>(() => {
  const a = props.automaat
  const uit: Stap[] = [{ pos: 0, toestand: a.begin, pijl: null, vast: false, oordeel: '', tekst: `Begin in ${a.begin}.` }]
  let t = a.begin
  for (let i = 0; i < props.woord.length; i++) {
    const s = props.woord[i]
    const idx = a.overgangen.findIndex(o => o.van === t && o.symbolen.split(',').map(x => x.trim()).includes(s))
    if (idx < 0) {
      uit.push({ pos: i, toestand: t, pijl: null, vast: true, oordeel: 'af', tekst: `In ${t} is geen pijl voor ${s}. De automaat zit vast: afgewezen.` })
      return uit
    }
    const van = t
    t = a.overgangen[idx].naar
    uit.push({ pos: i + 1, toestand: t, pijl: idx, vast: false, oordeel: '', tekst: `Lees ${s} in ${van}: ga naar ${t}.` })
  }
  const eind = a.toestanden.find(x => x.naam === t)?.eind
  uit.push({
    pos: props.woord.length, toestand: t, pijl: null, vast: false,
    oordeel: eind ? 'goed' : 'af',
    tekst: eind ? `Het woord is op. ${t} is een eindtoestand: geaccepteerd.` : `Het woord is op. ${t} is geen eindtoestand: afgewezen.`,
  })
  return uit
})

const { $clicks } = useSlideContext()
const nu = computed(() => {
  const k = props.stap ?? Math.max(0, ($clicks.value ?? 0) - props.at + 1)
  return Math.min(Math.max(0, k), stappen.value.length - 1)
})
const s = computed(() => stappen.value[nu.value])
const symbolen = computed(() => props.woord.split(''))
</script>

<template>
  <div class="as">
    <div v-if="band" class="as-band" aria-label="Invoerband">
      <span class="as-label">invoer</span>
      <span
        v-for="(x, i) in symbolen"
        :key="i"
        class="as-vak"
        :class="{
          'is-gelezen': i < s.pos,
          'is-nu': i === s.pos && !s.oordeel,
          'is-vast': i === s.pos && s.vast,
        }"
      >{{ x }}</span>
      <span v-if="!symbolen.length" class="as-leeg">(leeg woord)</span>
    </div>
    <AutomaatTekening
      :toestanden="automaat.toestanden"
      :overgangen="automaat.overgangen"
      :begin="automaat.begin"
      :begin-boven="automaat.beginBoven"
      :huidig="s.toestand"
      :stijl="s.oordeel"
      :actief="s.pijl !== null ? [s.pijl] : []"
      :breed="automaat.breed ?? 848"
      :hoog="automaat.hoog ?? 220"
    />
    <p class="as-tekst" :class="{ 'is-goed': s.oordeel === 'goed', 'is-af': s.oordeel === 'af' }">{{ s.tekst }}</p>
  </div>
</template>

<style>
.as { margin-top: 0; }
.as-band { display: flex; align-items: flex-end; gap: 6px; margin-bottom: 14px; height: 66px; }
.as-label { font-size: var(--t-caption); color: var(--c-moss); margin-right: 10px; align-self: center; }
.as-vak {
  position: relative;
  width: 46px;
  height: 46px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--f-mono);
  font-size: 28px;
  font-weight: 700;
  color: var(--c-ink);
  background: var(--c-cream);
  box-shadow: inset 0 0 0 2px var(--c-moss);
  border-radius: var(--r-sm);
  transition: background-color 0.3s ease, opacity 0.3s ease;
}
.as-vak.is-gelezen { background: transparent; color: #625F55; text-decoration: line-through; box-shadow: inset 0 0 0 2px #625F55; }
.as-vak.is-nu { background: var(--c-sunflower); box-shadow: inset 0 0 0 2px var(--c-forest); }
.as-vak.is-vast { background: var(--c-ink); color: var(--c-cream); }
.as-vak.is-nu::before {
  content: '';
  position: absolute;
  top: -16px;
  left: 50%;
  transform: translateX(-50%);
  border-left: 8px solid transparent;
  border-right: 8px solid transparent;
  border-top: 11px solid var(--c-forest);
}
.as-leeg { font-size: var(--t-caption); color: var(--c-moss); }
.slidev-layout p.as-tekst { font-size: 22px; margin-top: 8px; min-height: 1.4em; color: var(--c-forest); }
.slidev-layout p.as-tekst.is-goed { font-weight: 700; }
.slidev-layout p.as-tekst.is-af { font-weight: 700; }
</style>
