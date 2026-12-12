<script setup lang="ts">
/**
 * Twee afzenders delen één verbinding met een vaste capaciteit. Elke ronde zegt de regel:
 * past alles, dan sturen beiden één pakketje meer; gaat er iets verloren, dan sturen beiden
 * de volgende ronde de helft (naar beneden afgerond, minstens 1). Elke klik is één ronde.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks:` gelijk aan `rondes` (standaard 13).
 *
 *   <Zaagtand />   <Zaagtand :start="[2, 8]" :capaciteit="12" :rondes="13" />
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  start?: [number, number]
  capaciteit?: number
  rondes?: number
  at?: number
}>(), { start: () => [2, 8], capaciteit: 12, rondes: 13, at: 1 })

interface Ronde { sam: number; noor: number; totaal: number; verlies: boolean }

const alle = computed<Ronde[]>(() => {
  const uit: Ronde[] = []
  let [sam, noor] = props.start
  for (let i = 0; i < props.rondes; i++) {
    const totaal = sam + noor
    const verlies = totaal > props.capaciteit
    uit.push({ sam, noor, totaal, verlies })
    if (verlies) { sam = Math.max(1, Math.floor(sam / 2)); noor = Math.max(1, Math.floor(noor / 2)) }
    else { sam += 1; noor += 1 }
  }
  return uit
})

const { $clicks } = useSlideContext()
const getoond = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.rondes))

// Breedte van het podium: 960 in de dia's. Op een smalle telefoon krijgt de tekening de breedte van het podium.
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => breedte.value < 700)
const B = computed(() => (smal.value ? breedte.value - 40 : 848))
const H = 250, L = 8, onder = 28
const ymax = 18
const slot = computed(() => (B.value - L) / props.rondes)
const eenheid = (H - onder) / ymax
const y = (v: number) => H - onder - v * eenheid

const zin = computed(() => {
  if (getoond.value === 0) return `De verbinding kan ${props.capaciteit} pakketjes per ronde aan. Sam begint met ${props.start[0]}, Noor met ${props.start[1]}. Wat doen ze?`
  const r = alle.value[getoond.value - 1]
  const i = getoond.value
  if (r.verlies) return `Ronde ${i}: samen ${r.totaal}, dat is meer dan ${props.capaciteit}. Er gaat iets verloren, dus beiden halveren.`
  return `Ronde ${i}: samen ${r.totaal}, dat past. Beiden sturen volgende ronde één pakketje meer.`
})
</script>

<template>
  <div class="zt">
    <svg :viewBox="`0 0 ${B} ${H}`" :width="B" :height="H" role="img" aria-label="Lijndiagram: pakketjes per ronde van twee afzenders ten opzichte van de capaciteit">
      <line :x1="L" :x2="B" :y1="y(capaciteit)" :y2="y(capaciteit)" stroke="var(--c-ink)" stroke-width="2" stroke-dasharray="8 6" />
      <text :x="L + 2" :y="y(capaciteit) - 6" class="zt-t">capaciteit {{ capaciteit }}</text>
      <g v-for="(r, i) in alle.slice(0, getoond)" :key="i">
        <rect :x="L + i * slot + slot * 0.16" :y="y(r.sam)" :width="slot * 0.68" :height="r.sam * eenheid" fill="var(--c-forest)" />
        <rect :x="L + i * slot + slot * 0.16" :y="y(r.sam + r.noor)" :width="slot * 0.68" :height="r.noor * eenheid" fill="var(--c-sage)" />
        <text :x="L + i * slot + slot / 2" :y="y(r.sam) + 17" text-anchor="middle" class="zt-t is-licht">{{ r.sam }}</text>
        <text :x="L + i * slot + slot / 2" :y="y(r.sam + r.noor) + 17" text-anchor="middle" class="zt-t">{{ r.noor }}</text>
        <g v-if="r.verlies">
          <rect :x="L + i * slot + slot / 2 - Math.max(slot * 0.8, smal ? 40 : 0) / 2" :y="y(r.totaal) - (smal ? 28 : 26)" :width="Math.max(slot * 0.8, smal ? 40 : 0)" :height="smal ? 24 : 22" rx="4" fill="var(--c-sunflower)" />
          <text :x="L + i * slot + slot / 2" :y="y(r.totaal) - (smal ? 10 : 10)" text-anchor="middle" class="zt-t">weg</text>
        </g>
        <text :x="L + i * slot + slot / 2" :y="H - 8" text-anchor="middle" class="zt-t is-klein">{{ i + 1 }}</text>
      </g>
    </svg>
    <div class="zt-legenda"><span class="zt-sam" /> Sam <span class="zt-noor" /> Noor <span class="zt-as">ronde</span></div>
    <p class="zt-zin">{{ zin }}</p>
  </div>
</template>

<style>
.zt { margin-top: 4px; }
.zt-t { font-size: 15px; font-weight: 700; fill: var(--c-ink); font-family: var(--f-sans); }
.zt-t.is-licht { fill: var(--c-cream); }
.zt-t.is-klein { fill: var(--c-moss); font-size: 15px; }
.zt-legenda { display: flex; gap: 10px; align-items: center; font-size: 18px; color: var(--c-moss); margin-top: 2px; }
.zt-legenda span { display: inline-block; width: 18px; height: 18px; border-radius: 3px; }
.zt-sam { background: var(--c-forest); }
.zt-noor { background: var(--c-sage); }
.zt-legenda .zt-as { width: auto; height: auto; margin-left: auto; }
.slidev-layout p.zt-zin { font-size: 22px; min-height: 2.6em; margin-top: 6px; max-width: 848px; }
@container dia (max-width: 700px) {
  .zt-t, .zt-t.is-klein { font-size: 16px; }
  .slidev-layout p.zt-zin { max-width: 100%; }
}
</style>
