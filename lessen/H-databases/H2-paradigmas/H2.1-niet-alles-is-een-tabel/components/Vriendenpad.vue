<script setup lang="ts">
/**
 * Een graaf van lezers en boeken. Vraag: welke boeken lazen de vrienden van Sam,
 * die Sam zelf nog niet las? Eén klik per stap langs de lijnen. Het beeld hangt
 * alleen af van het kliknummer, dus terug en direct springen geeft hetzelfde beeld.
 * Klik 0: de hele graaf. 1: Sam. 2: zijn vrienden. 3: hun boeken. 4: wat Sam al las valt af.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)
const stageB = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => stageB.value < 700)
const BREED = computed(() => (smal.value ? 435 : 710))
const RM = computed(() => (smal.value ? 28 : 34))
const BW = computed(() => (smal.value ? 132 : 160))

const NAMEN = ['Lotte', 'Milan', 'Yara', 'Noor', 'Sam', 'Daan']
const BOEKNAMEN = ['Code en koffie', 'Sterrenkijken', 'Het stille meer']
const mensen = computed(() => Object.fromEntries(NAMEN.map((n, i) => [n, { x: smal.value ? 35 + i * 73 : 70 + i * 110, y: 120 }])) as Record<string, { x: number; y: number }>)
const boeken = computed(() => {
  const xs = smal.value ? [68, 217, 367] : [250, 440, 640]
  return Object.fromEntries(BOEKNAMEN.map((n, i) => [n, { x: xs[i], y: 270 }])) as Record<string, { x: number; y: number }>
})
const vriendLijnen: [string, string][] = [
  ['Sam', 'Noor'], ['Sam', 'Daan'], ['Noor', 'Yara'],
  ['Daan', 'Milan'], ['Yara', 'Milan'], ['Milan', 'Lotte'],
]
const leesLijnen: [string, string][] = [
  ['Sam', 'Het stille meer'], ['Daan', 'Het stille meer'],
  ['Noor', 'Code en koffie'], ['Yara', 'Code en koffie'],
  ['Noor', 'Sterrenkijken'], ['Daan', 'Sterrenkijken'], ['Milan', 'Sterrenkijken'],
]
const vriendenVanSam = ['Noor', 'Daan']
const tips = ['Code en koffie', 'Sterrenkijken']

const bijschrift = computed(
  () =>
    [
      'Wie is bevriend met wie, en wie las welk boek?',
      'Begin bij Sam.',
      'Stap 1: langs de vriendenlijnen naar Noor en Daan.',
      'Stap 2: langs de leeslijnen naar hun boeken.',
      'Wat Sam al las, valt af. Dit zijn de tips voor Sam.',
    ][Math.min(klik.value, 4)],
)

function vriendActief(a: string, b: string) {
  return klik.value >= 2 && (a === 'Sam' || b === 'Sam')
}
function leesActief(a: string, b: string) {
  if (klik.value >= 3 && vriendenVanSam.includes(a)) return true
  return klik.value >= 4 && a === 'Sam' && b === 'Het stille meer'
}
function mensStijl(naam: string) {
  if (naam === 'Sam' && klik.value >= 1) return 'is-sam'
  if (vriendenVanSam.includes(naam) && klik.value >= 2) return 'is-vriend'
  return ''
}
function boekStijl(naam: string) {
  if (klik.value >= 4) return tips.includes(naam) ? 'is-tip' : 'is-af'
  if (klik.value >= 3) return 'is-bereikt'
  return ''
}
function boog(a: string, b: string) {
  const p = mensen.value[a]
  const q = mensen.value[b]
  if (Math.abs(p.x - q.x) > (smal.value ? 100 : 150)) {
    const mx = (p.x + q.x) / 2
    return `M${p.x} ${p.y} Q${mx} -10 ${q.x} ${q.y}`
  }
  return `M${p.x} ${p.y} L${q.x} ${q.y}`
}
</script>

<template>
  <div class="vp">
    <svg :viewBox="`0 0 ${BREED} 330`" class="vp-svg" role="img" aria-label="Graaf van lezers en boeken">
      <path
        v-for="[a, b] in vriendLijnen"
        :key="a + b"
        :d="boog(a, b)"
        class="vp-lijn"
        :class="{ 'is-actief': vriendActief(a, b) }"
      />
      <line
        v-for="[a, b] in leesLijnen"
        :key="a + b"
        :x1="mensen[a].x" :y1="mensen[a].y + RM - 6"
        :x2="boeken[b].x" :y2="boeken[b].y - 22"
        class="vp-lees"
        :class="{ 'is-actief': leesActief(a, b) }"
      />
      <g v-for="(p, naam) in mensen" :key="naam" :class="mensStijl(naam)">
        <circle :cx="p.x" :cy="p.y" :r="RM" class="vp-mens" />
        <text :x="p.x" :y="p.y + 6" class="vp-naam">{{ naam }}</text>
      </g>
      <g v-for="(p, naam) in boeken" :key="naam" :class="boekStijl(naam)">
        <rect :x="p.x - BW / 2" :y="p.y - 22" :width="BW" height="44" rx="8" class="vp-boek" />
        <text :x="p.x" :y="p.y + 6" class="vp-naam">{{ naam }}</text>
      </g>
    </svg>
    <p class="vp-bijschrift">{{ bijschrift }}</p>
  </div>
</template>

<style>
.vp { margin-top: 4px; }
.vp-svg { width: 100%; max-height: 330px; display: block; }
.vp-lijn { fill: none; stroke: var(--c-muted); stroke-width: 2; transition: all 0.3s ease; }
.vp-lees { stroke: var(--c-muted); stroke-width: 2; stroke-dasharray: 6 6; transition: all 0.3s ease; }
.vp-lijn.is-actief { stroke: var(--c-forest); stroke-width: 6; opacity: 1; }
.vp-lees.is-actief { stroke: var(--c-forest); stroke-width: 5; opacity: 1; }
.vp-mens { fill: var(--c-cream); stroke: var(--c-forest); stroke-width: 3; transition: fill 0.3s ease; }
.vp-boek { fill: var(--c-cream); stroke: var(--c-forest); stroke-width: 3; transition: fill 0.3s ease; }
.vp-naam { font-size: 17px; font-weight: 700; fill: var(--c-ink); text-anchor: middle; }
.is-sam .vp-mens { fill: var(--c-sunflower); }
.is-vriend .vp-mens { fill: var(--c-sage); }
.is-bereikt .vp-boek { fill: var(--c-sage); }
.is-tip .vp-boek { fill: var(--c-sunflower); }
.is-af .vp-naam { fill: var(--c-muted); font-weight: 400; }
.is-af .vp-mens, .is-af .vp-boek { stroke: var(--c-muted); stroke-dasharray: 5 4; }
.vp-bijschrift {
  margin: 8px 0 0;
  font-size: var(--t-body);
  font-weight: 700;
  color: var(--c-forest);
  min-height: 1.4em;
}
@container dia (max-width: 700px) {
  .vp-naam { font-size: 16px; }
}
</style>
