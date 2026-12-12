<script setup lang="ts">
/**
 * Zes gevallen waarin iets misging, in drie stadia die elk één klik verder zijn.
 * Stadium 0: door elkaar. 1: in drie groepen. 2: groepen met hun naam
 * (vertrouwelijkheid, integriteit, beschikbaarheid). 3: dezelfde kaartjes op de drie lagen.
 * 4: de lege vakjes tonen een vraagteken. 5: de lege vakjes krijgen een voorbeeld.
 *
 * Het beeld hangt alleen af van het stadium, dus terug klikken en springen werkt.
 * `begin` is het stadium bij klik 0; de slide krijgt `clicks:` gelijk aan het aantal
 * stadia dat nog volgt. Slide A: begin 0, clicks 2. Slide B: begin 2, clicks 3.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

// Narrow stage (phone): the three groups become rows, the three layers columns.
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => breedte.value <= 700)
const props = withDefaults(defineProps<{ begin?: number }>(), { begin: 0 })

type Eig = 0 | 1 | 2 // 0 vertrouwelijkheid, 1 integriteit, 2 beschikbaarheid
type Laag = 0 | 1 | 2 // 0 toepassingslaag, 1 logische laag, 2 fysieke laag

interface Kaart { tekst: string; eig: Eig; laag: Laag; volg: number; leeg?: boolean }

/** `volg` is de plek in het eerste, door elkaar gegooide beeld (0 tot en met 5). */
const kaarten: Kaart[] = [
  { tekst: 'Een vinder leest de klaslijst op een usb-stick', eig: 0, laag: 2, volg: 4 },
  { tekst: 'Een vreemde ziet op open wifi de sites van Noor', eig: 0, laag: 1, volg: 1 },
  { tekst: 'Een 4 wordt een 8 in het cijferprogramma', eig: 1, laag: 0, volg: 3 },
  { tekst: 'Een trui kost 1 euro in plaats van 49', eig: 1, laag: 0, volg: 0 },
  { tekst: 'Na een lekkage werkt de server niet meer', eig: 2, laag: 2, volg: 2 },
  { tekst: 'De ticketsite valt om: te veel bezoekers', eig: 2, laag: 1, volg: 5 },
  { tekst: 'Een vreemde steekt een eigen stick in de kassa', eig: 1, laag: 2, volg: 6, leeg: true },
  { tekst: 'Een pakketje wordt onderweg veranderd', eig: 1, laag: 1, volg: 7, leeg: true },
  { tekst: 'Door een fout ziet Sam andermans gegevens', eig: 0, laag: 0, volg: 8, leeg: true },
  { tekst: 'Een fout laat de app steeds vastlopen', eig: 2, laag: 0, volg: 9, leeg: true },
]

const koppen = [
  { naam: 'vertrouwelijkheid', sub: 'geheim blijven' },
  { naam: 'integriteit', sub: 'juist en onveranderd' },
  { naam: 'beschikbaarheid', sub: 'erbij kunnen' },
]
const lagen = ['toepassingslaag', 'logische laag', 'fysieke laag']

const { $clicks } = useSlideContext()
const stadium = computed(() => Math.min(5, props.begin + ($clicks.value ?? 0)))

const KAART_H = 52
const KOP_H = 62
const RIJ_H = 110

/** Hoeveelste kaart binnen hetzelfde vak (twee kaartjes delen één vak). */
function binnenVak(k: Kaart, vak: (x: Kaart) => string) {
  return kaarten.filter(x => !x.leeg && vak(x) === vak(k) && kaarten.indexOf(x) < kaarten.indexOf(k)).length
}

const KS = 96 // card height in the grid on a phone
const BAND_KOP = 36
/** Phone: per group the number of cards stacked in one cell (at least 1). */
const stapel = (e: number) => Math.max(1, ...[0, 1, 2].map((l) => kaarten.filter((x) => !x.leeg && x.eig === e && x.laag === l).length))
const bandHoogte = (e: number) => (stadium.value >= 3 ? stapel(e) * (KS + 4) : 84)
const bandTop = (e: number) => {
  let t = stadium.value >= 3 ? 32 : 4
  for (let i = 0; i < e; i++) t += BAND_KOP + bandHoogte(i) + 10
  return t
}
const hoogteSmal = computed(() => bandTop(3))
function stijlSmal(k: Kaart) {
  const s = stadium.value
  const W = breedte.value - 40
  if (s === 0 && !k.leeg) {
    const i = k.volg
    return { left: `${(i % 2) * (W / 2 + 3)}px`, top: `${4 + Math.floor(i / 2) * 92}px`, width: `${W / 2 - 3}px`, height: '84px', opacity: 1 }
  }
  if (s <= 2 && !k.leeg) {
    const n = binnenVak(k, (x) => String(x.eig))
    return { left: `${n * (W / 2 + 3)}px`, top: `${bandTop(k.eig) + BAND_KOP}px`, width: `${W / 2 - 3}px`, height: '84px', opacity: 1 }
  }
  const n = k.leeg ? 0 : binnenVak(k, (x) => `${x.eig}-${x.laag}`)
  const bw = (W - 10) / 3
  return { left: `${k.laag * (bw + 5)}px`, top: `${bandTop(k.eig) + BAND_KOP + n * (KS + 4)}px`, width: `${bw}px`, height: `${KS}px`, opacity: k.leeg ? (s >= 4 ? 1 : 0) : 1 }
}
function stijl(k: Kaart) {
  if (smal.value) return stijlSmal(k)
  const s = stadium.value
  if (k.leeg) {
    const zichtbaar = s >= 4
    const x = 160 + k.eig * 240
    const y = KOP_H + k.laag * RIJ_H
    return { left: `${x}px`, top: `${y}px`, width: '230px', height: `${KAART_H}px`, opacity: zichtbaar ? 1 : 0 }
  }
  if (s === 0) {
    const i = k.volg
    return { left: `${(i % 3) * 300}px`, top: `${20 + Math.floor(i / 3) * 90}px`, width: '280px', height: `${KAART_H}px`, opacity: 1 }
  }
  if (s <= 2) {
    const n = binnenVak(k, x => String(x.eig))
    return { left: `${k.eig * 300}px`, top: `${KOP_H + n * 66}px`, width: '280px', height: `${KAART_H}px`, opacity: 1 }
  }
  const n = binnenVak(k, x => `${x.eig}-${x.laag}`)
  return { left: `${160 + k.eig * 240}px`, top: `${KOP_H + k.laag * RIJ_H + n * (KAART_H + 4)}px`, width: '230px', height: `${KAART_H}px`, opacity: 1 }
}

function laagStijl(i: number) {
  const opacity = stadium.value >= 3 ? 1 : 0
  if (smal.value) {
    const bw = (breedte.value - 50) / 3
    return { top: '0px', left: `${i * (bw + 5)}px`, width: `${bw}px`, height: '28px', opacity }
  }
  return { top: `${KOP_H + i * RIJ_H}px`, opacity }
}
function kopStijl(i: number) {
  const s = stadium.value
  if (smal.value) return { left: '0px', top: `${bandTop(i)}px`, width: `${breedte.value - 40}px`, height: `${BAND_KOP - 4}px`, opacity: s >= 2 ? 1 : 0 }
  const x = s >= 3 ? 160 + i * 240 : i * 300
  return { left: `${x}px`, width: s >= 3 ? '230px' : '280px', opacity: s >= 2 ? 1 : 0 }
}
</script>

<template>
  <div class="gv" :style="{ height: `${smal ? hoogteSmal : KOP_H + 3 * RIJ_H}px` }">
    <div v-for="(kop, i) in koppen" :key="kop.naam" class="gv-kop" :style="kopStijl(i)">
      <b>{{ kop.naam }}</b>
      <span>{{ kop.sub }}</span>
    </div>
    <div
      v-for="(l, i) in lagen"
      :key="l"
      class="gv-laag"
      :style="laagStijl(i)"
    >
      {{ l }}
    </div>
    <div
      v-for="(k, i) in kaarten"
      :key="i"
      class="gv-kaart"
      :class="{ 'is-leeg': k.leeg, 'is-vraag': k.leeg && stadium === 4 }"
      :style="stijl(k)"
    >
      <span v-if="k.leeg && stadium === 4" class="gv-vraagteken">?</span>
      <span v-else>{{ k.tekst }}</span>
    </div>
  </div>
</template>

<style>
.gv { position: relative; width: 880px; margin-top: 6px; }
.gv-kop {
  position: absolute;
  top: 0;
  height: 56px;
  display: flex;
  flex-direction: column;
  transition: left 0.6s cubic-bezier(0.65, 0, 0.35, 1), width 0.6s ease, opacity 0.4s ease;
}
.gv-kop b { font-size: 23px; color: var(--c-forest); line-height: 1.15; }
.gv-kop span { font-size: 18px; color: var(--c-moss); line-height: 1.2; }
.gv-laag {
  position: absolute;
  left: 0;
  width: 150px;
  height: 52px;
  display: flex;
  align-items: center;
  font-size: 19px;
  font-weight: 700;
  color: var(--c-forest);
  transition: opacity 0.4s ease;
}
.gv-kaart {
  position: absolute;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  padding: 4px 10px;
  background: var(--c-sage);
  color: var(--c-ink);
  border-radius: var(--r-sm);
  font-size: 18px;
  line-height: 1.2;
  transition: left 0.7s cubic-bezier(0.65, 0, 0.35, 1), top 0.7s cubic-bezier(0.65, 0, 0.35, 1),
    width 0.7s ease, opacity 0.4s ease;
}
.gv-kaart.is-leeg {
  background: transparent;
  box-shadow: inset 0 0 0 2px var(--c-moss);
}
.gv-kaart.is-vraag { justify-content: center; }
.gv-vraagteken { font-size: 30px; font-weight: 900; color: var(--c-moss); }
@container dia (max-width: 700px) {
  .gv { width: 100%; }
  .gv-kop { flex-direction: row; align-items: baseline; gap: 10px; flex-wrap: wrap; }
  .gv-kop b { font-size: 20px; }
  .gv-kop span { font-size: 16px; }
  .gv-laag { font-size: 16px; line-height: 1.1; }
  .gv-kaart { font-size: 16px; padding: 4px 8px; }
  .gv-vraagteken { font-size: 30px; }
}
</style>
