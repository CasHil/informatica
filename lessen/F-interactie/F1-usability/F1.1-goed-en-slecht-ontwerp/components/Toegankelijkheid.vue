<script setup lang="ts">
/**
 * Hetzelfde scherm voor iedereen? Een kaartje met treinen in twee ontwerpen: een slecht (alleen
 * kleur, grijs lettertje, geen zichtbare focus, een knop die niet met het toetsenbord werkt) en
 * een goed. Je bekijkt het zoals iemand met rood-, groen- of blauwblindheid (vaste
 * kleurmatrices, een benadering), met weinig contrast, of met alleen een toetsenbord (de
 * knop "Druk op Tab" loopt de bedienbare onderdelen af). De tekst eronder noemt de getallen:
 * welke kleur rood en groen worden, de contrastverhouding van het lettertje en wat er bereikbaar is.
 *
 *   <Toegankelijkheid />        geen klikken nodig
 */
import { computed, ref, watch, useId } from 'vue'

const filterId = `tg-${useId()}`

type Ontwerp = 'slecht' | 'goed'
type Modus = 'normaal' | 'rood' | 'groen' | 'blauw' | 'contrast' | 'toets'
const ontwerp = ref<Ontwerp>('slecht')
const modus = ref<Modus>('normaal')

const MODI: { id: Modus; naam: string }[] = [
  { id: 'normaal', naam: 'Zoals jij het ziet' },
  { id: 'rood', naam: 'Roodblind' },
  { id: 'groen', naam: 'Groenblind' },
  { id: 'blauw', naam: 'Blauwblind' },
  { id: 'contrast', naam: 'Weinig contrast' },
  { id: 'toets', naam: 'Alleen toetsenbord' },
]

// Colour-blindness matrices (Machado e.a., ernst 1,0), applied to sRGB values: an approximation.
const MATRIX: Partial<Record<Modus, number[]>> = {
  rood: [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998],
  groen: [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.04294, 0.968881],
  blauw: [1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733, 0.691367, 0.3039],
}
const CONTRAST = 0.4

const hex = (c: string): number[] => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16))
const naarHex = (r: number[]) => '#' + r.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('')
function zie(c: string, m: Modus): string {
  const rgb = hex(c)
  const mat = MATRIX[m]
  if (mat) return naarHex([0, 1, 2].map((i) => mat[i * 3] * rgb[0] + mat[i * 3 + 1] * rgb[1] + mat[i * 3 + 2] * rgb[2]))
  if (m === 'contrast') return naarHex(rgb.map((v) => ((v / 255 - 0.5) * CONTRAST + 0.5) * 255))
  return c
}
const lum = (c: string) => {
  const [r, g, b] = hex(c).map((v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4 })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const verhouding = (a: string, b: string) => { const [hi, lo] = [lum(a), lum(b)].toSorted((x, y) => y - x); return (hi + 0.05) / (lo + 0.05) }
const afstand = (a: string, b: string) => { const x = hex(a), y = hex(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]) }
const nl1 = (v: number) => v.toFixed(1).replace('.', ',')

const GROEN = '#2e9e44'
const ROOD = '#d62828'
const WIT = '#ffffff'
const KLEIN = computed(() => (ontwerp.value === 'slecht' ? '#b9b9b9' : '#4a4a4a'))

// Keyboard: which parts can you reach with Tab, in what order?
const ONDERDELEN = computed(() => [
  { id: 'r1', naam: 'trein van 08:12', bereikbaar: true },
  { id: 'r2', naam: 'trein van 08:27', bereikbaar: true },
  { id: 'boek', naam: '„Boek reis”', bereikbaar: true },
  { id: 'annuleer', naam: '„Annuleer”', bereikbaar: ontwerp.value === 'goed' },
])
const bereikbaar = computed(() => ONDERDELEN.value.filter((o) => o.bereikbaar))
const focus = ref(-1)
const tab = () => { focus.value = (focus.value + 1) % bereikbaar.value.length }
const focusId = computed(() => (modus.value === 'toets' && focus.value >= 0 ? bereikbaar.value[focus.value]?.id : null))
watch([ontwerp, modus], () => { focus.value = -1 })

const filter = computed(() => (MATRIX[modus.value] ? `url(#${filterId}-${modus.value})` : modus.value === 'contrast' ? `contrast(${CONTRAST})` : 'none'))

function zegNormaal(slecht: boolean) {
  return slecht
    ? 'Een gewoon scherm, zoals jij het ziet: groen is op tijd, rood is vertraagd, onderaan staat een klein grijs lettertje. Kies hierboven een andere manier van kijken en zie wat er van het scherm overblijft.'
    : 'Hetzelfde scherm, maar nu staat bij elke trein ook een woord en een symbool, de tekst is donker en er is een duidelijke rand om wat je aanklikt. Kijk of dit ontwerp tegen alle manieren van kijken kan.'
}

const BLINDHEID = { rood: 'roodblindheid', groen: 'groenblindheid', blauw: 'blauwblindheid' }
function zegKleurenblind(m: keyof typeof BLINDHEID, slecht: boolean) {
  const g = zie(GROEN, m), r = zie(ROOD, m)
  const voor = Math.round(afstand(GROEN, ROOD)), na = Math.round(afstand(g, r))
  const stuk = `Bij ${BLINDHEID[m]} wordt het groen van de eerste trein ${g} en het rood van de tweede ${r}. Het verschil tussen die twee kleuren (de afstand tussen hun RGB-waarden) is van ${voor} gegaan naar ${na}. `
  if (!slecht) return stuk + 'Dat maakt hier niet uit: de woorden „op tijd” en „vertraagd” en de symbolen ✓ en ▲ zeggen het ook. Kleur is een extra, geen enige aanwijzing.'
  if (m === 'blauw') return stuk + 'Blauwblindheid raakt vooral blauw en geel, dus rood en groen blijven goed uit elkaar te houden. Een ontwerp dat alleen op kleur steunt, laat toch een andere groep in de steek: kijk ook bij roodblind en groenblind.'
  return stuk + 'Het verschil is flink gekrompen: de twee bolletjes lijken sterk op elkaar. Wie alleen op de kleur let, ziet bijna niet welke trein vertraagd is, en welke knop welke is.'
}

function zegContrast(slecht: boolean) {
  const kleur = KLEIN.value
  const voor = verhouding(kleur, WIT)
  const na = verhouding(zie(kleur, 'contrast'), zie(WIT, 'contrast'))
  const slot = slecht
    ? ' Dit lettertje was al te zwak en verdwijnt nu bijna.'
    : ' Dit lettertje was ruim genoeg, maar zakt hier onder de grens. Begin dus met veel contrast.'
  return `Zo ziet iemand het scherm met weinig contrast, bijvoorbeeld in fel zonlicht. Het kleine lettertje had een contrastverhouding van ${nl1(voor)} : 1 en heeft er nu ${nl1(na)} : 1. Voor leesbare tekst is minstens 4,5 : 1 nodig.${slot}`
}

function zegToetsenbord(slecht: boolean) {
  const n = bereikbaar.value.length
  const huidig = focus.value >= 0 ? bereikbaar.value[focus.value] : null
  const basis = slecht
    ? `Zonder muis kun je alleen met Tab van onderdeel naar onderdeel. Hier zijn maar ${n} van de ${ONDERDELEN.value.length} onderdelen bereikbaar: „Annuleer” is niet met het toetsenbord te bedienen.`
    : `Zonder muis kom je met Tab langs alle ${n} onderdelen, in een logische volgorde, en je ziet steeds waar je bent.`
  if (!huidig) return `${basis} Druk een paar keer op „Druk op Tab”.`
  return `${basis} Je zit nu op ${huidig.naam}, onderdeel ${focus.value + 1} van ${n}.${slecht ? ' Je ziet dat nergens: er staat geen rand omheen, dus je weet niet waar je bent.' : ' De dikke rand laat zien waar je bent.'}`
}

const tekst = computed(() => {
  const slecht = ontwerp.value === 'slecht'
  switch (modus.value) {
    case 'normaal': return zegNormaal(slecht)
    case 'contrast': return zegContrast(slecht)
    case 'toets': return zegToetsenbord(slecht)
    default: return zegKleurenblind(modus.value, slecht)
  }
})
</script>

<template>
  <div class="tg">
    <svg width="0" height="0" style="position: absolute" aria-hidden="true" focusable="false">
      <filter v-for="(m, k) in MATRIX" :id="`${filterId}-${k}`" :key="k" color-interpolation-filters="sRGB">
        <feColorMatrix type="matrix" :values="`${m![0]} ${m![1]} ${m![2]} 0 0  ${m![3]} ${m![4]} ${m![5]} 0 0  ${m![6]} ${m![7]} ${m![8]} 0 0  0 0 0 1 0`" />
      </filter>
    </svg>

    <div class="tg-keuze" role="group" aria-label="Ontwerp">
      <span>Ontwerp</span>
      <button type="button" :class="{ 'is-aan': ontwerp === 'slecht' }" :aria-pressed="ontwerp === 'slecht'" @click.stop="ontwerp = 'slecht'">Slecht</button>
      <button type="button" :class="{ 'is-aan': ontwerp === 'goed' }" :aria-pressed="ontwerp === 'goed'" @click.stop="ontwerp = 'goed'">Goed</button>
    </div>
    <div class="tg-keuze" role="group" aria-label="Zo kijk je">
      <span>Zo kijk je</span>
      <button v-for="m in MODI" :key="m.id" type="button" :class="{ 'is-aan': modus === m.id }" :aria-pressed="modus === m.id" @click.stop="modus = m.id">{{ m.naam }}</button>
    </div>

    <!-- data-bewust-slecht: het slechte ontwerp en de nagebootste beperkingen zijn met opzet slecht leesbaar; scripts/contrast.js slaat ze over. -->
    <div class="tg-scherm" :style="{ filter }" :class="{ 'is-goed': ontwerp === 'goed' }" :data-bewust-slecht="ontwerp === 'slecht' || modus !== 'normaal' ? '' : undefined">
      <h4>Jouw treinen vandaag</h4>
      <div class="tg-rij" :class="{ 'is-focus': focusId === 'r1' }">
        <span class="tg-punt" :style="{ background: GROEN }" />
        <span class="tg-rijtekst">08:12 Utrecht → Zwolle</span>
        <span v-if="ontwerp === 'goed'" class="tg-status">✓ Op tijd</span>
      </div>
      <div class="tg-rij" :class="{ 'is-focus': focusId === 'r2' }">
        <span class="tg-punt" :style="{ background: ROOD }" />
        <span class="tg-rijtekst">08:27 Utrecht → Almere</span>
        <span v-if="ontwerp === 'goed'" class="tg-status">▲ 12 minuten vertraagd</span>
      </div>
      <div class="tg-knoppen">
        <span class="tg-knop" :class="{ 'is-focus': focusId === 'boek' }" :style="ontwerp === 'goed' ? { background: 'var(--c-ink)', color: '#fff' } : { background: GROEN, color: WIT }">Boek reis</span>
        <span class="tg-knop" :class="{ 'is-focus': focusId === 'annuleer' }" :style="ontwerp === 'goed' ? { background: '#fff', color: 'var(--c-ink)', border: '2px solid var(--c-ink)' } : { background: ROOD, color: WIT }">Annuleer</span>
      </div>
      <p class="tg-klein" :style="{ color: KLEIN }">Reistijden onder voorbehoud.</p>
    </div>

    <div v-if="modus === 'toets'" class="tg-toets">
      <button type="button" @click.stop="tab">Druk op Tab</button>
      <span>Volgorde: {{ bereikbaar.map((o, i) => `${i + 1} ${o.naam}`).join(' · ') }}</span>
    </div>
    <p class="tg-tekst">{{ tekst }}</p>
  </div>
</template>

<style scoped>
.tg { width: 100%; max-width: 880px; margin: 0 auto; font-family: var(--f-sans, system-ui, sans-serif); color: var(--c-ink); }
.tg-keuze { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-bottom: 8px; }
.tg-keuze span { font-size: 13px; font-weight: 700; width: 80px; }
.tg-keuze button, .tg-toets button { font: inherit; font-size: 14px; font-weight: 700; padding: 4px 12px; border-radius: 999px; border: 1px solid color-mix(in srgb, var(--c-ink) 30%, transparent); background: transparent; color: inherit; cursor: pointer; }
.tg-keuze button.is-aan { background: var(--c-forest); color: var(--c-cream); border-color: var(--c-forest); }
.tg-scherm { background: #fff; color: var(--c-ink); border: 1px solid color-mix(in srgb, var(--c-ink) 25%, transparent); border-radius: 12px; padding: 14px 18px; max-width: 520px; margin: 12px auto 0; }
.tg-scherm h4 { margin: 0 0 8px; font-size: 18px; }
.tg-rij { display: flex; align-items: center; gap: 10px; padding: 8px 6px; border-bottom: 1px solid #eee; font-size: 16px; border-radius: 6px; }
.tg-punt { width: 16px; height: 16px; border-radius: 50%; flex: none; }
.tg-rijtekst { flex: 1; }
.tg-status { font-weight: 700; font-size: 14px; }
.tg-knoppen { display: flex; gap: 10px; margin-top: 12px; flex-wrap: wrap; }
.tg-knop { padding: 8px 16px; border-radius: 8px; font-weight: 700; font-size: 16px; box-sizing: border-box; }
.tg-klein { margin: 12px 0 0; font-size: 13px; }
.is-goed .tg-rij.is-focus, .is-goed .tg-knop.is-focus { outline: 4px solid #d62828; outline-offset: 2px; }
.tg-toets { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; max-width: 520px; margin: 10px auto 0; font-size: 14px; }
.tg-toets button { background: var(--c-forest); color: var(--c-cream); }
.tg-tekst { margin: 12px auto 0; max-width: 640px; font-size: 16px; line-height: 1.45; min-height: 5.8em; }
@container dia (max-width: 700px) {
  .tg-keuze span { font-size: 16px; width: 100%; }
  .tg-keuze button, .tg-toets button { font-size: 16px; min-height: 36px; padding: 4px 14px; }
  .tg-klein { font-size: 16px; }
  .tg-status { font-size: 16px; }
  .tg-toets { font-size: 16px; }
  .tg-rij { flex-wrap: wrap; }
  .tg-tekst { font-size: 17px; }
}
</style>
