<script setup lang="ts">
/**
 * Triples als tekening: elk feit is een pijl tussen twee knopen, met het predicaat op de pijl.
 * Het beeld hangt alleen af van het kliknummer (vooruit, terug en springen kloppen).
 *
 * Een triple is [onderwerp, predicaat, object, bron]; bron is 0 of 1 (doorgetrokken of gestippeld).
 * Een object dat met een aanhalingsteken begint, is een waarde (rechthoek); al het andere is een ding
 * (afgeronde knoop). Een `#2` aan het eind van een waarde maakt een aparte knoop met dezelfde tekst.
 *
 * Twee manieren om te klikken:
 *  - `opbouw`: klik n toont de eerste n triples uit `namen` en onder de tekening het nieuwste feit.
 *  - anders: tot klik `wisselKlik` staat `namen` op het scherm, daarna `uri` (met voorvoegsel ex:).
 * `licht`: vanaf klik `vanaf` lichten de triples met die plekken (in de getoonde lijst) op.
 * `plek`: x en y (in px, canvas 848 breed) van elke knoop; geef alle knopen van beide lijsten.
 *
 * Gedeeld met H3.2: dezelfde component staat in beide lessen.
 */
import { computed, inject, ref, useId, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'
import { vind } from '../../../../../addon/gedeeld/vind'

type Tr = [string, string, string, number?]

const props = withDefaults(defineProps<{
  namen?: Tr[]
  uri?: Tr[]
  plek: Record<string, [number, number]>
  opbouw?: boolean
  wisselKlik?: number
  licht?: { vanaf: number; kanten: number[] }[]
  hoogte?: number
  /** Toon de legenda "doorgetrokken en gestippeld". */
  legenda?: string
}>(), { namen: () => [], uri: () => [], opbouw: false, wisselKlik: 1, licht: () => [], hoogte: 290, legenda: '' })

const { $clicks } = useSlideContext()
const pijl = `tg-pijl-${useId()}`
const klik = computed(() => $clicks.value ?? 0)
const stageB = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => stageB.value < 700)
const W = computed(() => (smal.value ? 435 : 848))

const inUri = computed(() => !props.opbouw && props.uri.length > 0 && klik.value >= props.wisselKlik)
const alle = computed<Tr[]>(() => (inUri.value ? props.uri : props.namen))
const getoond = computed<Tr[]>(() =>
  props.opbouw ? alle.value.slice(0, Math.max(0, klik.value)) : alle.value)
const nieuwste = computed(() => (props.opbouw && klik.value > 0 ? getoond.value[getoond.value.length - 1] : null))

const lichtKanten = computed<number[]>(() => {
  let uit: number[] = []
  for (const l of props.licht) if (klik.value >= l.vanaf) uit = l.kanten
  return uit
})

function tekst(x: string): string {
  if (x.startsWith('"')) return x.split('#')[0]
  return inUri.value ? `ex:${x}` : x
}
function isWaarde(x: string) { return x.startsWith('"') }
function breedte(x: string) { return smal.value ? Math.max(56, tekst(x).length * 9.8 + 22) : Math.max(64, tekst(x).length * 10.6 + 28) }
const H = 38

const knopen = computed(() => {
  const ids: string[] = []
  for (const t of getoond.value) for (const k of [t[0], t[2]]) if (!ids.includes(k)) ids.push(k)
  return ids.map(id => ({ id, x: props.plek[id]?.[0] ?? 0, y: props.plek[id]?.[1] ?? 0, w: breedte(id) }))
})
const knoopOp = computed(() => {
  const s = new Set<string>()
  for (const i of lichtKanten.value) { const t = getoond.value[i]; if (t) { s.add(t[0]); s.add(t[2]) } }
  return s
})

function rand(van: [number, number, number], naar: [number, number, number]) {
  const [x1, y1, w1] = van
  const [x2, y2] = naar
  const dx = x2 - x1, dy = y2 - y1
  const tx = dx === 0 ? Infinity : (w1 / 2 + 3) / Math.abs(dx)
  const ty = dy === 0 ? Infinity : (H / 2 + 3) / Math.abs(dy)
  const t = Math.min(tx, ty)
  return [x1 + dx * t, y1 + dy * t]
}
const kanten = computed(() => getoond.value.map((t, i) => {
  const a = vind(knopen.value, k => k.id === t[0])
  const b = vind(knopen.value, k => k.id === t[2])
  const [x1, y1] = rand([a.x, a.y, a.w], [b.x, b.y, b.w])
  const [x2, y2] = rand([b.x, b.y, b.w], [a.x, a.y, a.w])
  return {
    i, x1, y1, x2, y2, mx: (x1 + x2) / 2, my: (y1 + y2) / 2,
    naam: t[1], bron: t[3] ?? 0, aan: lichtKanten.value.includes(i),
  }
}))
</script>

<template>
  <div class="tg">
    <div v-if="opbouw" class="tg-strook">
      <template v-if="nieuwste">
        <span class="tg-chip tg-o">{{ tekst(nieuwste[0]) }}</span>
        <span class="tg-chip tg-p">{{ nieuwste[1] }}</span>
        <span class="tg-chip tg-b">{{ tekst(nieuwste[2]) }}</span>
        <span class="tg-lab tg-o">onderwerp</span>
        <span class="tg-lab tg-p">predicaat</span>
        <span class="tg-lab tg-b">object</span>
      </template>
      <span v-else class="tg-leeg">Nog geen feiten. Klik voor het eerste feit.</span>
    </div>
    <svg :viewBox="`0 0 ${W} ${hoogte}`" :width="W" :height="hoogte" class="tg-svg">
      <defs>
        <marker v-for="m in [[`${pijl}-0`, 'var(--c-forest)'], [`${pijl}-1`, 'var(--c-moss)'], [`${pijl}-aan`, 'var(--c-sunflower)']]" :id="m[0]" :key="m[0]" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" :fill="m[1]" />
        </marker>
      </defs>
      <g v-for="k in kanten" :key="`k${k.i}-${inUri}`" class="tg-in">
        <line
          :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2"
          class="tg-lijn" :class="{ 'is-aan': k.aan, 'is-stip': k.bron === 1 }"
          :marker-end="`url(#${pijl}-${k.aan ? 'aan' : k.bron === 1 ? '1' : '0'})`"
        />
        <text :x="k.mx" :y="k.my + 6" text-anchor="middle" class="tg-pred">{{ k.naam }}</text>
      </g>
      <g v-for="n in knopen" :key="`n${n.id}-${inUri}`" class="tg-in">
        <rect
          :x="n.x - n.w / 2" :y="n.y - H / 2" :width="n.w" :height="H"
          :rx="isWaarde(n.id) ? 4 : H / 2"
          class="tg-knoop" :class="{ 'is-waarde': isWaarde(n.id), 'is-aan': knoopOp.has(n.id) }"
        />
        <text :x="n.x" :y="n.y + 6.5" text-anchor="middle" class="tg-tekst">{{ tekst(n.id) }}</text>
      </g>
    </svg>
    <p v-if="legenda" class="les-bijschrift tg-leg">{{ legenda }}</p>
  </div>
</template>

<style>
.tg { margin-top: 2px; }
.tg-strook {
  display: grid;
  grid-template-columns: repeat(3, auto);
  justify-content: start;
  gap: 2px 14px;
  align-items: center;
  height: 78px;
}
.tg-chip {
  font-family: var(--f-mono);
  font-size: 24px;
  padding: 2px 12px;
  border-radius: 6px;
  white-space: nowrap;
  animation: tg-in 0.3s ease both;
}
.tg-chip.tg-o { background: var(--c-forest); color: var(--c-cream); }
.tg-chip.tg-p { background: var(--c-sunflower); color: var(--c-ink); }
.tg-chip.tg-b { background: var(--c-sage); color: var(--c-ink); }
.tg-lab { font-size: 18px; color: var(--c-moss); padding-left: 4px; }
.tg-leeg { grid-column: 1 / -1; font-size: 22px; color: var(--c-moss); }
.tg-svg { display: block; overflow: visible; }
.tg-lijn { stroke: var(--c-forest); stroke-width: 2.4; fill: none; }
.tg-lijn.is-stip { stroke: var(--c-moss); stroke-dasharray: 7 6; }
.tg-lijn.is-aan { stroke: var(--c-sunflower); stroke-width: 5; stroke-dasharray: none; }
.tg-pred {
  font-size: 18px; font-family: var(--f-sans); fill: var(--c-ink);
  paint-order: stroke; stroke: var(--c-cream); stroke-width: 7px; stroke-linejoin: round;
}
.tg-knoop { fill: var(--c-sage); stroke: var(--c-forest); stroke-width: 2; }
.tg-knoop.is-waarde { fill: var(--c-cream); }
.tg-knoop.is-aan { fill: var(--c-sunflower); }
.tg-tekst { font-size: 18px; font-family: var(--f-mono); fill: var(--c-ink); }
.tg-in { animation: tg-in 0.35s ease both; }
.tg-leg { margin-top: 2px; }
@container dia (max-width: 700px) {
  .tg-svg { max-width: 100%; height: auto; }
  .tg-pred, .tg-tekst { font-size: 16px; }
  .tg-chip { font-size: 20px; padding: 2px 8px; }
  .tg-strook { gap: 2px 8px; }
  .tg-leeg { font-size: 18px; }
}
@keyframes tg-in { from { opacity: 0; } to { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .tg-in, .tg-chip { animation: none; } }
</style>
