<script setup lang="ts">
/**
 * De reis van Noor bij Fietsklaar (verzonnen app voor een afspraak bij een fietsenmaker):
 * vijf stappen, per stap wat ze doet, denkt en voelt, en een gevoelslijn.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   fase="lijnen"   (clicks: 2)  klik 0 lege assen, klik 1 vier verzonnen lijnen van leerlingen,
 *                                klik 2 de band om stap 3 en de zin eronder
 *   fase="rijen"    (clicks: 3)  klik 1 rij Doen, klik 2 rij Denkt, klik 3 rij Voelt
 *   fase="dal"      (clicks: 3)  alle rijen staan; klik 1 de gevoelslijn, klik 2 het dalpunt, klik 3 de oorzaak
 *   fase="idee"     (clicks: 3)  lijn en dalpunt staan; klik 1 het ontwerpidee, klik 2 het effect, klik 3 het meetteken
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = defineProps<{ fase: 'lijnen' | 'rijen' | 'dal' | 'idee' }>()
const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))

const stappen = ['Band is lek', 'Werkplaats zoeken', 'Afspraak maken', 'Fiets brengen', 'Fiets ophalen']
const doen = ['Bekijkt de band', 'Zoekt op haar telefoon', 'Vult het formulier in', 'Loopt met de fiets erheen', 'Betaalt en fietst weg']
const denkt = ['Dit past nu niet', 'Wie is open en dichtbij?', 'Waarom een account? Wat is een framenummer?', 'Hoe lang moet ik wachten?', 'Dat valt mee']
const voelt = ['Geïrriteerd', 'Neutraal', 'Gefrustreerd', 'Onzeker', 'Opgelucht']
const score = [2, 3, 1, 3, 5]
const klas = [
  [2, 3, 1, 3, 5],
  [1, 3, 2, 4, 5],
  [2, 4, 1, 2, 4],
  [3, 3, 2, 3, 5],
]

// Narrow stage (/vis/ on a phone): a narrower drawing, so its text keeps its size.
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => breedte.value < 700)
const W = computed(() => (smal.value ? 340 : 790))
const M = computed(() => (smal.value ? 64 : 90))
const H = props.fase === 'dal' ? 112 : 150
const kolom = computed(() => W.value / 5)
const x = (i: number) => (i + 0.5) * kolom.value
const y = (s: number) => H - 16 - (s - 1) * (H - 46) / 4
const pad = (rij: number[]) => rij.map((s, i) => `${i ? 'L' : 'M'}${x(i)},${y(s)}`).join(' ')

const rijenZicht = computed(() => props.fase === 'rijen' ? klik.value : props.fase === 'dal' ? 3 : 0)
const metRijen = computed(() => props.fase === 'rijen' || props.fase === 'dal')
const lijnZicht = computed(() => props.fase === 'idee' || (props.fase === 'dal' && klik.value >= 1))
const klasZicht = computed(() => props.fase === 'lijnen' && klik.value >= 1)
const bandZicht = computed(() => props.fase === 'lijnen' && klik.value >= 2)
const dalZicht = computed(() => props.fase === 'idee' || (props.fase === 'dal' && klik.value >= 2))
const oorzaakZicht = computed(() => props.fase === 'dal' && klik.value >= 3)
const kleuren = ['var(--c-forest)', 'var(--c-moss)', 'var(--c-ink)', 'var(--c-forest)']
const streep = ['none', 'none', 'none', '8 6']
</script>

<template>
  <div class="rs">
    <div class="rs-kop">
      <span />
      <b v-for="(s, i) in stappen" :key="i" :class="{ 'is-dal': dalZicht && i === 2, 'is-band': bandZicht && i === 2 }">{{ i + 1 }} {{ s }}</b>
    </div>
    <template v-if="metRijen">
      <div class="rs-rij" :class="{ 'is-zicht': rijenZicht >= 1 }">
        <span class="rs-etiket">Doet</span>
        <span v-for="(t, i) in doen" :key="i">{{ t }}</span>
      </div>
      <div class="rs-rij" :class="{ 'is-zicht': rijenZicht >= 2 }">
        <span class="rs-etiket">Denkt</span>
        <span v-for="(t, i) in denkt" :key="i" :class="{ 'is-oorzaak': oorzaakZicht && i === 2 }">{{ t }}</span>
      </div>
      <div class="rs-rij" :class="{ 'is-zicht': rijenZicht >= 3 }">
        <span class="rs-etiket">Voelt</span>
        <span v-for="(t, i) in voelt" :key="i">{{ t }}</span>
      </div>
    </template>
    <svg v-if="props.fase !== 'rijen'" class="rs-grafiek" :style="{ height: H + 'px' }" :viewBox="`0 0 ${W + M} ${H}`" role="img" aria-label="Gevoelslijn per stap">
      <g :transform="`translate(${M},0)`">
        <rect v-if="props.fase === 'lijnen'" :x="2 * kolom" y="0" :width="kolom" :height="H" class="rs-band" :class="{ 'is-zicht': bandZicht }" />
        <line v-for="s in 5" :key="s" x1="0" :x2="W" :y1="y(s)" :y2="y(s)" class="rs-raster" />
        <template v-if="props.fase === 'lijnen'">
          <path v-for="(r, k) in klas" :key="k" :d="pad(r)" class="rs-lijn rs-dun" :class="{ 'is-zicht': klasZicht }" :style="{ stroke: kleuren[k], strokeDasharray: streep[k] }" />
        </template>
        <template v-else>
          <path :d="pad(score)" class="rs-lijn" :class="{ 'is-zicht': lijnZicht }" />
          <circle v-for="(s, i) in score" :key="i" :cx="x(i)" :cy="y(s)" r="6" class="rs-punt" :class="{ 'is-zicht': lijnZicht, 'is-dal': dalZicht && i === 2 }" />
        </template>
      </g>
      <text v-for="i in 5" :key="'nr' + i" :x="M + x(i - 1)" :y="H - 1" text-anchor="middle" class="rs-nr">{{ i }}</text>
      <text :x="M - 8" :y="y(5) + 5" text-anchor="end" class="rs-as">blij</text>
      <text :x="M - 8" :y="y(1) + 5" text-anchor="end" class="rs-as">boos</text>
    </svg>
    <p v-if="props.fase === 'lijnen'" class="rs-zin" :class="{ 'is-zicht': bandZicht }">Drie van de vier zakken het diepst bij stap 3.</p>
    <p v-if="props.fase === 'dal'" class="rs-zin" :class="{ 'is-zicht': oorzaakZicht }">De oorzaak van het dalpunt staat in wat ze denkt.</p>
    <div v-if="props.fase === 'idee'" class="rs-idee">
      <div class="rs-kaart" :class="{ 'is-zicht': klik >= 1 }"><b>Ontwerpidee</b>Afspraak zonder account. Het framenummer is niet verplicht.</div>
      <div class="rs-kaart" :class="{ 'is-zicht': klik >= 2 }"><b>Effect</b>Op doen: minder stappen. Op voelen: minder ergernis.</div>
      <div class="rs-kaart" :class="{ 'is-zicht': klik >= 3 }"><b>Meetteken in de test</b>Aantal tikken tot de bevestiging. Haakt de tester af?</div>
    </div>
  </div>
</template>

<style>
.rs { width: 880px; margin-top: 4px; }
.rs-kop, .rs-rij { display: grid; grid-template-columns: 90px repeat(5, 1fr); }
.rs-kop b { font-size: 19px; line-height: 1.15; color: var(--c-forest); padding: 4px 6px 6px; border-bottom: 3px solid var(--c-forest); transition: background 0.4s; }
.rs-kop b.is-dal, .rs-kop b.is-band { background: var(--c-sunflower); }
.rs-rij { font-size: 18px; line-height: 1.2; opacity: 0; transition: opacity 0.4s; border-bottom: 1px solid var(--c-sage); }
.rs-rij.is-zicht { opacity: 1; }
.rs-rij span { padding: 6px; min-height: 52px; }
.rs-rij .rs-etiket { font-weight: 700; color: var(--c-moss); }
.rs-rij .is-oorzaak { box-shadow: inset 0 0 0 3px var(--c-sunflower); border-radius: 4px; }
.rs-grafiek { display: block; width: 880px; height: 150px; margin-top: 0; }
.rs-raster { stroke: var(--c-sage); stroke-width: 1; }
.rs-band { fill: var(--c-sunflower); opacity: 0; transition: opacity 0.4s; }
.rs-band.is-zicht { opacity: 0.35; }
.rs-lijn { fill: none; stroke: var(--c-forest); stroke-width: 4; stroke-linejoin: round; opacity: 0; transition: opacity 0.5s; }
.rs-lijn.rs-dun { stroke-width: 3; }
.rs-lijn.is-zicht { opacity: 1; }
.rs-punt { fill: var(--c-forest); opacity: 0; transition: opacity 0.5s; }
.rs-punt.is-zicht { opacity: 1; }
.rs-punt.is-dal { fill: var(--c-sunflower); stroke: var(--c-forest); stroke-width: 3; r: 9; }
.rs-nr { display: none; }
.rs-as { font-size: 17px; fill: var(--c-moss); font-weight: 700; }
.slidev-layout p.rs-zin { font-size: 22px; margin: 6px 0 0; opacity: 0; transition: opacity 0.4s; }
.slidev-layout p.rs-zin.is-zicht { opacity: 1; }
.rs-idee { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 8px; }
.rs-kaart { font-size: 19px; line-height: 1.25; padding: 10px 14px; background: #F3EDDD; border-left: 6px solid var(--c-forest); border-radius: 0 var(--r-sm) var(--r-sm) 0; opacity: 0; transform: translateY(-6px); transition: opacity 0.4s, transform 0.4s; }
.rs-kaart b { display: block; color: var(--c-forest); font-size: 17px; margin-bottom: 2px; }
.rs-kaart.is-zicht { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .rs-rij, .rs-lijn, .rs-punt, .rs-band, .rs-kaart, .rs-kop b, .slidev-layout p.rs-zin { transition: none; } }
@container dia (max-width: 700px) {
.rs { width: 100%; display: flex; flex-direction: column; }
.rs-kop, .rs-rij { display: contents; }
.rs-kop > span, .rs-rij .rs-etiket { display: none; }
.rs-kop b { font-size: 19px; margin-top: 10px; }
.rs-rij { border-bottom: 0; }
.rs-rij span { opacity: 0; padding: 3px 6px 3px 16px; min-height: 0; transition: opacity 0.4s; }
.rs-rij.is-zicht span { opacity: 1; }
.rs-rij span::before { font-weight: 700; color: var(--c-moss); }
.rs-rij:nth-of-type(2) span::before { content: 'Doet: '; }
.rs-rij:nth-of-type(3) span::before { content: 'Denkt: '; }
.rs-rij:nth-of-type(4) span::before { content: 'Voelt: '; }
.rs-grafiek, .slidev-layout p.rs-zin, .rs-idee { order: 100; }
.rs-grafiek { width: 100%; height: auto !important; margin-top: 10px; }
.rs-nr { display: inline; font-size: 17px; fill: var(--c-moss); font-weight: 700; }
.rs-idee { grid-template-columns: 1fr; }
.rs-kaart { font-size: 18px; }
.rs-kaart b { font-size: 18px; }
.rs-kop b:nth-of-type(1) { order: 0; }
.rs-rij:nth-of-type(2) span:nth-of-type(2) { order: 1; }
.rs-rij:nth-of-type(3) span:nth-of-type(2) { order: 2; }
.rs-rij:nth-of-type(4) span:nth-of-type(2) { order: 3; }
.rs-kop b:nth-of-type(2) { order: 10; }
.rs-rij:nth-of-type(2) span:nth-of-type(3) { order: 11; }
.rs-rij:nth-of-type(3) span:nth-of-type(3) { order: 12; }
.rs-rij:nth-of-type(4) span:nth-of-type(3) { order: 13; }
.rs-kop b:nth-of-type(3) { order: 20; }
.rs-rij:nth-of-type(2) span:nth-of-type(4) { order: 21; }
.rs-rij:nth-of-type(3) span:nth-of-type(4) { order: 22; }
.rs-rij:nth-of-type(4) span:nth-of-type(4) { order: 23; }
.rs-kop b:nth-of-type(4) { order: 30; }
.rs-rij:nth-of-type(2) span:nth-of-type(5) { order: 31; }
.rs-rij:nth-of-type(3) span:nth-of-type(5) { order: 32; }
.rs-rij:nth-of-type(4) span:nth-of-type(5) { order: 33; }
.rs-kop b:nth-of-type(5) { order: 40; }
.rs-rij:nth-of-type(2) span:nth-of-type(6) { order: 41; }
.rs-rij:nth-of-type(3) span:nth-of-type(6) { order: 42; }
.rs-rij:nth-of-type(4) span:nth-of-type(6) { order: 43; }
}
</style>
