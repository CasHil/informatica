<script setup lang="ts">
/**
 * Vier pakketjes gaan van Sam (Z) naar Yara (O) door een netwerk van tussenstations (routers).
 * Eén klik is één stap: elk pakketje schuift een verbinding op. Pakketje 3 gaat verloren,
 * Yara vraagt het opnieuw en het gaat via een andere weg. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 9` op de slide.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const t = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 9))

// On a narrow stage (phone) the map stands upright, so that the labels keep their size.
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => breedte.value <= 700)
const punten = computed<Record<string, [number, number]>>(() => smal.value
  ? { Z: [218, 62], A: [100, 160], B: [336, 160], C: [218, 258], D: [100, 356], E: [336, 356], O: [218, 454] }
  : { Z: [60, 140], A: [230, 50], B: [230, 230], C: [410, 140], D: [590, 50], E: [590, 230], O: [760, 140] })
const schakels = ['ZA', 'ZB', 'AC', 'BC', 'AD', 'BE', 'CD', 'CE', 'DO', 'EO']

type Pak = { nr: number; weg: string[]; start: number; verlorenNa?: number; kleur: string }
const paks: Pak[] = [
  { nr: 1, weg: ['Z', 'B', 'C', 'A', 'D', 'O'], start: 0, kleur: 'forest' },
  { nr: 2, weg: ['Z', 'B', 'C', 'D', 'O'], start: 0, kleur: 'moss' },
  { nr: 3, weg: ['Z', 'A', 'C', 'E', 'O'], start: 0, verlorenNa: 3, kleur: 'sunflower' },
  { nr: 4, weg: ['Z', 'A', 'D', 'O'], start: 0, kleur: 'ink' },
  { nr: 3, weg: ['Z', 'B', 'E', 'O'], start: 6, kleur: 'sunflower' }, // opnieuw verstuurd
]
function stand(p: Pak) {
  if (t.value < p.start) return null
  let h = Math.min(t.value - p.start, p.weg.length - 1)
  const verloren = p.verlorenNa !== undefined && t.value - p.start >= p.verlorenNa
  if (verloren) h = p.verlorenNa as number
  const [x, y] = punten.value[p.weg[h]]
  return { x, y, aangekomen: h === p.weg.length - 1 && !verloren, verloren, h }
}
const pakken = computed(() => {
  const stands = paks.map((p) => stand(p))
  const aantal: Record<string, number> = {}
  stands.forEach((s) => { if (s) aantal[`${s.x},${s.y}`] = (aantal[`${s.x},${s.y}`] ?? 0) + 1 })
  const gezien: Record<string, number> = {}
  return paks.map((p, i) => {
    const s = stands[i]
    let dx = 0
    if (s) {
      const sleutel = `${s.x},${s.y}`
      const n = gezien[sleutel] ?? 0
      gezien[sleutel] = n + 1
      dx = (n - (aantal[sleutel] - 1) / 2) * 30
    }
    return { ...p, i, s, dx }
  })
})
const aangekomen = computed(() => {
  const lijst: { nr: number; tijd: number }[] = []
  for (const p of paks) {
    const s = stand(p)
    if (s && s.aangekomen) lijst.push({ nr: p.nr, tijd: p.start + p.weg.length - 1 })
  }
  return lijst.toSorted((a, b) => a.tijd - b.tijd).map((x) => x.nr)
})
const stukken: Record<number, string> = { 1: 'Yara, kom vanavond', 2: 'om zeven uur', 3: 'eten bij mij', 4: 'ik kook pasta' }
const melding = computed(() => {
  if (t.value === 0) return 'Sam heeft vier pakketjes klaar.'
  if (t.value < 3) return 'Elk pakketje kiest zijn eigen weg.'
  if (t.value === 3) return 'Pakketje 4 is als eerste aangekomen. Pakketje 3 is verloren.'
  if (t.value < 5) return 'Pakketje 2 volgt, daarna pakketje 1.'
  if (t.value === 5) return 'Alles is er, behalve stuk 3.'
  if (t.value === 6) return 'Yara vraagt: stuur stuk 3 opnieuw.'
  if (t.value < 9) return 'Stuk 3 gaat nu via een andere weg.'
  return 'Alle vier de stukken zijn er.'
})
const kleurVar = (k: string) => `var(--c-${k})`
</script>

<template>
  <div class="vz">
    <svg :viewBox="smal ? '0 0 436 500' : '0 0 820 280'" class="vz-kaart">
      <line v-for="s in schakels" :key="s" :x1="punten[s[0]][0]" :y1="punten[s[0]][1]" :x2="punten[s[1]][0]" :y2="punten[s[1]][1]" class="vz-lijn" />
      <g v-for="(xy, naam) in punten" :key="naam">
        <circle :cx="xy[0]" :cy="xy[1]" r="24" class="vz-knoop" :class="{ 'is-eind': naam === 'Z' || naam === 'O' }" />
        <text :x="xy[0]" :y="xy[1] + 7" class="vz-naam" :class="{ 'is-eind': naam === 'Z' || naam === 'O' }">{{ naam === 'Z' ? 'Sam' : naam === 'O' ? 'Yara' : 'R' }}</text>
      </g>
      <template v-for="p in pakken" :key="p.i">
        <g v-if="p.s" class="vz-pak" :style="{ transform: `translate(${p.s.x + p.dx}px, ${p.s.y - 36}px)` }">
          <rect x="-13" y="-13" width="26" height="26" rx="5" :fill="kleurVar(p.kleur)" :opacity="p.s.verloren ? 0.35 : 1" />
          <text y="7" class="vz-nr" :class="{ 'is-donker': p.kleur === 'sunflower' }">{{ p.s.verloren ? 'x' : p.nr }}</text>
        </g>
      </template>
    </svg>
    <p class="vz-melding">{{ melding }}</p>
    <div class="vz-rij">
      <span class="vz-kop">Yara krijgt:</span>
      <span v-for="(nr, k) in aangekomen" :key="k" class="vz-stuk"><b>{{ nr }}</b> {{ stukken[nr] }}</span>
    </div>
  </div>
</template>

<style>
.vz { margin-top: 6px; }
.vz-kaart { width: 100%; max-width: 820px; height: auto; }
.vz-lijn { stroke: var(--c-sage); stroke-width: 5; }
.vz-knoop { fill: var(--c-cream); stroke: var(--c-moss); stroke-width: 3; }
.vz-knoop.is-eind { fill: var(--c-forest); stroke: var(--c-forest); }
.vz-naam { text-anchor: middle; font-size: 18px; font-weight: 900; fill: var(--c-moss); }
.vz-naam.is-eind { fill: var(--c-cream); font-size: 17px; }
.vz-pak { transition: transform 0.7s ease; }
.vz-nr { text-anchor: middle; font-size: 18px; font-weight: 900; fill: var(--c-cream); }
.vz-nr.is-donker { fill: var(--c-ink); }
.slidev-layout .vz-melding { font-size: 24px; font-weight: 700; margin: 4px 0 6px; min-height: 34px; }
.vz-rij { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; min-height: 44px; }
.vz-kop { font-size: 20px; font-weight: 900; color: var(--c-moss); margin-right: 6px; }
.vz-stuk { font-size: 22px; background: var(--c-sage); padding: 4px 12px; border-radius: var(--r-sm); }
.vz-stuk b { margin-right: 6px; }
</style>
