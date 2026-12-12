<script setup lang="ts">
/**
 * Een keten van gevolgen: links de techniek, in het midden de eerste gevolgen,
 * rechts de vervolggevolgen. Het beeld hangt alleen af van het kliknummer.
 *
 * modus 'bouw':  klik i laat knoop i zien (knoop 0 staat er altijd). clicks = aantal knopen min 1.
 * modus 'label': alle knopen staan er; klik i laat het label en de aanname van knoop i zien
 *                (knoop 0 heeft geen label). clicks = aantal knopen min 1.
 *
 * set: 'auto' (de auto) of 'bus' (bussen zonder chauffeur). knoop: { tekst, kol (0, 1 of 2), r1, r2 (rijen van het raster, r2 telt niet mee),
 *          label?: 'zeker' | 'waarschijnlijk' | 'mogelijk', aanname?: string }
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Knoop {
  tekst: string
  kol: 0 | 1 | 2
  r1: number
  r2: number
  label?: 'zeker' | 'waarschijnlijk' | 'mogelijk'
  aanname?: string
}

const sets: Record<string, Knoop[]> = {
  auto: [
    { tekst: 'De auto wordt betaalbaar voor gezinnen', kol: 0, r1: 0, r2: 4 },
    { tekst: 'Mensen kunnen verder van hun werk wonen', kol: 1, r1: 0, r2: 2 },
    { tekst: 'Winkels hoeven niet meer in het centrum', kol: 1, r1: 2, r2: 4 },
    { tekst: 'Nieuwe woonwijken buiten de stad', kol: 2, r1: 0, r2: 1 },
    { tekst: 'Elke ochtend en avond files', kol: 2, r1: 1, r2: 2 },
    { tekst: 'Grote winkels langs de snelweg', kol: 2, r1: 2, r2: 4 },
  ],
  bus: [
    { tekst: 'Bussen rijden zonder chauffeur', kol: 0, r1: 0, r2: 4 },
    { tekst: 'Een buskilometer wordt goedkoper', kol: 1, r1: 0, r2: 2, label: 'zeker', aanname: 'er zit echt niemand achter het stuur' },
    { tekst: 'Er zijn minder buschauffeurs nodig', kol: 1, r1: 2, r2: 4, label: 'waarschijnlijk', aanname: 'bussen zonder chauffeur worden gewoon' },
    { tekst: 'Dorpen krijgen vaker een bus', kol: 2, r1: 0, r2: 2, label: 'mogelijk', aanname: 'de gemeente geeft het geld aan meer ritten uit' },
    { tekst: 'Nieuw werk: meekijken op afstand', kol: 2, r1: 2, r2: 4, label: 'mogelijk', aanname: 'de regels eisen dat iemand meekijkt' },
  ],
}

const props = withDefaults(defineProps<{
  set: 'auto' | 'bus'
  modus?: 'bouw' | 'label'
  rijen?: number
}>(), { modus: 'bouw', rijen: 4 })
const knopen = computed(() => sets[props.set])

const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)
const zichtbaar = (i: number) => props.modus === 'label' || klik.value >= i
const toonLabel = (i: number) => props.modus === 'label' && i > 0 && klik.value >= i
const nieuw = (i: number) => (props.modus === 'bouw' ? klik.value === i : klik.value === i)
</script>

<template>
  <div class="gk" :style="{ '--gk-rijen': rijen }">
    <div class="gk-kop gk-k0">Techniek</div>
    <div class="gk-kop gk-k1">Eerste gevolg</div>
    <div class="gk-kop gk-k2">Vervolggevolg</div>
    <div
      v-for="(k, i) in knopen"
      :key="i"
      class="gk-knoop"
      :class="[`gk-k${k.kol}`, { 'is-zichtbaar': zichtbaar(i), 'is-nieuw': nieuw(i), 'is-root': k.kol === 0 }]"
      :style="{ gridColumn: k.kol + 1, gridRow: `${k.r1 + 2} / ${k.r2 + 2}` }"
    >
      <span class="gk-tekst">{{ k.tekst }}</span>
      <span v-if="toonLabel(i) && k.label" class="gk-chip" :class="`gk-l-${k.label}`">{{ k.label }}</span>
      <span v-if="toonLabel(i) && k.aanname" class="gk-aanname">als: {{ k.aanname }}</span>
    </div>
  </div>
</template>

<style>
.gk {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-rows: auto repeat(var(--gk-rijen), 1fr);
  column-gap: 44px;
  row-gap: 12px;
  height: 360px;
  margin-top: 6px;
}
.gk-kop {
  grid-row: 1;
  font-size: 16px;
  font-weight: 700;
  color: var(--c-moss);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.gk-kop.gk-k0 { grid-column: 1; }
.gk-kop.gk-k1 { grid-column: 2; }
.gk-kop.gk-k2 { grid-column: 3; }
.gk-knoop {
  position: relative;
  align-self: stretch;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  padding: 8px 14px;
  border-radius: var(--r-sm);
  background: var(--c-sage);
  color: var(--c-ink);
  opacity: 0;
  transform: translateX(-10px);
  transition: opacity 0.35s ease, transform 0.35s ease;
}
.gk-knoop.is-zichtbaar { opacity: 1; transform: none; }
.gk-knoop.is-root { background: var(--c-forest); color: var(--c-cream); }
.gk-knoop.is-nieuw:not(.is-root) { box-shadow: inset 0 0 0 3px var(--c-sunflower); }
.gk-knoop.gk-k1::before,
.gk-knoop.gk-k2::before {
  content: '→';
  position: absolute;
  left: -34px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 28px;
  font-weight: 700;
  color: var(--c-forest);
}
.gk-tekst { font-size: 21px; font-weight: 700; line-height: 1.2; }
.gk-aanname { font-size: 15px; line-height: 1.2; }
.gk-chip {
  align-self: flex-start;
  font-size: 15px;
  font-weight: 700;
  padding: 1px 9px;
  border-radius: 99px;
}
.gk-l-zeker { background: var(--c-forest); color: var(--c-cream); }
.gk-l-waarschijnlijk { background: var(--c-moss); color: var(--c-cream); }
.gk-l-mogelijk { background: var(--c-sunflower); color: var(--c-ink); }
@media (prefers-reduced-motion: reduce) {
  .gk-knoop { transition: none; }
}
@container dia (max-width: 700px) {
.gk { column-gap: 30px; height: auto; min-height: 360px; }
.gk-kop { text-transform: none; letter-spacing: 0; }
.gk-knoop { padding: 8px; }
.gk-knoop.gk-k1::before, .gk-knoop.gk-k2::before { left: -24px; font-size: 22px; }
.gk-tekst { font-size: 17px; }
.gk-aanname { font-size: 16px; }
.gk-chip { font-size: 16px; padding: 1px 6px; }
}
</style>
