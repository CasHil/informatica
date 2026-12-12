<script setup lang="ts">
/**
 * Drie lagenmodellen naast elkaar: vier lagen (zoals LagenReis), het TCP/IP-model met vijf lagen
 * en het OSI-model met zeven lagen. De lagen staan op één raster van zeven rijen, zodat je ziet welke
 * laag in welke andere overgaat. Stap 0: vier lagen. 1: TCP/IP, de verbinding is in tweeën gesplitst.
 * 2: OSI, de toepassing is in drieën gesplitst. Het beeld hangt alleen af van het kliknummer.
 *
 *   <LagenModellen />            zet `clicks: 2` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const STAPPEN = 2
const stap = computed(() => Math.min(STAPPEN, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

type Familie = 'toe' | 'tra' | 'int' | 'ver'
interface Laag { naam: string; rijen: number; familie: Familie; nieuw?: boolean }
interface Model { titel: string; sub: string; lagen: Laag[]; vanaf: number }

/** Alle modellen tellen zeven rijen, van boven naar beneden. */
const MODELLEN: Model[] = [
  {
    titel: 'Vier lagen', sub: 'vereenvoudigd', vanaf: 0,
    lagen: [
      { naam: 'Toepassing', rijen: 3, familie: 'toe' },
      { naam: 'Transport', rijen: 1, familie: 'tra' },
      { naam: 'Internet', rijen: 1, familie: 'int' },
      { naam: 'Verbinding', rijen: 2, familie: 'ver' },
    ],
  },
  {
    titel: 'TCP/IP', sub: 'vijf lagen', vanaf: 1,
    lagen: [
      { naam: 'Toepassing', rijen: 3, familie: 'toe' },
      { naam: 'Transport', rijen: 1, familie: 'tra' },
      { naam: 'Internet', rijen: 1, familie: 'int' },
      { naam: 'Datalink', rijen: 1, familie: 'ver', nieuw: true },
      { naam: 'Fysiek', rijen: 1, familie: 'ver', nieuw: true },
    ],
  },
  {
    titel: 'OSI', sub: 'zeven lagen', vanaf: 2,
    lagen: [
      { naam: 'Toepassing', rijen: 1, familie: 'toe' },
      { naam: 'Presentatie', rijen: 1, familie: 'toe', nieuw: true },
      { naam: 'Sessie', rijen: 1, familie: 'toe', nieuw: true },
      { naam: 'Transport', rijen: 1, familie: 'tra' },
      { naam: 'Netwerk', rijen: 1, familie: 'int' },
      { naam: 'Datalink', rijen: 1, familie: 'ver' },
      { naam: 'Fysiek', rijen: 1, familie: 'ver' },
    ],
  },
]

const TEKSTEN = [
  'Dit model heeft vier lagen: toepassing, transport, internet en verbinding. Het is een vereenvoudigde versie van het TCP/IP-model.',
  'Het TCP/IP-model heeft vijf lagen. De laag verbinding is in tweeën gesplitst: datalink (de afspraken tussen twee buren, zoals wifi of ethernet) en fysiek (de kabel of het radiosignaal zelf).',
  'Het OSI-model heeft zeven lagen. De toepassing is in drieën gesplitst: toepassing, presentatie (hoe gegevens worden voorgesteld) en sessie (een gesprek openen en sluiten). Internet heet hier netwerk.',
]
const tekst = computed(() => TEKSTEN[stap.value])

const RIJ = 36
const BREED = 270
const XS = [0, 305, 610]
const zichtbaar = (m: Model) => stap.value >= m.vanaf
const opvallend = (m: Model, l: Laag) => !!l.nieuw && stap.value === m.vanaf
function plekken(m: Model) {
  let rij = 0
  return m.lagen.map((l) => {
    const p = { ...l, top: rij * RIJ, hoog: l.rijen * RIJ }
    rij += l.rijen
    return p
  })
}
</script>

<template>
  <div class="lm">
    <div class="lm-veld">
      <div v-for="(m, i) in MODELLEN" :key="m.titel" class="lm-kol" :class="{ 'is-zichtbaar': zichtbaar(m) }" :style="{ left: `${XS[i]}px`, '--k': i }">
        <div class="lm-kop"><b>{{ m.titel }}</b> <span>{{ m.sub }}</span></div>
        <div
          v-for="l in plekken(m)" :key="l.naam"
          class="lm-laag" :class="[`is-${l.familie}`, { 'is-nieuw': opvallend(m, l) }]"
          :style="{ top: `${l.top + 36}px`, height: `${l.hoog - 4}px`, width: `${BREED}px`, '--t': l.top }"
        >{{ l.naam }}</div>
      </div>
    </div>
    <p class="lm-tekst">{{ tekst }}</p>
  </div>
</template>

<style>
.lm { width: 880px; margin-top: 4px; }
.lm-veld { position: relative; height: 292px; }
.lm-kol { position: absolute; top: 0; width: 270px; opacity: 0; transition: opacity 500ms ease; }
.lm-kol.is-zichtbaar { opacity: 1; }
.lm-kop { height: 32px; font-size: 18px; color: var(--c-ink); }
.lm-kop b { font-size: 22px; font-weight: 800; color: var(--c-forest); }
.lm-laag { position: absolute; left: 0; box-sizing: border-box; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 19px; font-weight: 800; transition: box-shadow 300ms ease; }
.lm-laag.is-toe { background: #f2b705; color: #1f1d52; }
.lm-laag.is-tra { background: #d6d3e8; color: #1f1d52; }
.lm-laag.is-int { background: #4a4880; color: #fbf7ec; }
.lm-laag.is-ver { background: #1f1d52; color: #fbf7ec; }
.lm-laag.is-nieuw { box-shadow: 0 0 0 3px #fffdf6, 0 0 0 6px #d62828; }
.slidev-layout p.lm-tekst { margin: 8px 0 0; font-size: 20px; line-height: 1.4; min-height: 3.6em; }
@media (prefers-reduced-motion: reduce) { .lm-kol, .lm-laag { transition: none; } }
@container dia (max-width: 700px) {
  .lm { width: 100%; }
  .lm-veld { height: 318px; }
  .lm-kol { left: calc(var(--k) * 33.333%) !important; width: calc(33.333% - 6px); }
  .lm-kop { height: 48px; font-size: 16px; line-height: 1.1; }
  .lm-kop b { display: block; font-size: 20px; }
  .lm-kop span { display: block; }
  .lm-laag { top: calc(var(--t) * 1px + 52px) !important; width: 100% !important; font-size: 16px; }
}
</style>
