<script setup lang="ts">
/**
 * Een codeboom: links is 0, rechts is 1, aan de bladeren hangen de symbolen.
 * Elke klik leest één bit van `bits`; komt het bit bij een blad, dan komt het symbool in de uitvoer
 * en begin je weer bij de wortel. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks:` op de slide op het aantal bits.
 *
 *   <CodeBoom bits="1001101110" />
 *   <CodeBoom bits="..." :codes="{ zon: '0', wolk: '10', regen: '110', storm: '111' }" />
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'
import { vind } from '../../../../../addon/gedeeld/vind'

const props = withDefaults(defineProps<{
  bits?: string
  codes?: Record<string, string>
}>(), {
  bits: '1001101110',
  codes: () => ({ zon: '0', wolk: '10', regen: '110', storm: '111' }),
})

interface Knoop { pad: string; blad?: string; x: number; y: number }

const { $clicks } = useSlideContext()
const gelezen = computed(() => Math.min(Math.max($clicks.value ?? 0, 0), props.bits.length))

const RIJ = 78
// Stage width: 960 in the deck; on /vis/ the tree gets as wide as the stage allows.
const stageBreedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const BREED = Math.min(560, Math.max(340, stageBreedte.value - 40))
const knopen = computed<Knoop[]>(() => {
  const paden = Object.values(props.codes).toSorted()
  const alle = new Set<string>([''])
  for (const p of paden) for (let i = 1; i <= p.length; i++) alle.add(p.slice(0, i))
  const bladen = Object.entries(props.codes).toSorted((a, b) => (a[1] < b[1] ? -1 : 1))
  const xBlad: Record<string, number> = {}
  bladen.forEach(([, p], i) => { xBlad[p] = 70 + (i * (BREED - 140)) / Math.max(1, bladen.length - 1) })
  const naam = Object.fromEntries(bladen.map(([s, p]) => [p, s]))
  const xVan = (pad: string): number => {
    if (xBlad[pad] !== undefined) return xBlad[pad]
    const kinderen = [pad + '0', pad + '1'].filter(k => alle.has(k))
    return kinderen.reduce((s, k) => s + xVan(k), 0) / kinderen.length
  }
  return [...alle].map(pad => ({ pad, blad: naam[pad], x: xVan(pad), y: 36 + pad.length * RIJ }))
})
const op = (pad: string) => vind(knopen.value, k => k.pad === pad)
const kanten = computed(() => knopen.value.filter(k => k.pad !== '').map(k => {
  const van = op(k.pad.slice(0, -1))
  return { van, naar: k, bit: k.pad.slice(-1), pad: k.pad }
}))

// Simuleer het lezen van de eerste `gelezen` bits.
const stand = computed(() => {
  let pad = ''
  const uit: string[] = []
  let laatste = ''
  for (let i = 0; i < gelezen.value; i++) {
    pad += props.bits[i]
    const naam = Object.entries(props.codes).find(([, c]) => c === pad)
    if (naam) { uit.push(naam[0]); laatste = pad; pad = '' }
  }
  return { pad, uit, laatste }
})
const hoogte = computed(() => 36 + Math.max(...knopen.value.map(k => k.pad.length)) * RIJ + 40)
const gebruikt = (pad: string) => stand.value.pad !== '' && stand.value.pad.startsWith(pad) && pad !== ''
</script>

<template>
  <div class="cb">
    <svg class="cb-boom" :viewBox="`0 0 ${BREED} ${hoogte}`" :width="BREED" :height="hoogte">
      <g v-for="e in kanten" :key="e.pad">
        <line
          :x1="e.van.x" :y1="e.van.y" :x2="e.naar.x" :y2="e.naar.y"
          class="cb-kant" :class="{ 'is-pad': gebruikt(e.pad) || (stand.laatste === e.pad && false) }"
        />
        <text :x="(e.van.x + e.naar.x) / 2 + (e.bit === '0' ? -14 : 14)" :y="(e.van.y + e.naar.y) / 2 + 6" class="cb-bit" text-anchor="middle">{{ e.bit }}</text>
      </g>
      <g v-for="k in knopen" :key="k.pad">
        <template v-if="k.blad">
          <rect :x="k.x - 46" :y="k.y - 18" width="92" height="36" rx="6" class="cb-blad" :class="{ 'is-net': stand.laatste === k.pad && stand.pad === '' }" />
          <text :x="k.x" :y="k.y + 7" text-anchor="middle" class="cb-tekst">{{ k.blad }}</text>
        </template>
        <circle v-else :cx="k.x" :cy="k.y" r="13" class="cb-knoop" :class="{ 'is-nu': stand.pad === k.pad }" />
      </g>
    </svg>
    <div class="cb-rechts">
      <p class="cb-kop">bits</p>
      <p class="cb-bits">
        <span v-for="(b, i) in bits" :key="i" :class="{ 'is-gelezen': i < gelezen, 'is-nu': i === gelezen - 1 }">{{ b }}</span>
      </p>
      <p class="cb-kop">uitvoer</p>
      <p class="cb-uit"><span v-for="(u, i) in stand.uit" :key="i">{{ u }}</span><span v-if="!stand.uit.length" class="is-leeg">nog niets</span></p>
    </div>
  </div>
</template>

<style>
.cb { display: flex; gap: 30px; align-items: flex-start; margin-top: 4px; }
.cb-boom { flex: none; }
.cb-kant { stroke: var(--c-sage); stroke-width: 4; }
.cb-kant.is-pad { stroke: var(--c-sunflower); }
.cb-bit { font-family: var(--f-mono); font-weight: 900; font-size: 22px; fill: var(--c-forest); }
.cb-knoop { fill: var(--c-forest); }
.cb-knoop.is-nu { fill: var(--c-sunflower); stroke: var(--c-forest); stroke-width: 3; }
.cb-blad { fill: var(--c-sage); }
.cb-blad.is-net { fill: var(--c-sunflower); }
.cb-tekst { font-family: var(--f-sans); font-weight: 700; font-size: 20px; fill: var(--c-ink); }
.cb-rechts { flex: 1; min-width: 0; }
.cb-kop { font-size: 18px; color: var(--c-moss); margin: 0 0 4px; }
.cb-bits { font-family: var(--f-mono); font-size: 36px; font-weight: 700; letter-spacing: 0.12em; margin: 0 0 18px; color: var(--c-muted); }
.cb-bits .is-gelezen { color: var(--c-forest); text-decoration: underline; }
.cb-bits .is-nu { background: var(--c-sunflower); color: var(--c-ink); border-radius: 4px; }
.cb-uit { font-size: 28px; font-weight: 700; margin: 0; display: flex; gap: 12px; flex-wrap: wrap; }
.cb-uit .is-leeg { color: var(--c-muted); font-weight: 400; }
@container dia (max-width: 700px) {
  .cb { flex-direction: column; gap: 14px; align-items: stretch; }
  .cb-boom { max-width: 100%; height: auto; }
  .cb-bits { font-size: 30px; }
  .cb-kop { font-size: 18px; }
}
</style>
