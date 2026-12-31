<script setup lang="ts">
/**
 * De TCP-handdruk en een verloren stuk dat opnieuw wordt gestuurd, als tijdlijn tussen een client
 * (links) en een server (rechts). Een klik is één stap: SYN, SYN-ACK, ACK, dan twee stukken
 * gegevens, waarvan het tweede verloren gaat, een time-out en de herhaling. De volgnummers worden
 * berekend uit de startgetallen en de lengte van de stukken. Het beeld hangt alleen af van het
 * kliknummer en onder het beeld staat per stap een zin.
 *
 * Zet `clicks: 9` op de slide.
 *
 *   <Handdruk />
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number; clientStart?: number; serverStart?: number; stukken?: string[] }>(), {
  at: 1, clientStart: 1000, serverStart: 5000, stukken: () => ['HAL', 'LO!'],
})
const { $clicks } = useSlideContext()

type Soort = 'heen' | 'terug' | 'wacht'
interface Regel { soort: Soort; kop: string; label: string; verloren?: boolean; fase: 'handdruk' | 'gegevens'; zin: string }

const begin = (i: number) => props.clientStart + 1 + props.stukken.slice(0, i).reduce((t, s) => t + s.length, 0)
const regels = computed<Regel[]>(() => {
  const [s1, s2] = props.stukken
  return [
    { soort: 'heen', kop: 'SYN', label: `SYN · mijn startgetal is ${props.clientStart}`, fase: 'handdruk',
      zin: `De klant begint met SYN: "ik wil een verbinding". Hij noemt zijn startgetal, ${props.clientStart}. Daarmee telt hij straks zijn tekens.` },
    { soort: 'terug', kop: 'SYN-ACK', label: `SYN-ACK · mijn startgetal is ${props.serverStart} · ik wacht op ${props.clientStart + 1}`, fase: 'handdruk',
      zin: `De server antwoordt met SYN-ACK: "goed, ik wil ook, en mijn startgetal is ${props.serverStart}". Met "ik wacht op ${props.clientStart + 1}" laat hij weten dat de SYN is aangekomen.` },
    { soort: 'heen', kop: 'ACK', label: `ACK · ik wacht op ${props.serverStart + 1}`, fase: 'handdruk',
      zin: `De klant bevestigt met ACK. Nu weten allebei dat de ander er is en luistert: de verbinding staat. Dit was de handdruk, met drie berichten.` },
    { soort: 'heen', kop: `${s1}`, label: `gegevens "${s1}" · volgnummer ${begin(0)}`, fase: 'gegevens',
      zin: `Nu gaan de gegevens. Het eerste stuk is "${s1}", ${s1.length} tekens, met volgnummer ${begin(0)}. Aan dat nummer ziet de server waar het stuk in het geheel hoort.` },
    { soort: 'terug', kop: 'ACK', label: `ACK · ik wacht op ${begin(1)}`, fase: 'gegevens',
      zin: `De server bevestigt: "ik wacht op ${begin(1)}", het eerstvolgende teken dat hij nog niet heeft. Daarmee zegt hij ook dat alles ervoor binnen is.` },
    { soort: 'heen', kop: `${s2}`, label: `gegevens "${s2}" · volgnummer ${begin(1)}`, verloren: true, fase: 'gegevens',
      zin: `Het tweede stuk, "${s2}", gaat onderweg verloren (het rode kruis). De server merkt niets, dus hij stuurt ook geen bevestiging.` },
    { soort: 'wacht', kop: 'time-out', label: 'geen ACK · time-out', fase: 'gegevens',
      zin: `De klant wacht op een bevestiging die niet komt. Na een vaste tijd, de time-out, neemt hij aan dat het stuk kwijt is.` },
    { soort: 'heen', kop: `${s2}`, label: `gegevens "${s2}" nog eens · volgnummer ${begin(1)}`, fase: 'gegevens',
      zin: `Hij stuurt "${s2}" opnieuw, met hetzelfde volgnummer ${begin(1)}. Zo komt het stuk op dezelfde plek in het geheel.` },
    { soort: 'terug', kop: 'ACK', label: `ACK · ik wacht op ${begin(2)}`, fase: 'gegevens',
      zin: `Nu komt het stuk aan. De server bevestigt: "ik wacht op ${begin(2)}". Alles is er, in de goede volgorde: ${props.stukken.join('')}.` },
  ]
})
const STAPPEN = 9
const stap = computed(() => Math.min(STAPPEN, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const zichtbaar = computed(() => regels.value.slice(0, stap.value))
const tekst = computed(() => stap.value === 0
  ? 'Twee computers willen gegevens uitwisselen. Eerst controleren ze of de ander er is. Dat gebeurt met een handdruk van drie korte berichten. Links de klant, dit is jouw computer, rechts de server.'
  : regels.value[stap.value - 1].zin)

// Breedte van het podium: 960 in de dia's. Op een smalle telefoon krijgt de tekening de breedte van het podium,
// blijven de letters op ware grootte en staat elk label op meer regels (gesplitst bij de middenpunt).
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => breedte.value < 700)
const W = computed(() => (smal.value ? breedte.value - 40 : 880))
const LX = computed(() => (smal.value ? 62 : 130))
const RX = computed(() => (smal.value ? W.value - 62 : 750))
const Y0 = computed(() => (smal.value ? 112 : 78))
const RIJ = computed(() => (smal.value ? 84 : 46))
const OP = computed(() => (smal.value ? 64 : 24))
const y = (i: number) => Y0.value + i * RIJ.value
const H = computed(() => Y0.value + 9 * RIJ.value + 6)
const regelsVan = (r: Regel) => {
  const d = r.label.split(' · ')
  if (r.soort === 'wacht') d[d.length - 1] += ': de klant wacht'
  return d
}
const verloren = (r: Regel) => !!r.verloren
const eindX = (r: Regel) => (verloren(r) ? LX.value + (RX.value - LX.value) * 0.62 : r.soort === 'heen' ? RX.value : LX.value)
const beginX = (r: Regel) => (r.soort === 'heen' ? LX.value : RX.value)
const bandHandAan = computed(() => stap.value >= 1)
const bandGegAan = computed(() => stap.value >= 4)
</script>

<template>
  <div class="hd">
    <svg :viewBox="`0 0 ${W} ${H}`" class="hd-svg" role="img" aria-label="Tijdlijn van de berichten tussen klant en server">
      <rect v-if="bandHandAan" x="6" :y="y(0) - OP" :width="W - 12" :height="3 * RIJ" rx="10" class="hd-band is-hand" />
      <rect v-if="bandGegAan" x="6" :y="y(3) - OP" :width="W - 12" :height="6 * RIJ" rx="10" class="hd-band is-geg" />
      <text v-if="bandHandAan" x="16" :y="smal ? y(0) - OP + 18 : y(0) - 4" class="hd-fase">Handdruk</text>
      <text v-if="bandGegAan" x="16" :y="smal ? y(3) - OP + 18 : y(3) - 4" class="hd-fase">Gegevens</text>
      <text :x="LX" y="22" text-anchor="middle" class="hd-naam">Klant</text>
      <text :x="RX" y="22" text-anchor="middle" class="hd-naam">Server</text>
      <line :x1="LX" y1="30" :x2="LX" :y2="H" class="hd-lijn" />
      <line :x1="RX" y1="30" :x2="RX" :y2="H" class="hd-lijn" />
      <g v-for="(r, i) in zichtbaar" :key="i" :class="{ 'is-nu': i === stap - 1 }">
        <template v-if="r.soort !== 'wacht'">
          <line :x1="beginX(r)" :y1="y(i) - 6" :x2="eindX(r)" :y2="y(i) + 8" class="hd-pijl" :class="{ 'is-weg': verloren(r), 'is-terug': r.soort === 'terug' }" />
          <polygon v-if="!verloren(r)" :points="r.soort === 'heen' ? `${RX},${y(i) + 8} ${RX - 12},${y(i) + 1} ${RX - 11},${y(i) + 13}` : `${LX},${y(i) + 8} ${LX + 12},${y(i) + 1} ${LX + 11},${y(i) + 13}`" class="hd-punt" :class="{ 'is-terug': r.soort === 'terug' }" />
          <g v-else>
            <line :x1="eindX(r) - 7" :y1="y(i) + 1" :x2="eindX(r) + 7" :y2="y(i) + 15" class="hd-kruis" />
            <line :x1="eindX(r) + 7" :y1="y(i) + 1" :x2="eindX(r) - 7" :y2="y(i) + 15" class="hd-kruis" />
          </g>
          <text v-if="!smal" :x="(LX + RX) / 2" :y="y(i) - 11" text-anchor="middle" class="hd-label" :class="{ 'is-weg': verloren(r) }">{{ r.label }}</text>
          <text v-else :x="(LX + RX) / 2" :y="y(i) - 11 - (regelsVan(r).length - 1) * 19" text-anchor="middle" class="hd-label" :class="{ 'is-weg': verloren(r) }">
            <tspan v-for="(l, k) in regelsVan(r)" :key="k" :x="(LX + RX) / 2" :dy="k === 0 ? 0 : 19">{{ l }}</tspan>
          </text>
        </template>
        <template v-else>
          <rect :x="LX - 8" :y="y(i) - 20" width="16" :height="smal ? 44 : 34" rx="6" class="hd-wacht" />
          <text v-if="!smal" :x="LX + 20" :y="y(i) + 4" class="hd-label is-wacht">{{ r.label }}: de klant wacht</text>
          <text v-else :x="LX + 20" :y="y(i) - 6" class="hd-label is-wacht">
            <tspan v-for="(l, k) in regelsVan(r)" :key="k" :x="LX + 20" :dy="k === 0 ? 0 : 19">{{ l }}</tspan>
          </text>
        </template>
      </g>
    </svg>
    <p class="hd-tekst" aria-live="polite">{{ tekst }}</p>
  </div>
</template>

<style scoped>
.hd { width: 100%; max-width: 880px; }
.hd-svg { width: 100%; height: auto; display: block; }
.hd-band { fill: color-mix(in srgb, var(--c-ink) 5%, transparent); }
.hd-band.is-hand { fill: color-mix(in srgb, var(--c-sunflower) 18%, transparent); }
.hd-fase { font-size: 14px; font-weight: 800; fill: var(--c-muted); }
.hd-naam { font-size: 19px; font-weight: 800; fill: var(--c-ink); }
.hd-lijn { stroke: color-mix(in srgb, var(--c-ink) 30%, transparent); stroke-width: 3; stroke-dasharray: 3 6; }
.hd-pijl { stroke: var(--c-ink); stroke-width: 3; }
.hd-pijl.is-terug { stroke: var(--c-moss); }
.hd-pijl.is-weg { stroke: #d62828; stroke-dasharray: 6 5; }
.hd-punt { fill: var(--c-ink); }
.hd-punt.is-terug { fill: var(--c-moss); }
.hd-kruis { stroke: #d62828; stroke-width: 4; stroke-linecap: round; }
.hd-label { font-size: 14.5px; font-weight: 700; fill: var(--c-ink); }
.hd-label.is-weg { fill: #A4262C; }
.hd-label.is-wacht { fill: #7a4e00; }
.hd-wacht { fill: var(--c-sunflower); }
.is-nu .hd-pijl, .is-nu .hd-label { stroke-width: 4.5; }
.is-nu .hd-label { font-size: 16px; }
.hd-tekst { margin: 8px 0 0; font-size: 19px; line-height: 1.4; min-height: 4.2em; }
@container dia (max-width: 700px) {
  .hd-fase, .hd-naam, .hd-label, .is-nu .hd-label { font-size: 16px; }
}
</style>
