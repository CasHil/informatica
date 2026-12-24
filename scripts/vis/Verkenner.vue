<script setup lang="ts">
/**
 * The explorer around one lesson visualisation: the component on a slide-sized stage that
 * scales to the page, step controls when the visualisation moves in steps (the slide's
 * clicks), a caption per step, a speed control, and the settings a student may change
 * ("Probeer zelf").
 */
import { computed, defineComponent, nextTick, onBeforeUnmount, onMounted, provide, reactive, ref, watch, type Component } from 'vue'
import { KLIK } from './slidev-client'

interface Instelling { label?: string; uitleg?: string; min?: number; max?: number; stap?: number; opties?: (string | number)[] }
const props = defineProps<{
  comp: Component
  attrs?: (clicks: number) => Record<string, unknown>
  /** Class of the <div> the slide wraps the component in (lesson styles hang on it). */
  klasse?: string
  data: { id: string; stappen?: number; stappenMax?: number; instellingen?: Record<string, Instelling>; onderschriften?: string[] }
}>()

const BREED = 960
const klik = ref(0)
provide(KLIK, klik)
// Gives a copy of the component its own step counter (the hidden measuring stage below).
const KlikBron = defineComponent({
  props: { klik: { type: Number, required: true } },
  setup(p, { slots }) { provide(KLIK, computed(() => p.klik)); return () => slots.default?.() },
})

// ---------- speed ----------
// One factor for everything that moves: CSS transitions and animations on the stage (through the
// Web Animations API), "Speel af", and components that keep time themselves (useSnelheid).
const SNELHEDEN = [0.25, 0.5, 1, 2]
const snelheid = ref(1)
provide(Symbol.for('vis-snelheid'), snelheid)
const tekstSnelheid = (s: number) => (s === 0.25 ? '¼×' : s === 0.5 ? '½×' : `${s}×`)
const snelheidKeuze = computed({ get: () => String(snelheid.value), set: (v: string) => { snelheid.value = Number(v) } })
function zetTempo(el: Element | null | undefined) {
  for (const a of el?.getAnimations?.({ subtree: true }) ?? []) a.playbackRate = snelheid.value
}
function opAnimatie(e: Event) {
  if (!(e.target instanceof Element)) return
  for (const a of e.target.getAnimations?.() ?? []) a.playbackRate = snelheid.value
}

// ---------- settings ----------
const basis = (k: number) => (props.attrs ? props.attrs(k) : {})
function standaard(naam: string): unknown {
  const uitDia = basis(0)[naam]
  if (uitDia !== undefined) return uitDia
  const { props: opties } = props.comp as { props?: Record<string, { type?: unknown; default?: unknown } | null> }
  const p = opties?.[naam]
  const d = p && typeof p === 'object' ? p.default : undefined
  return typeof d === 'function' && p?.type !== Function ? d() : d
}
const instellingen = Object.entries(props.data.instellingen ?? {})
const soort = (w: unknown) => (Array.isArray(w) ? 'lijst' : typeof w === 'boolean' ? 'aan' : typeof w === 'number' ? 'getal' : 'tekst')
const velden = instellingen.map(([naam, i]) => {
  const w = standaard(naam)
  return { naam, i, soort: i.opties ? 'keuze' : soort(w), begin: w, getallen: Array.isArray(w) && w.every((x) => typeof x === 'number') }
})
const toon = (v: (typeof velden)[number], w: unknown) => (v.soort === 'lijst' ? (w as unknown[]).join(', ') : w)
const invoer = reactive<Record<string, unknown>>(Object.fromEntries(velden.map((v) => [v.naam, toon(v, v.begin)])))
const fouten = reactive<Record<string, string>>({})
const eigen = reactive<Record<string, unknown>>({})
const sleutel = ref(0)
const veranderd = computed(() => Object.keys(eigen).length > 0)

type Veld = (typeof velden)[number]
type Uitkomst = { waarde: unknown } | { fout: string }

function leesGetal(ruw: string, { min, max }: Instelling): Uitkomst {
  const w = Number(ruw.replace(',', '.'))
  if (!Number.isFinite(w)) return { fout: 'Vul een getal in.' }
  if (min !== undefined && w < min) return { fout: `Kies minstens ${min}.` }
  if (max !== undefined && w > max) return { fout: `Kies hoogstens ${max}.` }
  return { waarde: w }
}
const splits = (ruw: string, scheiding: RegExp) => ruw.split(scheiding).map((s) => s.trim()).filter(Boolean)
function leesLijst(ruw: string, { i, getallen }: Veld): Uitkomst {
  const waarde = getallen
    ? splits(ruw, /[,;]\s*|\s+(?=\S)/).map((s) => Number(s.replace(',', '.')))
    : splits(ruw, /\s*[,;\n]\s*/)
  if (waarde.some((x) => typeof x === 'number' && !Number.isFinite(x))) return { fout: 'Gebruik alleen getallen, gescheiden door komma\'s.' }
  if (!waarde.length) return { fout: 'De lijst mag niet leeg zijn.' }
  if (i.max !== undefined && waarde.length > i.max) return { fout: `Hoogstens ${i.max} waarden.` }
  return { waarde }
}
function lees(v: Veld): Uitkomst {
  const ruw = invoer[v.naam]
  if (v.soort === 'getal') return leesGetal(String(ruw), v.i)
  if (v.soort === 'lijst') return leesLijst(String(ruw), v)
  if (v.soort === 'keuze') return { waarde: v.i.opties?.find((x) => String(x) === String(ruw)) }
  return { waarde: ruw }
}
function zet(v: Veld) {
  delete fouten[v.naam]
  const uitkomst = lees(v)
  if ('fout' in uitkomst) { fouten[v.naam] = uitkomst.fout; return }
  eigen[v.naam] = uitkomst.waarde
  sleutel.value += 1
  klik.value = 0
}
function terug() {
  for (const v of velden) { invoer[v.naam] = toon(v, v.begin); delete fouten[v.naam]; delete eigen[v.naam] }
  sleutel.value += 1
  klik.value = 0
}
const compProps = computed(() => ({ ...basis(klik.value), ...eigen }))

// ---------- steps ----------
const stappen = computed(() => (veranderd.value ? (props.data.stappenMax ?? props.data.stappen ?? 0) : (props.data.stappen ?? 0)))
const naar = (k: number) => { klik.value = Math.max(0, Math.min(stappen.value, k)) }
const speelt = ref(false)
let timer: ReturnType<typeof setInterval> | undefined
function speel() {
  if (speelt.value) return stop()
  if (klik.value >= stappen.value) klik.value = 0
  speelt.value = true
  timer = setInterval(() => { if (klik.value >= stappen.value) stop(); else klik.value += 1 }, 1800 / snelheid.value)
}
watch(snelheid, () => {
  zetTempo(dia.value)
  if (speelt.value) { clearInterval(timer); speelt.value = false; speel() }
})
function stop() { speelt.value = false; clearInterval(timer) }
// The main button: Start at the beginning, Volgende in between, Opnieuw at the end.
const aanEind = computed(() => klik.value >= stappen.value)
function verder() { stop(); naar(aanEind.value ? 0 : klik.value + 1) }
function toets(e: KeyboardEvent) {
  const doel = e.target as HTMLElement
  if (!stappen.value || doel.closest('input, textarea, select, [contenteditable]') || e.altKey || e.ctrlKey || e.metaKey) return
  if (e.key === 'ArrowRight' || e.key === 'PageDown') { stop(); naar(klik.value + 1); e.preventDefault() }
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { stop(); naar(klik.value - 1); e.preventDefault() }
}

// ---------- stage scale ----------
// Wide screens: the stage is a 960px slide, scaled to the column (as in the deck).
// Narrow screens: the stage gets narrower instead, so the slide text stays readable (about 70% of
// its deck size at least). A component that can't get that narrow makes the stage as wide as it
// needs (measured), and then the whole stage scales down to fit: the page never scrolls sideways.
// Components adapt to the narrow stage with container queries on `dia` (see verkenner.css).
const podium = ref<HTMLElement>()
const dia = ref<HTMLElement>()
const schaal = ref(1)
const breed = ref(BREED)
const smal = ref(false)
const meten = ref(false) // switches transitions off while measuring (class vk-meten)
const LEESBAAR = 0.72 // the scale at which 24px slide text is about 17px on a phone
const MINBREED = 400
const hoogte = ref(400)
// Components whose geometry is computed in script (SVG coordinates, absolute positions) read the
// stage width with inject(Symbol.for('vis-breedte'), ref(960)); in the deck they get the default 960.
provide(Symbol.for('vis-breedte'), breed)
let ro: ResizeObserver | undefined
let vorigeA = 0
let ondergrens = 0 // the widest the content needed so far at this screen width: the stage doesn't jump back between steps
// How wide the content really is: overflowing children show up in scrollWidth (layout px, unscaled).
const nodig = (el: HTMLElement) => el.scrollWidth
function zetBreed(A: number) {
  smal.value = false
  breed.value = BREED
  schaal.value = Math.min(1.25, A / BREED)
}
async function zetSmal(A: number, stil: boolean) {
  smal.value = true
  const doel = Math.max(MINBREED, Math.min(BREED, Math.round(A / LEESBAAR)))
  if (stil) { meten.value = true; await nextTick() }
  const proef = Math.max(doel, ondergrens)
  if (breed.value !== proef) { breed.value = proef; await nextTick() }
  if (!dia.value) return
  ondergrens = Math.min(BREED, Math.max(ondergrens, doel, nodig(dia.value)))
  breed.value = ondergrens
  schaal.value = A / ondergrens
  if (stil) { await nextTick(); requestAnimationFrame(() => { meten.value = false }) }
}
// Measure the content's width. `stil`: on load and when the screen width changes, transitions are
// switched off while measuring (otherwise elements are measured halfway, at their wide desktop
// positions). After a step the measurement waits until the animations are done instead, so a
// step still animates.
async function meet(stil = false) {
  const A = podium.value?.clientWidth
  if (!A || !dia.value) return
  const isNieuweBreedte = A !== vorigeA
  if (isNieuweBreedte) { vorigeA = A; ondergrens = 0 }
  if (A >= BREED * LEESBAAR) zetBreed(A)
  else await zetSmal(A, stil || isNieuweBreedte)
  naMeting()
}
function naMeting() {
  if (!dia.value) return
  zetHoogte()
  bereikbaar(dia.value)
  if (breed.value !== gemetenBreed || sleutel.value !== gemetenSleutel) meetStappen()
}
// ---------- a stage that doesn't jump ----------
// The stage is as tall as its tallest step, so the controls under it stay where they are while
// you click through (a moving button is a missed click). A hidden copy of the component, at the
// same width and without transitions, is stepped through once to find that height; it is redone
// when the width or the settings change. `piek` keeps the tallest height seen live as a fallback.
const meetKlik = ref(0)
const meetAan = ref(false)
const meetDia = ref<HTMLElement>()
const maxHoogte = ref(0)
let piek = 0
let gemetenBreed = -1
let gemetenSleutel = -1
let meetRonde = 0
// offsetHeight misses absolutely placed parts that hang below the content; scrollHeight counts them
const hoogteVan = (el?: HTMLElement) => (el ? Math.max(el.offsetHeight, el.scrollHeight) : 0)
function zetHoogte() {
  const h = hoogteVan(dia.value)
  if (!maxHoogte.value) piek = Math.max(piek, h)
  else if (h > Math.max(maxHoogte.value, piek)) {
    // Taller than measured: only believe it if it lasts. While rows move, the leaving and the
    // arriving rows take up room for a frame or two; that height is not real.
    setTimeout(() => {
      const nu = hoogteVan(dia.value)
      if (nu > Math.max(maxHoogte.value, piek)) { piek = nu; hoogte.value = Math.max(maxHoogte.value, piek) }
    }, 400)
  }
  hoogte.value = Math.max(maxHoogte.value, piek) || h || hoogte.value
}
const beeld = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
async function meetStappen() {
  const ronde = ++meetRonde
  gemetenBreed = breed.value; gemetenSleutel = sleutel.value
  piek = 0; maxHoogte.value = 0
  if (!stappen.value) { zetHoogte(); return }
  meetKlik.value = 0
  meetAan.value = true
  await nextTick(); await beeld()
  let max = 0
  for (let k = 0; k <= stappen.value; k++) {
    if (ronde !== meetRonde) return
    meetKlik.value = k
    await nextTick(); await beeld()
    max = Math.max(max, hoogteVan(meetDia.value))
  }
  if (ronde !== meetRonde) return
  meetAan.value = false
  maxHoogte.value = max
  zetHoogte()
}
const meetProps = computed(() => ({ ...basis(meetKlik.value), ...eigen }))
// A panel that scrolls sideways (code, a wide table on a phone) must be reachable by keyboard too
// (WCAG 2.1.1): give it a tab stop when it really overflows and has nothing focusable inside.
function bereikbaar(root: HTMLElement) {
  for (const el of root.querySelectorAll<HTMLElement>('*')) {
    const ox = getComputedStyle(el).overflowX
    if (ox !== 'auto' && ox !== 'scroll') continue
    const schuift = el.scrollWidth > el.clientWidth + 1
    if (schuift && !el.hasAttribute('tabindex') && !el.querySelector('a[href], button, input, select, textarea, [tabindex]')) {
      el.setAttribute('tabindex', '0'); el.dataset.vkSchuif = ''
    } else if (!schuift && 'vkSchuif' in el.dataset) { el.removeAttribute('tabindex'); delete el.dataset.vkSchuif }
  }
}
let gepland = 0
const plan = () => { cancelAnimationFrame(gepland); gepland = requestAnimationFrame(() => meet(true)) }
// after a step or a change inside the stage: wait for the animations (at most 3 s), then measure
let wacht = 0
async function naRust() {
  const mijn = ++wacht
  const lopend = dia.value?.getAnimations?.({ subtree: true }) ?? []
  await Promise.race([Promise.allSettled(lopend.map((a) => a.finished)), new Promise((r) => setTimeout(r, 3000))])
  if (mijn === wacht) { await meet(false); volgNu() }
}
// After a step: a panel that scrolls sideways shows the current item (.is-nu or aria-current),
// so on a phone a step never happens out of sight.
function volgNu() {
  const root = dia.value; if (!root || !smal.value) return
  const zacht = !matchMedia('(prefers-reduced-motion: reduce)').matches
  for (const el of root.querySelectorAll<HTMLElement>('*')) {
    const ox = getComputedStyle(el).overflowX
    if ((ox !== 'auto' && ox !== 'scroll') || el.scrollWidth <= el.clientWidth + 1) continue
    const nu = [...el.querySelectorAll<HTMLElement>('.is-nu, [aria-current]:not([aria-current="false"])')].pop()
    if (!nu) continue
    const a = el.getBoundingClientRect(), b = nu.getBoundingClientRect(), k = schaal.value || 1
    const links = el.scrollLeft + (b.left - a.left) / k
    const doel = links - (el.clientWidth - b.width / k) / 2
    el.scrollTo({ left: Math.max(0, doel), behavior: zacht ? 'smooth' : 'auto' })
  }
}

// Full screen: an overlay over the page (works on every phone, also where the Fullscreen API
// doesn't), plus the real Fullscreen API where there is one. Turn the phone and the stage grows.
const vol = ref(false)
async function volledig() {
  vol.value = !vol.value
  document.documentElement.classList.toggle('vk-op-slot', vol.value)
  try {
    if (vol.value && kanVol) await (podium.value?.closest('.vk') as HTMLElement | null)?.requestFullscreen?.({ navigationUI: 'hide' })
    else if (!vol.value && document.fullscreenElement) await document.exitFullscreen()
  } catch { /* the overlay alone is fine */ }
  nextTick(plan)
}
const opVol = () => { if (!document.fullscreenElement && vol.value) volledig() }
const sluitMetEscape = (e: KeyboardEvent) => { if (e.key === 'Escape' && vol.value && !document.fullscreenElement) volledig() }
onMounted(() => {
  ro = new ResizeObserver((items) => {
    for (const i of items) {
      if (i.target === podium.value) plan()
      else naRust() // after animations settle: a row that is leaving still takes up room until then
    }
  })
  if (podium.value) ro.observe(podium.value)
  if (dia.value) ro.observe(dia.value)
  meet(true)
  window.addEventListener('keydown', toets)
  window.addEventListener('keydown', sluitMetEscape)
  document.addEventListener('fullscreenchange', opVol)
})
onBeforeUnmount(() => { ro?.disconnect(); stop(); cancelAnimationFrame(gepland); window.removeEventListener('keydown', toets); window.removeEventListener('keydown', sluitMetEscape); document.removeEventListener('fullscreenchange', opVol); document.documentElement.classList.remove('vk-op-slot') })
watch(klik, () => nextTick(naRust))
watch(sleutel, () => nextTick(naRust))
const kanVol = typeof document !== 'undefined' && !!document.documentElement.requestFullscreen
</script>

<template>
  <div class="vk" :class="{ 'vk-vol': vol, 'vk-met-stappen': stappen > 0 }">
    <div class="vk-speler">
      <div ref="podium" class="vk-podium">
        <div class="vk-maat" :style="{ width: `${breed * schaal}px`, height: `${hoogte * schaal}px` }">
          <div ref="dia" class="vk-dia slidev-layout" :class="{ 'is-smal': smal, 'vk-meten': meten }" :style="{ width: `${breed}px`, transform: `scale(${schaal})` }" :data-schaal="schaal.toFixed(3)" :data-breed="breed" @transitionrun.capture="opAnimatie" @animationstart.capture="opAnimatie">
            <div v-if="klasse" :class="klasse"><component :is="comp" v-bind="compProps" :key="sleutel" /></div>
            <component :is="comp" v-else v-bind="compProps" :key="sleutel" />
          </div>
        </div>
        <!-- hidden copy that measures the tallest step (see meetStappen) -->
        <div v-if="meetAan" class="vk-meetplek" aria-hidden="true" inert>
          <div ref="meetDia" class="vk-dia slidev-layout vk-meten" :class="{ 'is-smal': smal }" :style="{ width: `${breed}px` }">
            <KlikBron :klik="meetKlik">
              <div v-if="klasse" :class="klasse"><component :is="comp" v-bind="meetProps" /></div>
              <component :is="comp" v-else v-bind="meetProps" />
            </KlikBron>
          </div>
        </div>
      </div>

      <!-- All captions in one grid cell: the box is as tall as the longest, so nothing below it moves. -->
      <div v-if="data.onderschriften?.length && !veranderd" class="vk-onderschrift">
        <p v-for="(t, k) in data.onderschriften" :key="k" :class="{ 'is-nu': k === klik }" aria-hidden="true" v-html="t" />
        <p class="vk-sr" aria-live="polite" v-html="data.onderschriften[klik] ?? ''" />
      </div>

      <div class="vk-bediening">
        <div v-if="stappen" class="vk-stappen" role="group" aria-label="Stappen">
          <button type="button" class="vk-knop vk-vorige" :disabled="klik <= 0" title="Vorige stap (←)" aria-label="Vorige stap" @click="stop(); naar(klik - 1)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <div class="vk-schuif">
            <div class="vk-reeks">
              <button v-for="i in stappen" :key="i" type="button" class="vk-blok" :class="{ 'is-gedaan': i <= klik, 'is-nu': i === klik }" :aria-label="`Ga naar stap ${i}`" :aria-current="i === klik ? 'step' : undefined" @click="stop(); naar(i)" />
            </div>
            <span class="vk-teller" aria-live="polite">{{ klik === 0 ? 'Begin' : `Stap ${klik} van ${stappen}` }}</span>
          </div>
          <button type="button" class="vk-knop vk-hoofd vk-volgende" :class="{ 'is-eind': aanEind }" :title="aanEind ? 'Terug naar het begin' : 'Volgende stap (→)'" @click="verder">
            <template v-if="aanEind">Opnieuw <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v5h5" /></svg></template>
            <template v-else>{{ klik === 0 ? 'Start' : 'Volgende' }}</template>
          </button>
        </div>
        <div class="vk-gereedschap">
          <button v-if="stappen" type="button" class="vk-klein vk-speel" :aria-pressed="speelt" @click="speel">
            <svg v-if="speelt" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" /></svg>
            <svg v-else viewBox="0 0 24 24" aria-hidden="true"><path class="vul" d="M7 4.5v15l12-7.5z" /></svg>
            {{ speelt ? 'Pauze' : 'Speel af' }}
          </button>
          <button v-if="stappen" type="button" class="vk-klein vk-opnieuw" :disabled="klik === 0" title="Opnieuw" aria-label="Opnieuw" @click="stop(); naar(0)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v5h5" /></svg>
          </button>
          <label class="vk-tempo">
            <span>Tempo</span>
            <select v-model="snelheidKeuze" aria-label="Tempo van de animatie">
              <option v-for="s in SNELHEDEN" :key="s" :value="String(s)">{{ tekstSnelheid(s) }}</option>
            </select>
          </label>
          <button type="button" class="vk-klein vk-scherm" :aria-pressed="vol" :title="vol ? 'Sluit volledig scherm (Esc)' : 'Volledig scherm'" :aria-label="vol ? 'Sluit volledig scherm' : 'Volledig scherm'" @click="volledig">
            <svg v-if="vol" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" /></svg>
            <svg v-else viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
          </button>
        </div>
      </div>
    </div>

    <section v-if="velden.length" class="vk-zelf" aria-labelledby="vk-zelf-kop">
      <h2 id="vk-zelf-kop">Probeer zelf</h2>
      <p class="vk-onder">Verander de invoer en kijk wat er gebeurt.</p>
      <form class="vk-velden" @submit.prevent>
        <div v-for="v in velden" :key="v.naam" class="vk-veld">
          <label :for="`vk-${v.naam}`">{{ v.i.label ?? v.naam }}</label>
          <select v-if="v.soort === 'keuze'" :id="`vk-${v.naam}`" v-model="invoer[v.naam]" @change="zet(v)">
            <option v-for="o in v.i.opties" :key="String(o)" :value="String(o)">{{ o }}</option>
          </select>
          <input v-else-if="v.soort === 'aan'" :id="`vk-${v.naam}`" type="checkbox" v-model="invoer[v.naam]" @change="zet(v)">
          <input v-else :id="`vk-${v.naam}`" :type="v.soort === 'getal' ? 'number' : 'text'" :min="v.i.min" :max="v.i.max" :step="v.i.stap ?? 'any'"
            v-model="invoer[v.naam]" @change="zet(v)" @keydown.enter.prevent="zet(v)" :aria-describedby="`vk-${v.naam}-uitleg`" :aria-invalid="!!fouten[v.naam]">
          <small :id="`vk-${v.naam}-uitleg`">{{ fouten[v.naam] ?? v.i.uitleg ?? (v.soort === 'lijst' ? 'Scheid de waarden met komma\'s.' : '') }}</small>
        </div>
      </form>
      <button v-if="veranderd" type="button" class="vk-knop vk-licht" @click="terug">Terug naar het voorbeeld</button>
    </section>
  </div>
</template>
