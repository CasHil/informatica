<script setup lang="ts">
/**
 * Een zoekboom in volgorde doorlopen (in-order): eerst alles links van een knoop, dan de knoop zelf,
 * dan alles rechts. Een wijzer loopt door de boom, bezochte knopen lichten op en komen onderaan in
 * een lijst, en die lijst blijkt gesorteerd. Eén klik is één stap. Het beeld hangt alleen af van het
 * kliknummer.
 *
 *   <BoomLoop />        zet `clicks: 15` op de slide (met de standaardboom van acht getallen)
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ invoeg?: number[]; at?: number }>(), {
  invoeg: () => [40, 20, 60, 10, 30, 50, 70, 45],
  at: 1,
})
const { $clicks } = useSlideContext()

interface Knoop { w: number; l: Knoop | null; r: Knoop | null; diep: number; pos: number }
function voegIn(wortel: Knoop, nieuw: Knoop) {
  let k = wortel
  for (;;) {
    const kant = nieuw.w < k.w ? 'l' : 'r'
    const verder = k[kant]
    if (!verder) { k[kant] = nieuw; return }
    k = verder
  }
}

const boom = computed(() => {
  const [wortel, ...rest] = [...new Set(props.invoeg)].map((w): Knoop => ({ w, l: null, r: null, diep: 0, pos: 0 }))
  for (const k of rest) voegIn(wortel, k)
  const alle: Knoop[] = []
  const loop = (k: Knoop | null, d: number) => {
    if (!k) return
    loop(k.l, d + 1)
    k.diep = d
    k.pos = alle.length
    alle.push(k)
    loop(k.r, d + 1)
  }
  loop(wortel, 0)
  return { wortel, alle }
})

interface Stap { knoop: number; bezocht: number[]; wacht: number[]; tekst: string }
const stappen = computed<Stap[]>(() => {
  const uit: Stap[] = []
  const bezocht: number[] = []
  const pad: number[] = []
  const nu = (w: number, tekst: string) => uit.push({ knoop: w, bezocht: [...bezocht], wacht: [...pad], tekst })
  const w0 = boom.value.wortel.w
  pad.push(w0)
  nu(w0, `Alle getallen zitten in een zoekboom. De wijzer begint bij de wortel, ${w0}. De regel: eerst alles links van een knoop, dan de knoop zelf, dan alles rechts. Daarom gaat hij eerst naar links.`)
  const bezoek = (k: Knoop) => {
    if (k.l) {
      pad.push(k.l.w)
      nu(k.l.w, `Links van ${k.w} staat ${k.l.w}. ${k.w} moet wachten: eerst alles links ervan afwerken.`)
      bezoek(k.l)
    }
    const index = pad.indexOf(k.w)
    if (index >= 0) pad.splice(index, 1)
    bezocht.push(k.w)
    const voorloper = k.l ? `Alles links van ${k.w} is klaar. Nu ${k.w} zelf` : `${k.w} heeft niets meer links van zich, dus ${k.w} is het kleinste getal dat nog niet is opgeschreven. ${k.w}`
    nu(k.w, `${voorloper}: opschrijven. De lijst is nu ${bezocht.join(', ')}.${k.r ? ` Daarna naar rechts.` : ''}`)
    if (k.r) {
      pad.push(k.r.w)
      nu(k.r.w, `Rechts van ${k.w} staat ${k.r.w}. Ook dit stukje werkt de wijzer eerst helemaal af.`)
      bezoek(k.r)
    }
  }
  bezoek(boom.value.wortel)
  const laatste = uit[uit.length - 1]
  laatste.tekst += ` Alles is bezocht: de lijst staat van klein naar groot. Zo geeft een zoekboom zijn getallen gesorteerd terug.`
  return uit
})

const aantal = computed(() => stappen.value.length - 1)
const stap = computed(() => Math.min(aantal.value, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const s = computed(() => stappen.value[stap.value])

// Smal scherm: de tekening is zo breed als het scherm (schaal 1) en de knopen worden smaller (op 960 breed: de oude maten).
const stageBreedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const BREED = computed(() => Math.min(880, stageBreedte.value - 40))
const HOOG = computed(() => Math.max(230, 28 + Math.max(...boom.value.alle.map((k) => k.diep)) * 52 + 28))
const dx = computed(() => BREED.value / boom.value.alle.length)
const straal = computed(() => Math.min(22, Math.floor(dx.value / 2) - 2))
const px = (k: Knoop) => (k.pos + 0.5) * dx.value
const py = (k: Knoop) => 28 + k.diep * 52
const kanten = computed(() => boom.value.alle.flatMap(k => [k.l, k.r].filter(Boolean).map(c => ({ van: k, naar: c as Knoop }))))
const toestand = (k: Knoop) => (k.w === s.value.knoop ? 'is-nu' : s.value.bezocht.includes(k.w) ? 'is-klaar' : s.value.wacht.includes(k.w) ? 'is-wacht' : '')
</script>

<template>
  <div class="bl">
    <svg :viewBox="`0 0 ${BREED} ${HOOG}`" class="bl-svg" :style="{ '--bl-fs': BREED < 880 ? '16px' : '19px' }" role="img" aria-label="Zoekboom die in volgorde wordt doorlopen">
      <line v-for="(e, i) in kanten" :key="i" :x1="px(e.van)" :y1="py(e.van)" :x2="px(e.naar)" :y2="py(e.naar)" class="bl-kant" />
      <g v-for="k in boom.alle" :key="k.w" :class="['bl-knoop', toestand(k)]">
        <circle :cx="px(k)" :cy="py(k)" :r="straal" />
        <text :x="px(k)" :y="py(k) + 6" text-anchor="middle">{{ k.w }}</text>
      </g>
      <g class="bl-wijzer" :style="{ transform: `translate(${px(boom.alle.find(k => k.w === s.knoop)!)}px, ${py(boom.alle.find(k => k.w === s.knoop)!) - 40}px)` }">
        <path d="M -9 -10 L 9 -10 L 0 4 Z" />
      </g>
    </svg>
    <div class="bl-lijst" aria-label="Opgeschreven getallen">
      <span class="bl-label">Lijst:</span>
      <span v-for="w in s.bezocht" :key="w" class="bl-vak">{{ w }}</span>
      <span v-if="s.bezocht.length === 0" class="bl-leeg">nog leeg</span>
    </div>
    <p class="bl-tekst">{{ s.tekst }}</p>
  </div>
</template>

<style scoped>
.bl { width: 100%; max-width: 880px; }
.bl-svg { width: 100%; height: auto; display: block; }
.bl-kant { stroke: color-mix(in srgb, var(--c-ink) 35%, transparent); stroke-width: 2.5; }
.bl-knoop circle { fill: var(--c-cream); stroke: var(--c-ink); stroke-width: 2.5; transition: fill 300ms ease; }
.bl-knoop text { font-size: var(--bl-fs, 19px); font-weight: 800; fill: var(--c-ink); }
.bl-knoop.is-wacht circle { fill: var(--c-sage); stroke-dasharray: 5 4; }
.bl-knoop.is-klaar circle { fill: var(--c-moss); }
.bl-knoop.is-klaar text { fill: var(--c-cream); }
.bl-knoop.is-nu circle { fill: var(--c-sunflower); stroke: #d62828; stroke-width: 4; }
.bl-wijzer { fill: #d62828; transition: transform 600ms cubic-bezier(0.32, 0.72, 0, 1); }
.bl-lijst { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; min-height: 44px; margin-top: 4px; }
.bl-label { font-weight: 800; font-size: 18px; margin-right: 4px; }
.bl-vak { min-width: 44px; height: 40px; padding: 0 6px; box-sizing: border-box; display: inline-flex; align-items: center; justify-content: center; border-radius: 8px; background: var(--c-moss); color: var(--c-cream); font-weight: 800; font-size: 18px; }
.bl-leeg { color: var(--c-muted); font-style: italic; font-size: 16px; }
.bl-tekst { margin: 8px 0 0; font-size: 19px; line-height: 1.4; min-height: 4.2em; }
@media (prefers-reduced-motion: reduce) { .bl-wijzer, .bl-knoop circle { transition: none; } }
@media (max-width: 640px) { .bl-tekst { font-size: 17px; } }
</style>
