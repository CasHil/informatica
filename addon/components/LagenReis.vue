<script setup lang="ts">
/**
 * Het lagenmodel aan het werk: één pakketje van de laptop van Sam, via een router, naar de server.
 * Bij de verzender zet elke laag van boven naar beneden een eigen kop voor het bericht, de router
 * kijkt alleen in de onderste twee lagen (en wisselt de verbindingskop: wifi eruit, kabel erin), en
 * bij de server haalt elke laag van onder naar boven zijn eigen kop er weer af. Een klik is één stap;
 * het beeld hangt alleen af van het kliknummer.
 *
 *   <LagenReis />            zet `clicks: 13` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const STAPPEN = 13
const stap = computed(() => Math.min(STAPPEN, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

type Laag = 'toe' | 'tra' | 'int' | 'ver'
const LAGEN: { id: Laag; naam: string; klus: string }[] = [
  { id: 'toe', naam: 'Toepassing', klus: 'wat je wilt zeggen' },
  { id: 'tra', naam: 'Transport', klus: 'voor welk programma' },
  { id: 'int', naam: 'Internet', klus: 'naar welk apparaat' },
  { id: 'ver', naam: 'Verbinding', klus: 'naar de buurman' },
]
type Plek = 'laptop' | 'router' | 'server'
const APPARATEN: { id: Plek; naam: string; x: number; lagen: Laag[] }[] = [
  { id: 'laptop', naam: 'Laptop van Sam', x: 20, lagen: ['toe', 'tra', 'int', 'ver'] },
  { id: 'router', naam: 'Router', x: 330, lagen: ['int', 'ver'] },
  { id: 'server', naam: 'Server van school', x: 640, lagen: ['toe', 'tra', 'int', 'ver'] },
]
const BREED_APP = 220
const RIJ = 58
const TOP = 34
const rijY = (l: Laag) => TOP + LAGEN.findIndex((x) => x.id === l) * RIJ

// The parts of the packet, outside first.
type Kop = 'wifi' | 'kabel' | 'int' | 'tra' | 'msg'
const KOPPEN: Record<Kop, { tekst: string; laag: Laag; breed: number }> = {
  wifi: { tekst: 'wifi → router', laag: 'ver', breed: 118 },
  kabel: { tekst: 'kabel → server', laag: 'ver', breed: 124 },
  int: { tekst: 'aan: server · van: Sam', laag: 'int', breed: 178 },
  tra: { tekst: 'poort 443', laag: 'tra', breed: 92 },
  msg: { tekst: 'GET /rooster', laag: 'toe', breed: 116 },
}

interface Beeld { plek: Plek | 'wifi' | 'kabel'; laag?: Laag; pakket: Kop[]; nieuw?: Kop; weg?: Kop; leest?: Kop; dicht?: Kop[]; tekst: string }
const BEELDEN: Beeld[] = [
  { plek: 'laptop', pakket: [], tekst: 'Sam wil het rooster van school zien. Zijn vraag moet van zijn laptop via een router naar de server van school. Elk apparaat werkt in lagen, en elke laag heeft één klus.' },
  { plek: 'laptop', laag: 'toe', pakket: ['msg'], nieuw: 'msg', tekst: 'Toepassing: de browser schrijft de vraag zelf: GET /rooster, oftewel "geef mij de pagina rooster".' },
  { plek: 'laptop', laag: 'tra', pakket: ['tra', 'msg'], nieuw: 'tra', tekst: 'Transport: zet er een kop voor met poortnummer 443. Daaraan ziet de server straks welk programma de vraag krijgt: de webserver.' },
  { plek: 'laptop', laag: 'int', pakket: ['int', 'tra', 'msg'], nieuw: 'int', tekst: 'Internet: zet er een kop voor met het adres van de server en van Sam. Met dat adres vindt het pakketje de weg over het hele internet.' },
  { plek: 'laptop', laag: 'ver', pakket: ['wifi', 'int', 'tra', 'msg'], nieuw: 'wifi', tekst: 'Verbinding: zet er nog een kop voor: via wifi naar de router. Deze laag regelt alleen de stap naar het volgende apparaat.' },
  { plek: 'wifi', pakket: ['wifi', 'int', 'tra', 'msg'], tekst: 'Het pakketje gaat via wifi naar de router: drie koppen en het bericht, als een brief in drie enveloppen.' },
  { plek: 'router', laag: 'ver', pakket: ['int', 'tra', 'msg'], weg: 'wifi', tekst: 'Router, laag Verbinding: de wifi-kop heeft zijn werk gedaan en gaat eraf.' },
  { plek: 'router', laag: 'int', pakket: ['int', 'tra', 'msg'], leest: 'int', dicht: ['tra', 'msg'], tekst: 'Router, laag Internet: leest alleen het adres. Naar de server? Dan de kabel rechts. De rest maakt de router niet open: die heeft geen lagen Transport en Toepassing.' },
  { plek: 'router', laag: 'ver', pakket: ['kabel', 'int', 'tra', 'msg'], nieuw: 'kabel', tekst: 'Router, laag Verbinding: zet er een nieuwe kop voor, nu voor de kabel naar de server. Alleen deze kop is veranderd.' },
  { plek: 'kabel', pakket: ['kabel', 'int', 'tra', 'msg'], tekst: 'Het pakketje gaat via de kabel naar de server.' },
  { plek: 'server', laag: 'ver', pakket: ['int', 'tra', 'msg'], weg: 'kabel', tekst: 'Server, laag Verbinding: de kabel-kop gaat eraf.' },
  { plek: 'server', laag: 'int', pakket: ['tra', 'msg'], weg: 'int', tekst: 'Server, laag Internet: het adres klopt, dit pakketje is voor mij. Ook deze kop gaat eraf.' },
  { plek: 'server', laag: 'tra', pakket: ['msg'], weg: 'tra', tekst: 'Server, laag Transport: poort 443, dus het bericht gaat naar de webserver.' },
  { plek: 'server', laag: 'toe', pakket: ['msg'], leest: 'msg', tekst: 'Server, laag Toepassing: de webserver leest GET /rooster en stuurt het rooster op dezelfde manier terug. Elke laag las alleen zijn eigen kop.' },
]
const beeld = computed(() => BEELDEN[stap.value])

const pakBreed = computed(() => beeld.value.pakket.reduce((t, k) => t + KOPPEN[k].breed + 4, 0))
const BAND = 880
const pakX = computed(() => {
  const p = beeld.value.plek
  const midden = p === 'wifi' ? 285 : p === 'kabel' ? 595 : APPARATEN.find((a) => a.id === p)!.x + BREED_APP / 2
  return Math.max(0, Math.min(BAND - pakBreed.value, midden - pakBreed.value / 2))
})
const actief = (a: Plek, l: Laag) => beeld.value.plek === a && beeld.value.laag === l
const kleur = (l: Laag) => `is-${l}`
</script>

<template>
  <div class="lr">
    <div class="lr-veld">
      <div v-for="a in APPARATEN" :key="a.id" class="lr-app" :style="{ left: `${a.x}px` }">
        <div class="lr-naam">{{ a.naam }}</div>
        <div
          v-for="l in LAGEN" :key="l.id"
          class="lr-laag" :class="[kleur(l.id), { 'is-actief': actief(a.id, l.id), 'is-leeg': !a.lagen.includes(l.id) }]"
          :style="{ top: `${rijY(l.id)}px` }"
        >
          <template v-if="a.lagen.includes(l.id)"><b>{{ l.naam }}</b><span>{{ l.klus }}</span></template>
        </div>
      </div>
      <!-- the two hops -->
      <svg class="lr-draad" viewBox="0 0 880 30" width="880" height="30" aria-hidden="true">
        <path d="M 240 15 q 12 -10 24 0 t 24 0 t 24 0 t 24 0" class="lr-wifi" :class="{ 'is-aan': beeld.plek === 'wifi' }" />
        <line x1="550" y1="15" x2="640" y2="15" class="lr-kabel" :class="{ 'is-aan': beeld.plek === 'kabel' }" />
        <text x="276" y="29" text-anchor="middle">wifi</text>
        <text x="595" y="29" text-anchor="middle">kabel</text>
      </svg>
      <div class="lr-band">
        <div class="lr-pakket" role="img" :style="{ transform: `translateX(${pakX}px)` }" :aria-label="`Pakketje: ${beeld.pakket.map((k) => KOPPEN[k].tekst).join(', ')}`">
          <TransitionGroup name="lr-kop">
            <span
              v-for="k in beeld.pakket" :key="k"
              class="lr-kop" :class="[kleur(KOPPEN[k].laag), { 'is-nieuw': beeld.nieuw === k, 'is-leest': beeld.leest === k, 'is-dicht': beeld.dicht?.includes(k) }]"
              :style="{ width: `${KOPPEN[k].breed}px` }"
            >{{ KOPPEN[k].tekst }}</span>
          </TransitionGroup>
        </div>
        <span v-if="beeld.weg" class="lr-weg" :style="{ transform: `translateX(${pakX - 8}px)` }">− {{ KOPPEN[beeld.weg].tekst }}</span>
      </div>
    </div>
    <p class="lr-tekst">{{ beeld.tekst }}</p>
  </div>
</template>

<style>
.lr { width: 880px; margin-top: 4px; }
.lr-veld { position: relative; height: 368px; }
.lr-app { position: absolute; top: 0; width: 220px; }
.lr-naam { font-weight: 800; font-size: 18px; color: var(--c-ink, #1b1f1c); text-align: center; }
.lr-laag { position: absolute; left: 0; width: 220px; height: 50px; box-sizing: border-box; border-radius: 12px; padding: 5px 12px; display: flex; flex-direction: column; justify-content: center; line-height: 1.15; transition: box-shadow 300ms ease, transform 300ms ease, opacity 300ms ease; }
.lr-laag b { font-size: 17px; font-weight: 800; }
.lr-laag span { font-size: 14px; }
.lr-laag.is-leeg { background: transparent; border: 2px dashed rgb(27 31 28 / 0.15); }
.lr-laag.is-toe, .lr-kop.is-toe { background: #f2b705; color: #1b1f1c; }
.lr-laag.is-tra, .lr-kop.is-tra { background: #b8cfb0; color: #1b1f1c; }
.lr-laag.is-int, .lr-kop.is-int { background: #3f6a4b; color: #f5efe0; }
.lr-laag.is-ver, .lr-kop.is-ver { background: #1e3a2b; color: #f5efe0; }
.lr-laag.is-leeg { background: transparent !important; }
.lr-laag.is-actief { box-shadow: 0 0 0 4px #fffdf6, 0 0 0 7px #d62828; transform: scale(1.03); }
.lr-draad { position: absolute; left: 0; top: 262px; overflow: visible; }
.lr-draad path, .lr-draad line { fill: none; stroke: #8a877c; stroke-width: 3; transition: stroke 300ms ease; }
.lr-draad .is-aan { stroke: #a4262c; }
.lr-draad text { font-size: 13px; fill: #625f55; }
.lr-band { position: absolute; left: 0; top: 304px; width: 880px; height: 56px; }
.lr-pakket { position: absolute; left: 0; top: 4px; display: flex; gap: 4px; transition: transform 700ms cubic-bezier(0.32, 0.72, 0, 1); }
.lr-kop { display: inline-flex; align-items: center; justify-content: center; height: 40px; border-radius: 8px; font-size: 14px; font-weight: 700; white-space: nowrap; box-sizing: border-box; transition: opacity 300ms ease, box-shadow 300ms ease; }
.lr-kop.is-nieuw { box-shadow: 0 0 0 3px #d62828; }
.lr-kop.is-leest { box-shadow: 0 0 0 3px #d62828; }
/* Dicht: de router kijkt hier niet in. Geen doorzichtigheid (WCAG AA), maar een lege, gestippelde kop. */
.lr-kop.is-dicht { background: #F5EFE0 !important; color: #625F55 !important; border: 2px dashed #625F55; }
.lr-kop-enter-active, .lr-kop-leave-active { transition: opacity 400ms ease, transform 400ms ease; }
.lr-kop-enter-from { opacity: 0; transform: translateY(-24px); }
.lr-kop-leave-to { opacity: 0; transform: translateY(24px); }
.lr-kop-leave-active { position: absolute; }
.lr-weg { position: absolute; top: 44px; left: 0; font-size: 13px; color: #d62828; font-weight: 700; white-space: nowrap; }
.slidev-layout p.lr-tekst { margin: 8px 0 0; font-size: 20px; line-height: 1.4; min-height: 3em; }
@media (prefers-reduced-motion: reduce) { .lr-pakket, .lr-kop, .lr-laag, .lr-kop-enter-active, .lr-kop-leave-active { transition: none; } }
</style>
