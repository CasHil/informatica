<script setup lang="ts">
/**
 * The explorer around one lesson visualisation: the component on a slide-sized stage that
 * scales to the page, step controls when the visualisation moves in steps (the slide's
 * clicks), a caption per step, a speed control, and the settings a student may change
 * ("Probeer zelf").
 */
import { computed, nextTick, onBeforeUnmount, onMounted, provide, reactive, ref, watch, type Component } from 'vue'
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

// ---------- speed ----------
// One factor for everything that moves: CSS transitions and animations on the stage (through the
// Web Animations API), "Speel af", and components that keep time themselves (useSnelheid).
const SNELHEDEN = [0.25, 0.5, 1, 2]
const snelheid = ref(1)
provide(Symbol.for('vis-snelheid'), snelheid)
const tekstSnelheid = (s: number) => (s === 0.25 ? '¼×' : s === 0.5 ? '½×' : `${s}×`)
function zetTempo(el: Element | null | undefined) {
  for (const a of (el as any)?.getAnimations?.({ subtree: true }) ?? []) a.playbackRate = snelheid.value
}
function opAnimatie(e: Event) {
  for (const a of (e.target as any)?.getAnimations?.() ?? []) a.playbackRate = snelheid.value
}

// ---------- settings ----------
const basis = (k: number) => (props.attrs ? props.attrs(k) : {})
function standaard(naam: string): unknown {
  const uitDia = basis(0)[naam]
  if (uitDia !== undefined) return uitDia
  const p = (props.comp as any).props?.[naam]
  const d = p && typeof p === 'object' ? p.default : undefined
  return typeof d === 'function' && !(p.type === Function) ? d() : d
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

function zet(v: (typeof velden)[number]) {
  const ruw = invoer[v.naam]
  let w: unknown = ruw
  delete fouten[v.naam]
  if (v.soort === 'getal') {
    w = Number(String(ruw).replace(',', '.'))
    if (!Number.isFinite(w as number)) { fouten[v.naam] = 'Vul een getal in.'; return }
    if (v.i.min !== undefined && (w as number) < v.i.min) { fouten[v.naam] = `Kies minstens ${v.i.min}.`; return }
    if (v.i.max !== undefined && (w as number) > v.i.max) { fouten[v.naam] = `Kies hoogstens ${v.i.max}.`; return }
  } else if (v.soort === 'lijst') {
    // Numbers may be separated by spaces too; words only by commas, so 'draai rechts' stays one item.
    const delen = String(ruw).split(v.getallen ? /[,;]\s*|\s+(?=\S)/ : /\s*[,;\n]\s*/).map((s) => s.trim()).filter(Boolean)
    if (v.getallen) {
      w = delen.map((s) => Number(s.replace(',', '.')))
      if ((w as number[]).some((x) => !Number.isFinite(x))) { fouten[v.naam] = 'Gebruik alleen getallen, gescheiden door komma\'s.'; return }
    } else w = delen
    if (!(w as unknown[]).length) { fouten[v.naam] = 'De lijst mag niet leeg zijn.'; return }
    if (v.i.max !== undefined && (w as unknown[]).length > v.i.max) { fouten[v.naam] = `Hoogstens ${v.i.max} waarden.`; return }
  } else if (v.soort === 'keuze') {
    const o = v.i.opties!.find((x) => String(x) === String(ruw))
    w = o
  }
  eigen[v.naam] = w
  sleutel.value += 1
  klik.value = 0
}
function terug() {
  for (const v of velden) { invoer[v.naam] = toon(v, v.begin); delete fouten[v.naam]; delete eigen[v.naam] }
  sleutel.value += 1
  klik.value = 0
}
const compProps = computed(() => ({ ...basis(klik.value), ...eigen }))
// What happens at this step, in words (only for the example; your own settings may differ).
const onderschrift = computed(() => (veranderd.value ? '' : props.data.onderschriften?.[klik.value] ?? ''))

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
function toets(e: KeyboardEvent) {
  const doel = e.target as HTMLElement
  if (!stappen.value || doel.closest('input, textarea, select, [contenteditable]') || e.altKey || e.ctrlKey || e.metaKey) return
  if (e.key === 'ArrowRight' || e.key === 'PageDown') { stop(); naar(klik.value + 1); e.preventDefault() }
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { stop(); naar(klik.value - 1); e.preventDefault() }
}

// ---------- stage scale ----------
const podium = ref<HTMLElement>()
const dia = ref<HTMLElement>()
const schaal = ref(1)
const smal = ref(false)
const MIN = 0.6
const hoogte = ref(400)
let ro: ResizeObserver | undefined
function meet() {
  if (!podium.value || !dia.value) return
  const past = podium.value.clientWidth / BREED
  schaal.value = Math.max(MIN, Math.min(1.25, past))
  smal.value = past < MIN
  hoogte.value = dia.value.offsetHeight
}
const vol = ref(false)
async function volledig() {
  const el = podium.value?.parentElement
  if (!el) return
  if (document.fullscreenElement) await document.exitFullscreen()
  else await el.requestFullscreen?.()
}
const opVol = () => { vol.value = !!document.fullscreenElement; nextTick(meet) }
onMounted(() => {
  ro = new ResizeObserver(meet)
  if (podium.value) ro.observe(podium.value)
  if (dia.value) ro.observe(dia.value)
  meet()
  window.addEventListener('keydown', toets)
  document.addEventListener('fullscreenchange', opVol)
})
onBeforeUnmount(() => { ro?.disconnect(); stop(); window.removeEventListener('keydown', toets); document.removeEventListener('fullscreenchange', opVol) })
watch(klik, () => nextTick(meet))
const kanVol = typeof document !== 'undefined' && !!document.documentElement.requestFullscreen
</script>

<template>
  <div class="vk" :class="{ 'vk-vol': vol }">
    <div ref="podium" class="vk-podium" :class="{ 'vk-schuift': smal }">
      <div class="vk-maat" :style="{ width: `${BREED * schaal}px`, height: `${hoogte * schaal}px` }">
        <div ref="dia" class="vk-dia slidev-layout" :style="{ transform: `scale(${schaal})` }" @transitionrun.capture="opAnimatie" @animationstart.capture="opAnimatie">
          <div v-if="klasse" :class="klasse"><component :is="comp" v-bind="compProps" :key="sleutel" /></div>
          <component :is="comp" v-else v-bind="compProps" :key="sleutel" />
        </div>
      </div>
    </div>
    <p v-if="onderschrift" class="vk-onderschrift" aria-live="polite" v-html="onderschrift" />
    <div class="vk-balk">
      <div class="vk-tempo" role="group" aria-label="Snelheid van de animatie">
        <span>Snelheid</span>
        <button v-for="s in SNELHEDEN" :key="s" type="button" :aria-pressed="snelheid === s" :class="{ 'is-aan': snelheid === s }" @click="snelheid = s">{{ tekstSnelheid(s) }}</button>
      </div>
      <button v-if="kanVol" type="button" class="vk-scherm" @click="volledig">{{ vol ? 'Sluit volledig scherm' : 'Volledig scherm' }}</button>
    </div>
    <p v-if="smal" class="vk-draai">Schuif opzij om alles te zien, of draai je telefoon voor een groter beeld.</p>

    <div v-if="stappen" class="vk-stappen" role="group" aria-label="Stappen">
      <button type="button" class="vk-knop" :disabled="klik <= 0" @click="stop(); naar(klik - 1)" aria-label="Vorige stap">← Vorige</button>
      <div class="vk-schuif">
        <div class="vk-reeks">
          <button v-for="i in stappen" :key="i" type="button" class="vk-blok" :class="{ 'is-gedaan': i <= klik, 'is-nu': i === klik }" :aria-label="`Ga naar stap ${i}`" :aria-current="i === klik ? 'step' : undefined" @click="stop(); naar(i)" />
        </div>
        <span class="vk-teller" aria-live="polite">{{ klik === 0 ? 'Begin' : `Stap ${klik} van ${stappen}` }}</span>
      </div>
      <button type="button" class="vk-knop vk-vol-knop" :disabled="klik >= stappen" @click="stop(); naar(klik + 1)" aria-label="Volgende stap">Volgende →</button>
      <button type="button" class="vk-knop vk-licht" @click="speel">{{ speelt ? 'Pauze' : 'Speel af' }}</button>
      <button type="button" class="vk-knop vk-licht" :disabled="klik === 0" @click="stop(); naar(0)">Opnieuw</button>
    </div>
    <p v-if="stappen" class="vk-hint">Tip: met de pijltjestoetsen ga je ook een stap verder of terug.</p>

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
