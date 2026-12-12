<script setup lang="ts">
/**
 * Turingmachine-simulator: band, kop, toestand en regeltabel, een stap per klik.
 * Zelfstandig onderdeel (geen import uit andere lessen); G2.3 heeft een kopie.
 *
 * Regels staan als tekst: `toestand leest schrijft richting nieuwe-toestand`, bijvoorbeeld
 * 'q0 1 1 → q0'. Richting: → (of R) of ← (of L). `_` is een leeg vakje. De machine stopt
 * in de toestand `stop`. Staat er geen regel voor (toestand, symbool), dan loopt hij vast.
 *
 * Drie manieren om het te gebruiken:
 *
 *   1. Een stap per klik (standaard). Zet `clicks:` op de slide gelijk aan het aantal stappen.
 *      Het beeld hangt alleen af van het kliknummer: terug en springen werken.
 *      <Turingmachine :regels="['q0 0 1 → q0', 'q0 1 0 → q0', 'q0 _ _ ← stop']" band="1001" />
 *
 *   2. Regels opbouwen (`opbouw`): elke klik toont één regel meer, met de zin uit `uitleg`
 *      bij die regel. Er draait dan niets. Zet `clicks:` gelijk aan het aantal regels.
 *      <Turingmachine opbouw :regels="[...]" :uitleg="[...]" band="1011" />
 *
 *   Met `spoor` staat onder de band een spoortabel die per klik een rij langer wordt: stap, toestand,
 *   wat de kop las, wat hij schreef, welke kant op, nieuwe toestand en de band daarna (alleen G2.1).
 *
 *   Met `tabel` toont het onderdeel alleen de regeltabel (alle regels, geen band, geen klikken).
 *
 *   3. Zelf bedienen (`modus="zelf"`): knoppen Stap, Terug, Opnieuw, Speel af. Met `bewerkbaar`
 *      kun je ook de regels en de band in het venster aanpassen en meteen proberen.
 *      Bedien dit in het venster dat de klas ziet. Dit beeld hangt niet aan het kliknummer.
 *
 * Andere opties: `begin` (begintoestand, standaard q0), `kop` (startplek op de band, vanaf 0),
 * `venster` (aantal vakjes in beeld, standaard 13), `at` (klik waarop stap 1 gebeurt).
 */
import { computed, onBeforeUnmount, ref, watch, inject, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'
// Speed of the explorer on /vis/ pages (always 1 in the deck).
const snelheid = inject<Ref<number>>(Symbol.for('vis-snelheid'), ref(1))

interface Regel { t: string; lees: string; schrijf: string; ga: 1 | -1; naar: string }
interface Beeld {
  stap: number
  toestand: string
  kop: number
  cellen: Record<number, string>
  /** Index van de regel die net is toegepast (null bij stap 0). */
  regel: number | null
  /** Het vakje dat net is beschreven. */
  geschreven: number | null
  /** Wat de kop in de vorige stap las. */
  las: string | null
  vorigeToestand: string | null
  eind: 'stop' | 'vast' | null
}

const props = withDefaults(defineProps<{
  regels: string[]
  band?: string
  begin?: string
  kop?: number
  venster?: number
  modus?: 'klik' | 'zelf'
  bewerkbaar?: boolean
  opbouw?: boolean
  tabel?: boolean
  spoor?: boolean
  uitleg?: string[]
  at?: number
  max?: number
}>(), {
  band: '',
  begin: 'q0',
  kop: 0,
  venster: 13,
  modus: 'klik',
  bewerkbaar: false,
  opbouw: false,
  tabel: false,
  spoor: false,
  at: 1,
  max: 300,
})

const { $clicks } = useSlideContext()

/** Tekst die de gebruiker in zelf-modus aanpast. */
const regelTekst = ref(props.regels.join('\n'))
const bandTekst = ref(props.band)
const beginTekst = ref(props.begin)

const actieveRegels = computed(() => (props.bewerkbaar ? regelTekst.value.split('\n') : props.regels))
const actieveBand = computed(() => (props.bewerkbaar ? bandTekst.value : props.band))
const actieveBegin = computed(() => (props.bewerkbaar ? beginTekst.value.trim() || 'q0' : props.begin))

function richting(s: string): 1 | -1 | null {
  if (s === '→' || s === 'R' || s === 'r' || s === '>') return 1
  if (s === '←' || s === 'L' || s === 'l' || s === '<') return -1
  return null
}

const ontleed = computed<{ regels: Regel[]; fout: string }>(() => {
  const uit: Regel[] = []
  let fout = ''
  actieveRegels.value.forEach((tekst, i) => {
    const t = tekst.trim()
    if (!t || fout) return
    const d = t.split(/\s+/)
    if (d.length !== 5) {
      fout = `Regel ${i + 1}: verwacht vijf delen (toestand, leest, schrijft, richting, nieuwe toestand).`
      return
    }
    const ga = richting(d[3])
    if (ga === null || d[1].length !== 1 || d[2].length !== 1) {
      fout = `Regel ${i + 1}: een symbool is één teken en de richting is → of ←.`
      return
    }
    if (uit.some(r => r.t === d[0] && r.lees === d[1])) {
      fout = `Regel ${i + 1}: er is al een regel voor toestand ${d[0]} en symbool ${d[1]}.`
      return
    }
    uit.push({ t: d[0], lees: d[1], schrijf: d[2], ga, naar: d[4] })
  })
  return { regels: uit, fout }
})

const beelden = computed<Beeld[]>(() => {
  const regels = ontleed.value.regels
  const cellen: Record<number, string> = {}
  Array.from(actieveBand.value).forEach((s, i) => { if (s !== '_' && s !== ' ') cellen[i] = s })
  let kop = props.kop
  let toestand = actieveBegin.value
  const uit: Beeld[] = []
  const eindVan = (tst: string, k: number, c: Record<number, string>): 'stop' | 'vast' | null => {
    if (tst === 'stop') return 'stop'
    const lees = c[k] ?? '_'
    return regels.some(r => r.t === tst && r.lees === lees) ? null : 'vast'
  }
  uit.push({
    stap: 0, toestand, kop, cellen: { ...cellen }, regel: null, geschreven: null,
    las: null, vorigeToestand: null, eind: eindVan(toestand, kop, cellen),
  })
  while (uit[uit.length - 1].eind === null && uit.length <= props.max) {
    const lees = cellen[kop] ?? '_'
    const i = regels.findIndex(r => r.t === toestand && r.lees === lees)
    const r = regels[i]
    const vorige = toestand
    if (r.schrijf === '_') delete cellen[kop]
    else cellen[kop] = r.schrijf
    const geschreven = kop
    kop += r.ga
    toestand = r.naar
    uit.push({
      stap: uit.length, toestand, kop, cellen: { ...cellen }, regel: i, geschreven,
      las: lees, vorigeToestand: vorige, eind: eindVan(toestand, kop, cellen),
    })
  }
  return uit
})

/** Zelf-modus: eigen stap en afspelen. */
const stapZelf = ref(0)
const speelt = ref(false)
let timer: ReturnType<typeof setInterval> | undefined
function stopSpelen() {
  speelt.value = false
  if (timer) clearInterval(timer)
}
function vooruit() {
  if (stapZelf.value < beelden.value.length - 1) stapZelf.value++
  else stopSpelen()
}
function achteruit() {
  stopSpelen()
  stapZelf.value = Math.max(0, stapZelf.value - 1)
}
function opnieuw() {
  stopSpelen()
  stapZelf.value = 0
}
function wissel() {
  if (speelt.value) { stopSpelen(); return }
  if (stapZelf.value >= beelden.value.length - 1) stapZelf.value = 0
  speelt.value = true
  timer = setInterval(vooruit, 500 / snelheid.value)
}
watch([actieveRegels, actieveBand, actieveBegin], opnieuw)
onBeforeUnmount(stopSpelen)

const stap = computed(() => {
  const laatste = beelden.value.length - 1
  if (props.modus === 'zelf') return Math.min(stapZelf.value, laatste)
  return Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), laatste)
})
const beeld = computed(() => beelden.value[stap.value])

/** Bij `opbouw`: aantal regels dat al zichtbaar is. */
const zichtbaar = computed(() => {
  if (!props.opbouw || props.tabel) return ontleed.value.regels.length
  return Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), ontleed.value.regels.length)
})
const nieuwste = computed(() => (props.opbouw && zichtbaar.value > 0 ? zichtbaar.value - 1 : null))

/** Het venster van vakjes: vast zolang alles past, anders met de kop mee. */
const bereik = computed(() => {
  let lo = props.kop
  let hi = props.kop
  for (const b of beelden.value) {
    lo = Math.min(lo, b.kop, ...Object.keys(b.cellen).map(Number))
    hi = Math.max(hi, b.kop, ...Object.keys(b.cellen).map(Number))
  }
  return { lo: lo - 1, hi: hi + 1 }
})
const vensterStart = computed(() => {
  const { lo, hi } = bereik.value
  if (hi - lo + 1 <= props.venster) {
    return lo - Math.floor((props.venster - (hi - lo + 1)) / 2)
  }
  return beeld.value.kop - Math.floor(props.venster / 2)
})
const vakjes = computed(() =>
  Array.from({ length: props.venster }, (_, i) => {
    const plek = vensterStart.value + i
    return { plek, waarde: beeld.value.cellen[plek] ?? '_' }
  }))
const kopLinks = computed(() => {
  const i = beeld.value.kop - vensterStart.value
  return `${((i + 0.5) / props.venster) * 100}%`
})

const lees = computed(() => beeld.value.cellen[beeld.value.kop] ?? '_')
const pijl = (g: 1 | -1) => (g === 1 ? '→' : '←')

const bijschrift = computed(() => {
  const b = beeld.value
  if (b.stap === 0) {
    return `Begin: toestand ${b.toestand}, de kop staat op het eerste symbool.`
  }
  const r = ontleed.value.regels[b.regel as number]
  return `Stap ${b.stap}: in ${b.vorigeToestand} las de kop ${b.las}. Schrijf ${r.schrijf}, ga ${pijl(r.ga)}, nieuwe toestand ${r.naar}.`
})
const eindtekst = computed(() => {
  const b = beeld.value
  if (b.eind === 'stop') return `Gestopt na ${b.stap} stappen.`
  if (b.eind === 'vast') return `Vastgelopen: geen regel voor toestand ${b.toestand} en symbool ${lees.value}.`
  return ''
})

/** Spoortabel: één rij per uitgevoerde stap. */
const spoorRijen = computed(() => {
  const uit: { stap: number; t: string; lees: string; schrijf: string; ga: string; naar: string; band: string }[] = []
  for (let i = 1; i <= stap.value; i++) {
    const b = beelden.value[i]
    const r = ontleed.value.regels[b.regel as number]
    const sleutels = Object.keys(b.cellen).map(Number)
    const lo = sleutels.length ? Math.min(...sleutels) : 0
    const hi = sleutels.length ? Math.max(...sleutels) : -1
    let band = ''
    for (let p = lo; p <= hi; p++) band += b.cellen[p] ?? '_'
    uit.push({ stap: i, t: b.vorigeToestand as string, lees: b.las as string, schrijf: r.schrijf, ga: pijl(r.ga), naar: b.toestand, band })
  }
  return uit
})

/** De regels in één of twee tabellen. */
const kolommen = computed(() => {
  const alle = ontleed.value.regels.map((r, i) => ({ ...r, i })).slice(0, zichtbaar.value)
  const totaal = ontleed.value.regels.length
  if (totaal <= 6) return [alle]
  const helft = Math.ceil(totaal / 2)
  return [alle.filter(r => r.i < helft), alle.filter(r => r.i >= helft)]
})
const opbouwZin = computed(() =>
  props.opbouw && nieuwste.value !== null ? (props.uitleg?.[nieuwste.value] ?? '') : '')
</script>

<template>
  <div class="tm">
    <p v-if="ontleed.fout" class="tm-fout">{{ ontleed.fout }}</p>
    <template v-else>
      <div v-if="!opbouw && !tabel" class="tm-band">
        <div class="tm-rij" :style="{ gridTemplateColumns: `repeat(${venster}, 1fr)` }">
          <div
            v-for="v in vakjes"
            :key="v.plek"
            class="tm-vak"
            :class="{
              'is-leeg': v.waarde === '_',
              'is-kop': v.plek === beeld.kop,
              'is-geschreven': v.plek === beeld.geschreven,
            }"
          >{{ v.waarde }}</div>
        </div>
        <div class="tm-kop" :style="{ left: kopLinks }">
          <span class="tm-pijl" />
          <span class="tm-toestand" :class="{ 'is-stop': beeld.eind === 'stop', 'is-vast': beeld.eind === 'vast' }">
            {{ beeld.toestand }}
          </span>
          <span class="tm-leest" v-if="!beeld.eind">leest {{ lees }}</span>
        </div>
      </div>
      <p v-if="!opbouw && !tabel" class="tm-zin">
        {{ bijschrift }} <strong v-if="eindtekst" class="tm-eind">{{ eindtekst }}</strong>
      </p>
      <p v-else-if="!tabel" class="tm-zin">{{ opbouwZin }}</p>

      <table v-if="spoor" class="tm-tabel tm-spoor">
        <thead>
          <tr><th>stap</th><th>toestand</th><th>leest</th><th>schrijft</th><th>ga</th><th>nieuwe toestand</th><th>band daarna</th></tr>
        </thead>
        <tbody>
          <tr v-for="r in spoorRijen" :key="r.stap" :class="{ 'is-regel': r.stap === stap }">
            <td>{{ r.stap }}</td><td>{{ r.t }}</td><td>{{ r.lees }}</td><td>{{ r.schrijf }}</td><td>{{ r.ga }}</td><td>{{ r.naar }}</td><td>{{ r.band }}</td>
          </tr>
        </tbody>
      </table>
      <div v-if="!bewerkbaar && !spoor" class="tm-tabellen">
        <table v-for="(kol, k) in kolommen" :key="k" class="tm-tabel">
          <thead>
            <tr><th>toestand</th><th>leest</th><th>schrijft</th><th>ga</th><th>nieuwe toestand</th></tr>
          </thead>
          <tbody>
            <tr
              v-for="r in kol"
              :key="r.i"
              :class="{ 'is-regel': !opbouw && beeld.regel === r.i, 'is-nieuw': r.i === nieuwste }"
            >
              <td>{{ r.t }}</td><td>{{ r.lees }}</td><td>{{ r.schrijf }}</td><td>{{ pijl(r.ga) }}</td><td>{{ r.naar }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>

    <div v-if="modus === 'zelf'" class="tm-knoppen">
      <button class="les-knop" @click="vooruit">Stap</button>
      <button class="les-knop is-stil" @click="achteruit">Terug</button>
      <button class="les-knop is-stil" @click="opnieuw">Opnieuw</button>
      <button class="les-knop is-stil" @click="wissel">{{ speelt ? 'Pauze' : 'Speel af' }}</button>
      <span class="tm-teller">stap {{ stap }}</span>
    </div>
    <div v-if="bewerkbaar" class="tm-invoer">
      <label>Band <input v-model="bandTekst" class="tm-veld" spellcheck="false"></label>
      <label>Begin <input v-model="beginTekst" class="tm-veld tm-kort" spellcheck="false"></label>
      <textarea v-model="regelTekst" aria-label="Regels van de Turingmachine" class="tm-regels" rows="6" spellcheck="false" />
    </div>
  </div>
</template>

<style>
.tm { margin-top: 6px; }
.tm-band { position: relative; padding-bottom: 76px; }
.tm-rij { display: grid; gap: 4px; }
.tm-vak {
  height: 58px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--f-mono);
  font-size: 30px;
  font-weight: 700;
  color: var(--c-ink);
  background: var(--c-sage);
  border-radius: var(--r-sm);
  transition: background-color 0.3s ease;
}
.tm-vak.is-leeg { background: transparent; color: #625f55; box-shadow: inset 0 0 0 2px #625f55; }
.tm-vak.is-kop { box-shadow: inset 0 0 0 4px var(--c-forest); }
.tm-vak.is-geschreven:not(.is-kop) { background: var(--c-sunflower); }
.tm-kop {
  position: absolute;
  top: 62px;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  white-space: nowrap;
  transition: left 0.45s cubic-bezier(0.65, 0, 0.35, 1);
}
.tm-pijl {
  width: 0;
  height: 0;
  border-left: 9px solid transparent;
  border-right: 9px solid transparent;
  border-bottom: 13px solid var(--c-forest);
}
.tm-toestand {
  margin-top: 2px;
  font-family: var(--f-mono);
  font-size: 22px;
  font-weight: 700;
  color: var(--c-cream);
  background: var(--c-forest);
  border-radius: var(--r-sm);
  padding: 2px 12px;
}
.tm-toestand.is-stop { background: var(--c-moss); }
.tm-toestand.is-vast { background: var(--c-ink); }
.tm-leest { font-size: 16px; color: var(--c-moss); margin-top: 2px; }
.slidev-layout p.tm-zin {
  font-size: 22px;
  min-height: 2.6em;
  margin: 2px 0 6px;
  max-width: 848px;
}
.tm-eind { color: var(--c-forest); }
.slidev-layout p.tm-fout { font-size: 22px; color: var(--c-ink); font-weight: 700; }
.tm-tabellen { display: flex; gap: 36px; align-items: flex-start; }
.slidev-layout table.tm-tabel { font-size: 19px; margin-top: 0; }
.slidev-layout table.tm-tabel th { font-size: 15px; font-weight: 700; color: var(--c-moss); padding: 2px 14px 4px 0; }
.slidev-layout table.tm-tabel td {
  font-family: var(--f-mono);
  padding: 3px 14px 3px 6px;
  border-bottom: 1px solid var(--c-sage);
}
.slidev-layout table.tm-tabel tr.is-regel td { background: var(--c-sunflower); }
.slidev-layout table.tm-tabel tr.is-nieuw td { background: var(--c-sunflower); }
.slidev-layout table.tm-spoor { margin-top: 0; font-size: 17px; }
.slidev-layout table.tm-spoor td { padding-top: 0; padding-bottom: 0; }
.tm-knoppen { display: flex; gap: 10px; align-items: center; margin-top: 12px; }
.tm-teller { font-size: 18px; color: var(--c-moss); margin-left: 8px; }
.tm-invoer { margin-top: 10px; display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center; font-size: 18px; }
.tm-veld { font-family: var(--f-mono); font-size: 20px; width: 220px; padding: 3px 8px; border: 2px solid var(--c-sage); border-radius: var(--r-sm); background: var(--c-cream); color: var(--c-ink); }
.tm-veld.tm-kort { width: 90px; }
.tm-regels { width: 100%; font-family: var(--f-mono); font-size: 18px; padding: 6px 10px; border: 2px solid var(--c-sage); border-radius: var(--r-sm); background: var(--c-cream); color: var(--c-ink); }
@container dia (max-width: 700px) {
  .slidev-layout table.tm-tabel th { font-size: 16px; }
}
</style>
