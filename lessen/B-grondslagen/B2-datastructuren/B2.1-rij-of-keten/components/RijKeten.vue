<script setup lang="ts">
/**
 * Een rij (array) en een keten (gekoppelde lijst) naast elkaar, met een teller voor het aantal
 * stappen. Eén klik per stap. Het beeld hangt alleen af van het kliknummer, dus terugstappen en
 * direct naar de slide springen werkt.
 *
 *   <RijKeten taak="voorin" toon="rij" />            clicks: 2
 *   <RijKeten taak="voorin" toon="beide" :vanaf="2" /> clicks: 2  (de rij is al klaar)
 *   <RijKeten taak="opvragen" toon="beide" />        clicks: 6
 *   <RijKeten taak="midden" toon="beide" />          clicks: 6
 *   <RijKeten taak="namen" toon="keten" />           clicks: 4
 *
 * taak: wat er gebeurt. toon: alleen de rij, alleen de keten, of allebei.
 * vanaf: begin bij deze stap (het kliknummer telt erbij op).
 * We tellen: een vakje of knoop bekijken is 1 stap, een element naar een ander vakje zetten
 * is 1 stap, een nieuwe knoop maken of een wijzer aanpassen is 1 stap.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'
import { vind } from '../../../../../addon/gedeeld/vind'

type Kl = 'nieuw' | 'kijk' | 'bezocht' | undefined
interface RijEl { id: string; w: string; slot: number; kl?: Kl; wacht?: number }
interface Knoop { id: string; w: string; x: number; y: number; naar: string | null; kl?: Kl }
interface Etiket { x: number; y: number; tekst: string }
interface Beeld {
  rij: RijEl[]
  knopen: Knoop[]
  kop: string | null
  rijStappen: number
  ketenStappen: number
  gedachte: string
  etiket?: Etiket
  wijzerMark?: string
  kopMark?: boolean
}

const props = withDefaults(defineProps<{
  taak: 'voorin' | 'opvragen' | 'midden' | 'namen'
  toon?: 'rij' | 'keten' | 'beide'
  vanaf?: number
}>(), { toon: 'beide', vanaf: 0 })

/** Elk onderdeel krijgt een eigen pijlpunt-id, zodat slides elkaars pijlpunten niet verbergen. */
const punt = 'rk-punt-' + Math.random().toString(36).slice(2, 8)

// Smal scherm: de hele tekening krimpt mee (6 vakjes in de breedte van het scherm); op 960 breed zijn dit de oude maten.
const stageBreedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => stageBreedte.value < 700)
const BREEDTE = computed(() => (smal.value ? stageBreedte.value - 40 : 848))
const SLOTS = 6
const SW = computed(() => BREEDTE.value / SLOTS) // breedte van één vakje met tussenruimte
const BW = computed(() => (smal.value ? SW.value - 6 : 124)) // breedte van een vakje in de rij
const NW = computed(() => (smal.value ? 66 : 100)) // breedte van een knoop
const PX = computed(() => (smal.value ? 12 : 16)) // afstand van de wijzer tot de rechterrand van de knoop
const MX = computed(() => (smal.value ? SW.value / 2 : 70)) // halve vakbreedte, voor een knoop onder de keten
const NH = 44
const NAMEN = ['Sam', 'Noor', 'Daan', 'Eva', 'Lars']
const YS = [8, 42, 4, 46, 8]

const kopie = <T,>(x: T): T => JSON.parse(JSON.stringify(x))

function basis(gedachte: string): Beeld {
  return {
    rij: NAMEN.map((w, i) => ({ id: w, w, slot: i })),
    knopen: NAMEN.map((w, i) => ({ id: w, w, x: (i + 1) * SW.value + 8, y: YS[i], naar: NAMEN[i + 1] ?? null })),
    kop: 'Sam',
    rijStappen: 0,
    ketenStappen: 0,
    gedachte,
  }
}

type Zet = [doe: (x: Beeld) => void, gedachte: string]
interface Verhaal { begin: string; zetten: Zet[] }

function stapInKeten(naam: string, k: number): Zet {
  let gedachte = `${naam}. Stap ${k + 1}. Volg de wijzer naar de volgende knoop.`
  if (k === 0) gedachte = 'Keten: begin bij de kop. Sam. Stap 1.'
  if (k === NAMEN.length - 1) gedachte = 'Lars. Pas bij stap 5 ben je er.'
  return [(x) => {
    for (const n of x.knopen) if (n.kl === 'kijk') n.kl = 'bezocht'
    vind(x.knopen, n => n.id === naam).kl = 'kijk'
    x.ketenStappen = k + 1
  }, gedachte]
}

const VERHALEN: Record<typeof props.taak, () => Verhaal> = {
  voorin: () => ({ begin: 'Yara moet vooraan in de rij.', zetten: [
    [(x) => {
      x.rij.forEach((e, i) => { e.slot = i + 1; e.wacht = (NAMEN.length - 1 - i) * 110 })
      x.rijStappen = 5
    }, 'Rij: eerst schuift iedereen één vakje op. Vijf stappen.'],
    [(x) => {
      x.rij.push({ id: 'Yara', w: 'Yara', slot: 0, kl: 'nieuw' })
      x.rijStappen = 6
    }, 'Dan gaat Yara in vakje 0. Samen zes stappen.'],
    [(x) => {
      x.knopen.push({ id: 'Yara', w: 'Yara', x: 8, y: 92, naar: 'Sam', kl: 'nieuw' })
      x.ketenStappen = 1
    }, 'Keten: maak een nieuwe knoop. Zijn wijzer wijst naar Sam. Eén stap.'],
    [(x) => {
      x.kop = 'Yara'
      x.ketenStappen = 2
    }, 'De kop wijst nu naar Yara. Niemand is verschoven. Twee stappen.'],
  ] }),
  opvragen: () => ({ begin: 'We zoeken het vijfde element: vakje 4.', zetten: [
    [(x) => {
      vind(x.rij, e => e.id === 'Lars').kl = 'kijk'
      x.rijStappen = 1
    }, 'Rij: spring naar vakje 4. Daar staat Lars. Eén stap.'],
    ...NAMEN.map(stapInKeten),
  ] }),
  midden: () => ({ begin: 'Mila moet na Noor komen.', zetten: [
    [(x) => {
      for (const naam of ['Daan', 'Eva', 'Lars']) {
        const e = vind(x.rij, r => r.id === naam)
        e.slot += 1
        e.wacht = (NAMEN.indexOf('Lars') - NAMEN.indexOf(naam)) * 110
      }
      x.rijStappen = 3
    }, 'Rij: Lars, Eva en Daan schuiven op. Drie stappen.'],
    [(x) => {
      x.rij.push({ id: 'Mila', w: 'Mila', slot: 2, kl: 'nieuw' })
      x.rijStappen = 4
    }, 'Mila gaat in vakje 2. Samen vier stappen.'],
    [(x) => {
      vind(x.knopen, n => n.id === 'Sam').kl = 'kijk'
      x.ketenStappen = 1
    }, 'Keten: eerst zoeken. Ik begin bij de kop: Sam. Stap 1.'],
    [(x) => {
      vind(x.knopen, n => n.id === 'Sam').kl = 'bezocht'
      vind(x.knopen, n => n.id === 'Noor').kl = 'kijk'
      x.ketenStappen = 2
    }, 'Noor. Hier moet Mila achter. Stap 2.'],
    [(x) => {
      x.knopen.push({ id: 'Mila', w: 'Mila', x: 2 * SW.value + 8 + MX.value, y: 96, naar: 'Daan', kl: 'nieuw' })
      x.ketenStappen = 3
    }, 'Eerst een nieuwe knoop voor Mila. Haar wijzer wijst naar Daan. Stap 3.'],
    [(x) => {
      vind(x.knopen, n => n.id === 'Noor').naar = 'Mila'
      x.ketenStappen = 4
    }, 'Dan wijst Noor naar Mila. Niemand is verschoven. Stap 4.'],
  ] }),
  namen: () => ({ begin: 'Een keten van vijf namen.', zetten: [
    [(x) => {
      vind(x.knopen, n => n.id === 'Noor').kl = 'kijk'
      x.etiket = { x: 2 * SW.value + 8, y: 96, tekst: 'een knoop: een naam en een wijzer' }
    }, 'Elk blokje is een knoop.'],
    [(x) => {
      vind(x.knopen, n => n.id === 'Noor').kl = undefined
      x.wijzerMark = 'Noor'
      x.etiket = { x: 2 * SW.value + 8, y: 96, tekst: 'een wijzer: wijst naar de volgende knoop' }
    }, 'In elke knoop zit een wijzer.'],
    [(x) => {
      x.wijzerMark = undefined
      x.kopMark = true
      x.etiket = { x: 8, y: 96, tekst: 'de kop: wijst naar de eerste knoop' }
    }, 'De kop is de enige plek die je kent.'],
    [(x) => {
      x.kopMark = false
      x.wijzerMark = 'Lars'
      x.etiket = { x: 4 * SW.value - 100, y: 96, tekst: 'een kruis: er is geen volgende knoop' }
    }, 'De laatste knoop wijst nergens heen.'],
  ] }),
}

const beelden = computed<Beeld[]>(() => {
  const { begin, zetten } = VERHALEN[props.taak]()
  const uit = [basis(begin)]
  for (const [doe, gedachte] of zetten) {
    const b = kopie(uit[uit.length - 1])
    doe(b)
    b.gedachte = gedachte
    uit.push(b)
  }
  return uit
})

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(props.vanaf + Math.max(0, $clicks.value ?? 0), beelden.value.length - 1))
const beeld = computed(() => beelden.value[stap.value])

const toonRij = computed(() => props.toon !== 'keten')
const toonKeten = computed(() => props.toon !== 'rij')

function knoop(id: string | null) {
  return beeld.value.knopen.find(n => n.id === id)
}

function eind(sx: number, sy: number, t: Knoop) {
  if (t.x >= sx + 8) return { x2: t.x, y2: t.y + NH / 2 }
  if (t.y + NH / 2 > sy) return { x2: t.x + NW.value / 2, y2: t.y }
  return { x2: t.x + NW.value / 2, y2: t.y + NH }
}

function pijlVanKop(k: Knoop) {
  if (k.x <= 70) return { x1: smal.value ? 32 : 38, y1: 30, x2: k.x + NW.value / 2, y2: k.y }
  return { x1: smal.value ? 56 : 68, y1: 15, x2: k.x, y2: k.y + NH / 2 }
}

/** De pijlen: van de wijzer van elke knoop naar de volgende knoop, en van de kop naar de eerste. */
const pijlen = computed(() => {
  const uit: { sleutel: string; x1: number; y1: number; x2: number; y2: number }[] = []
  for (const n of beeld.value.knopen) {
    const t = knoop(n.naar)
    if (!t) continue
    const sx = n.x + NW.value - PX.value
    const sy = n.y + NH / 2
    uit.push({ sleutel: `${n.id}-${n.naar}`, x1: sx, y1: sy, ...eind(sx, sy, t) })
  }
  const k = knoop(beeld.value.kop)
  if (k) uit.push({ sleutel: `kop-${k.id}`, ...pijlVanKop(k) })
  return uit
})
</script>

<template>
  <div class="rk">
    <div v-if="toonRij" class="rk-blok">
      <div class="rk-kop" :style="{ width: BREEDTE + 'px' }">
        <span>Rij</span>
        <span>stappen: <strong>{{ beeld.rijStappen }}</strong></span>
      </div>
      <div class="rk-rij" :style="{ width: BREEDTE + 'px' }">
        <div v-for="i in SLOTS" :key="'leeg' + i" class="rk-leeg" :style="{ left: (i - 1) * SW + 'px', width: BW + 'px' }" />
        <div
          v-for="e in beeld.rij"
          :key="e.id"
          class="rk-vak"
          :class="e.kl && 'rk-is-' + e.kl"
          :style="{ left: e.slot * SW + 'px', width: BW + 'px', transitionDelay: (e.wacht ?? 0) + 'ms' }"
        >{{ e.w }}</div>
        <div v-for="i in SLOTS" :key="'ix' + i" class="rk-index" :style="{ left: (i - 1) * SW + 'px', width: BW + 'px' }">{{ i - 1 }}</div>
      </div>
    </div>

    <div v-if="toonKeten" class="rk-blok">
      <div class="rk-kop" :style="{ width: BREEDTE + 'px' }">
        <span>Keten</span>
        <span v-if="props.taak !== 'namen'">stappen: <strong>{{ beeld.ketenStappen }}</strong></span>
      </div>
      <div class="rk-keten" :style="{ width: BREEDTE + 'px' }">
        <svg class="rk-pijlen" :width="BREEDTE" height="150" :viewBox="`0 0 ${BREEDTE} 150`">
          <defs>
            <marker :id="punt" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
            </marker>
          </defs>
          <TransitionGroup name="rk-pijl" tag="g">
            <line
              v-for="p in pijlen"
              :key="p.sleutel"
              :x1="p.x1" :y1="p.y1" :x2="p.x2" :y2="p.y2"
              :marker-end="`url(#${punt})`"
            />
          </TransitionGroup>
        </svg>
        <div
          class="rk-label-kop"
          :class="{ 'rk-is-kijk': beeld.kopMark }"
          :style="{ left: '8px', top: '0px' }"
        >kop</div>
        <div
          v-for="n in beeld.knopen"
          :key="n.id"
          class="rk-knoop"
          :class="n.kl && 'rk-is-' + n.kl"
          :style="{ left: n.x + 'px', top: n.y + 'px', width: NW + 'px', height: NH + 'px' }"
        >
          <span class="rk-naam">{{ n.w }}</span>
          <span class="rk-wijzer" :class="{ 'rk-is-markeer': beeld.wijzerMark === n.id }">
            <template v-if="n.naar === null">×</template>
            <template v-else>●</template>
          </span>
        </div>
        <div v-if="beeld.etiket" class="rk-etiket" :style="{ left: beeld.etiket.x + 'px', top: beeld.etiket.y + 'px', maxWidth: BREEDTE - beeld.etiket.x + 'px' }">
          {{ beeld.etiket.tekst }}
        </div>
      </div>
    </div>

    <p class="rk-gedachte">{{ beeld.gedachte }}</p>
  </div>
</template>

<style>
.rk { margin-top: 4px; }
.rk-blok { margin-bottom: 6px; }
.rk-kop {
  display: flex;
  justify-content: space-between;
  font-size: 18px;
  font-weight: 700;
  color: var(--c-moss);
  margin-bottom: 4px;
}
.rk-kop strong { color: var(--c-forest); font-size: 22px; }
.rk-rij { position: relative; height: 78px; }
.rk-leeg {
  position: absolute;
  top: 0;
  height: 52px;
  border: 2px dashed var(--c-sage);
  border-radius: var(--r-sm);
  box-sizing: border-box;
}
.rk-vak {
  position: absolute;
  top: 0;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sage);
  color: var(--c-ink);
  border-radius: var(--r-sm);
  font-size: 22px;
  font-weight: 700;
  box-sizing: border-box;
  transition: left 0.45s cubic-bezier(0.65, 0, 0.35, 1), background-color 0.3s ease;
}
.rk-index {
  position: absolute;
  top: 54px;
  text-align: center;
  font-size: 18px;
  color: var(--c-moss);
  font-variant-numeric: tabular-nums;
}
.rk-keten { position: relative; height: 150px; }
.rk-pijlen { position: absolute; left: 0; top: 0; color: var(--c-moss); overflow: visible; }
.rk-pijlen line { stroke: currentColor; stroke-width: 2.5; }
.rk-pijl-enter-active { transition: opacity 0.4s ease; }
.rk-pijl-enter-from { opacity: 0; }
.rk-knoop {
  position: absolute;
  display: flex;
  box-sizing: border-box;
  border-radius: var(--r-sm);
  background: var(--c-sage);
  color: var(--c-ink);
  overflow: hidden;
  font-weight: 700;
  font-size: 20px;
  transition: background-color 0.3s ease;
}
.rk-naam { flex: 1; display: flex; align-items: center; justify-content: center; }
.rk-wijzer {
  width: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-cream);
  color: var(--c-moss);
  font-size: 18px;
  margin: 4px;
  border-radius: 4px;
}
.rk-wijzer.rk-is-markeer { background: var(--c-sunflower); color: var(--c-ink); }
.rk-label-kop {
  position: absolute;
  width: 60px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 700;
  background: var(--c-moss);
  color: var(--c-cream);
  border-radius: var(--r-sm);
}
.rk-label-kop.rk-is-kijk { background: var(--c-sunflower); color: var(--c-ink); }
.rk-is-nieuw { background: var(--c-forest) !important; color: var(--c-cream) !important; }
.rk-is-nieuw .rk-wijzer { background: var(--c-sage); color: var(--c-forest); }
.rk-is-kijk { background: var(--c-sunflower) !important; color: var(--c-ink) !important; }
.rk-is-bezocht { box-shadow: inset 0 0 0 3px var(--c-sunflower); }
.rk-etiket {
  position: absolute;
  font-size: 18px;
  font-weight: 700;
  color: var(--c-forest);
  white-space: nowrap;
}
.slidev-layout p.rk-gedachte {
  font-size: var(--t-body);
  min-height: 2.7em;
  margin-top: 4px;
  max-width: 848px;
}
@container dia (max-width: 700px) {
  .rk-knoop { font-size: 16px; }
  .rk-vak { font-size: 16px; }
  .rk-wijzer { width: 20px; font-size: 16px; margin: 2px; }
  .rk-index, .rk-label-kop, .rk-kop { font-size: 16px; }
  .rk-label-kop { width: 48px; }
  .rk-etiket { font-size: 16px; white-space: normal; line-height: 1.15; }
}
</style>
