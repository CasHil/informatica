<script setup lang="ts">
/**
 * Binaire escaperoom in 3D: je zit opgesloten in een computerlokaal en opent de deur door het
 * lokaalnummer met vijf schakelaars in bits te zetten. Elke keer een ander lokaal, zodat je het
 * antwoord niet kunt overnemen; met ?lokaal=22 in het adres krijgt de hele klas hetzelfde.
 *
 * Every spot you can choose is a real button on top of the picture, so touch, mouse, keyboard
 * and screen readers all play the same game. The rules are in escaperoom-slot.ts, the room in
 * escaperoom-kamer.ts, the camera in escaperoom-beeld.ts.
 */
import { computed, inject, nextTick, onBeforeUnmount, onMounted, reactive, ref, shallowRef, watch, type Ref } from 'vue'
import { Beeld, PLEK_NAMEN, type Plek, type Vak, type Vakken, type Zicht } from './escaperoom-beeld'
import { alsSom, alsTekst, hints, kiesLokaal, naarBits, naarGetal, probeer } from './escaperoom-slot'

const tempo = inject<Ref<number>>(Symbol.for('vis-snelheid'), ref(1))
const stage = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const breed = computed(() => Math.min(880, Math.max(280, stage.value - 40)))
const hoog = computed(() => (breed.value > 700 ? 480 : 500))

const NAAM: Record<Plek, string> = { bord: 'Schoolbord', briefje: 'Briefje', slot: 'Deur met slot', nummer: 'Bordje' }
const gevraagd = Number(new URLSearchParams(typeof location === 'undefined' ? '' : location.search).get('lokaal') ?? Number.NaN)
const lokaal = ref(kiesLokaal(Math.random(), gevraagd))
const bits = reactive([false, false, false, false, false])
const zicht = ref<Zicht>('kamer')
const klaar = ref(false)
const pogingen = ref(0)
const hint = ref(0)
const melding = ref('')
const vakken = shallowRef<Vakken>()
const doek = ref<HTMLDivElement>()
const mislukt = ref(false)
let beeld: Beeld | undefined

const VERHAAL: Record<Zicht, string> = {
  kamer: 'De deur van het computerlokaal is in het slot gevallen. Sleep om rond te kijken en kies een stip.',
  briefje: '‘Deur in het slot gevallen? Zet het nummer van dit lokaal in bits. Aan is 1, uit is 0. De conciërge.’',
  bord: 'Vijf kaarten met stippen. Elke kaart is twee keer zoveel waard als de kaart rechts ervan.',
  nummer: '',
  slot: 'Vijf schakelaars en een hendel. Zet de schakelaars goed en trek aan de hendel.',
  buiten: '',
}
const tekst = computed(() => melding.value || (zicht.value === 'nummer' ? `Dit is lokaal ${lokaal.value}.` : VERHAAL[zicht.value]))
const uitslag = computed(() => `${pogingen.value === 1 ? 'In één keer goed' : `${pogingen.value} pogingen`}, ${['zonder hints', 'met 1 hint'][hint.value] ?? `met ${hint.value} hints`}.`)

// The button you pressed disappears, so with the keyboard the focus moves on to the next one.
const kader = ref<HTMLElement>()
const terugKnop = ref<HTMLButtonElement>()
async function volgFocus(e: MouseEvent, kies: () => HTMLElement | null | undefined) {
  if (e.detail !== 0) return
  await nextTick()
  kies()?.focus({ preventScroll: true })
}
function ga(naar: Zicht) { zicht.value = naar; melding.value = ''; beeld?.ga(naar) }
function open(p: Plek, e: MouseEvent) { ga(p); volgFocus(e, () => (p === 'slot' ? kader.value?.querySelector<HTMLElement>('.er3-knop') : terugKnop.value)) }
function terug(e: MouseEvent) { const van = zicht.value; ga('kamer'); volgFocus(e, () => kader.value?.querySelector<HTMLElement>(`.is-${van}`)) }
function schakel(i: number) { bits[i] = !bits[i]; melding.value = ''; beeld?.zetSchakelaar(i, bits[i]) }
function trek(e: MouseEvent) {
  if (klaar.value) return
  const oordeel = probeer(bits, lokaal.value)
  pogingen.value += 1
  melding.value = oordeel.tekst
  beeld?.trekHendel()
  beeld?.toon(oordeel.open ? 'Open' : String(naarGetal(bits)))
  if (!oordeel.open) return
  klaar.value = true
  beeld?.zetDeur(true)
  zicht.value = 'buiten'
  beeld?.ga('buiten')
  volgFocus(e, () => kader.value?.querySelector<HTMLElement>('.er3-klaar button'))
}
function geefHint() {
  const lijst = hints(lokaal.value)
  melding.value = lijst[Math.min(hint.value, lijst.length - 1)]
  hint.value = Math.min(hint.value + 1, lijst.length)
}
function opnieuw(e: MouseEvent) {
  lokaal.value = kiesLokaal(Math.random(), undefined, lokaal.value)
  bits.forEach((aan, i) => { if (aan) schakel(i) })
  klaar.value = false
  pogingen.value = 0
  hint.value = 0
  beeld?.zetLokaal(lokaal.value)
  beeld?.toon('?')
  beeld?.zetDeur(false)
  ga('kamer')
  volgFocus(e, () => kader.value?.querySelector<HTMLElement>('.is-briefje'))
}

const inBeeld = (v: Vak) => v.links + v.breed / 2 > 0 && v.links + v.breed / 2 < breed.value
/** De plek van een knop boven het beeld: minstens 44 pixels, en nooit half buiten beeld. */
function stijl(v?: Vak) {
  if (!v) return { display: 'none' }
  const b = Math.max(44, v.breed)
  const h = Math.max(44, v.hoog)
  const links = v.links - (b - v.breed) / 2
  const van = inBeeld(v) ? Math.max(0, links) : links
  const tot = inBeeld(v) ? Math.min(breed.value, links + b) : links + b
  return { left: `${van}px`, top: `${v.boven - (h - v.hoog) / 2}px`, width: `${tot - van}px`, height: `${h}px` }
}

// Dragging looks around; up and down stays free for scrolling the page.
let sleepX: number | undefined
let gesleept = 0
const neer = (e: PointerEvent) => { sleepX = e.clientX; gesleept = 0 }
const beweeg = (e: PointerEvent) => {
  if (sleepX === undefined || !doek.value) return
  const dx = ((e.clientX - sleepX) * breed.value) / doek.value.getBoundingClientRect().width
  sleepX = e.clientX
  gesleept += Math.abs(dx)
  beeld?.sleep(dx)
}
const los = () => { sleepX = undefined }
// A drag that ends on a button is not a choice.
const geenKlik = (e: MouseEvent) => { if (gesleept > 8 && e.detail !== 0) { e.stopPropagation(); e.preventDefault() } gesleept = 0 }
const focus = (e: FocusEvent, p: Plek) => { if (e.target instanceof HTMLElement && e.target.matches(':focus-visible')) beeld?.kijkNaar(p) }

let weg = false
onMounted(async () => {
  // The signs are drawn once, so the fonts have to be there first.
  await Promise.allSettled(['800 40px "Gabarito Variable"', '700 40px "Gabarito Variable"'].map((f) => document.fonts.load(f)))
  if (weg || !doek.value) return
  try {
    beeld = new Beeld(doek.value, lokaal.value, matchMedia('(prefers-reduced-motion: reduce)').matches, (v) => { vakken.value = v })
  } catch { mislukt.value = true; return }
  beeld.tempo = tempo.value
  beeld.maat(breed.value, hoog.value)
  window.addEventListener('pointermove', beweeg)
  window.addEventListener('pointerup', los)
  window.addEventListener('pointercancel', los)
})
watch([breed, hoog], () => beeld?.maat(breed.value, hoog.value))
watch(tempo, (t) => { if (beeld) beeld.tempo = t })
onBeforeUnmount(() => {
  weg = true
  window.removeEventListener('pointermove', beweeg)
  window.removeEventListener('pointerup', los)
  window.removeEventListener('pointercancel', los)
  beeld?.weg()
})
</script>

<template>
  <div ref="kader" class="er3" :style="{ width: `${breed}px` }">
    <div ref="doek" class="er3-doek" :class="{ 'is-kamer': zicht === 'kamer' }" :style="{ height: `${hoog}px` }" @pointerdown="neer" @click.capture="geenKlik">
      <p v-if="mislukt" class="er3-fout">Je browser kan dit 3D-beeld niet tonen.</p>
      <template v-if="zicht === 'kamer'">
        <button v-for="p in PLEK_NAMEN" :key="p" type="button" class="er3-plek" :class="`is-${p}`" :style="stijl(vakken?.plekken[p])" :aria-label="NAAM[p]" @focus="focus($event, p)" @click.stop="open(p, $event)"><i /></button>
      </template>
      <template v-if="zicht === 'slot'">
        <button v-for="(aan, i) in bits" :key="i" type="button" class="er3-knop" :style="stijl(vakken?.knoppen[i])" :aria-label="`Schakelaar ${i + 1}`" :aria-pressed="aan" @click.stop="schakel(i)" />
        <button type="button" class="er3-knop" :style="stijl(vakken?.knoppen[5])" aria-label="Hendel" @click.stop="trek" />
      </template>
      <div v-if="klaar" class="er3-klaar">
        <h3>Je bent eruit!</h3>
        <p><b>{{ lokaal }}</b> is <b>{{ alsTekst(naarBits(lokaal)) }}</b>, want {{ alsSom(lokaal) }} = {{ lokaal }}.</p>
        <p>{{ uitslag }}</p>
        <button type="button" class="les-knop" @click.stop="opnieuw">Ander lokaal</button>
      </div>
    </div>
    <div class="er3-onder">
      <p class="er3-tekst" aria-live="polite">{{ tekst }}</p>
      <div class="er3-acties" :class="{ 'is-weg': klaar }">
        <button ref="terugKnop" type="button" class="les-knop is-stil" :class="{ 'is-weg': zicht === 'kamer' }" @click.stop="terug">Terug</button>
        <button type="button" class="les-knop is-stil" @click.stop="geefHint">Hint</button>
      </div>
    </div>
  </div>
</template>

<style>
.er3-doek { position: relative; overflow: hidden; overflow: clip; border-radius: var(--r-sm); background: #04191d; user-select: none; -webkit-user-select: none; touch-action: pan-y; }
.er3-doek.is-kamer { cursor: grab; }
.er3-doek.is-kamer:active { cursor: grabbing; }
.er3-doek canvas { display: block; }
.er3-fout { position: absolute; inset: 0; display: grid; place-items: center; margin: 0; }
.slidev-layout p.er3-fout { color: var(--c-cream); }
.er3-plek, .er3-knop { position: absolute; padding: 0; border: 0; border-radius: 12px; background: none; cursor: pointer; touch-action: pan-y; -webkit-tap-highlight-color: transparent; }
.er3-plek { cursor: inherit; }
/* The dot sits under the thing it belongs to, so it never covers what you have to read. */
.er3-plek i { position: absolute; left: calc(50% - 8px); bottom: -10px; }
.er3-plek.is-nummer i { bottom: -20px; }
.er3-plek.is-slot i { left: calc(75% - 8px); bottom: 34%; }
.er3-plek i { width: 16px; height: 16px; border-radius: 50%; background: var(--c-cream); box-shadow: 0 0 0 3px var(--c-ink), 0 0 0 7px color-mix(in srgb, var(--c-cream) 75%, transparent); cursor: pointer; transition: transform 200ms cubic-bezier(0.32, 0.72, 0, 1); }
@media (hover: hover) { .er3-plek:hover i { transform: scale(1.3); } .er3-knop:hover { background: color-mix(in srgb, var(--c-cream) 12%, transparent); } }
.er3-plek:focus-visible, .er3-knop:focus-visible { outline: 3px solid var(--c-lijn); outline-offset: -3px; }
.er3-klaar { position: absolute; left: 50%; bottom: 24px; width: min(420px, calc(100% - 32px)); box-sizing: border-box; transform: translateX(-50%); padding: 20px 24px; border-radius: 20px; background: var(--c-ink); text-align: center; animation: er3-op 500ms cubic-bezier(0.32, 0.72, 0, 1) 1500ms both; }
.slidev-layout .er3-klaar h3 { margin: 0 0 6px; font-size: 32px; line-height: 1.1; color: var(--c-sunflower); }
.slidev-layout .er3-klaar p { margin: 0 0 6px; font-size: 20px; line-height: 1.35; color: var(--c-cream); }
.slidev-layout .er3-klaar b { color: var(--c-cream); }
.er3-klaar .les-knop { margin-top: 8px; background: var(--c-sunflower); color: var(--c-ink); }
@keyframes er3-op { from { opacity: 0; transform: translate(-50%, 16px); } }
@media (prefers-reduced-motion: reduce) { .er3-klaar { animation: none; } }
.er3-onder { display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 64px; margin-top: 12px; }
.slidev-layout p.er3-tekst { flex: 1; margin: 0; font-size: 21px; line-height: 1.35; }
.er3-acties { display: flex; gap: 10px; }
.er3-acties.is-weg, .er3-acties .is-weg { visibility: hidden; }
@container dia (max-width: 700px) {
  .er3-onder { flex-direction: column; align-items: stretch; gap: 12px; }
  .slidev-layout p.er3-tekst { flex: none; min-height: 81px; font-size: 20px; }
  .er3-acties { justify-content: flex-end; }
}
</style>
