<script setup lang="ts">
/**
 * De ontleedkaart van de rooster-app: drie lagen, twee computers en het netwerk ertussen.
 * Stap 1: de onderdelen van de telefoon. 2: de onderdelen van de server.
 * 3: hoe de lagen van de telefoon met elkaar praten. 4: hetzelfde op de server.
 * 5: het netwerk tussen de twee computers. 6: de afspraken (HTTP, IP) tussen gelijke lagen.
 * Het beeld hangt alleen af van het kliknummer. Met `begin` begint de slide al bij die stap
 * (zonder klik) en voegt elke klik één stap toe. Met `leeg` toont het alleen het lege raster.
 *
 *   <Ontleedkaart />   (clicks: 2)
 *   <Ontleedkaart :begin="2" />   (clicks: 4)
 *   <Ontleedkaart leeg />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { useBreedte } from '../../../../../addon/gedeeld/podium'

// Narrow stage (phone): telefoon, netwerk and server become blocks under each other.
const breedte = useBreedte()
const smal = computed(() => breedte.value <= 700)
const props = withDefaults(defineProps<{ at?: number; begin?: number; leeg?: boolean }>(), { at: 1, begin: 0 })
const { $clicks } = useSlideContext()
const stap = computed(() =>
  props.leeg ? 0 : Math.min(6, Math.max(0, props.begin + ($clicks.value ?? 0) - props.at + 1)))

interface Doos { naam: string; taak: string; kol: 2 | 4; rij: number; helft?: 0 | 1; vanaf: number }
const dozen: Doos[] = [
  { naam: 'Rooster-app', taak: 'toont het rooster', kol: 2, rij: 2, vanaf: 1 },
  { naam: 'Besturingssysteem', taak: 'tik en netwerk', kol: 2, rij: 3, vanaf: 1 },
  { naam: 'Touchscreen', taak: 'tik in, rooster uit', kol: 2, rij: 4, helft: 0, vanaf: 1 },
  { naam: 'Wifi-chip', taak: 'verstuurt en ontvangt', kol: 2, rij: 4, helft: 1, vanaf: 1 },
  { naam: 'Server-programma', taak: 'leest het verzoek', kol: 4, rij: 2, helft: 0, vanaf: 2 },
  { naam: 'Database', taak: 'bewaart roosters', kol: 4, rij: 2, helft: 1, vanaf: 2 },
  { naam: 'Besturingssysteem', taak: 'netwerk en schijf', kol: 4, rij: 3, vanaf: 2 },
  { naam: 'Netwerkkaart', taak: 'ontvangt pakketjes', kol: 4, rij: 4, helft: 0, vanaf: 2 },
  { naam: 'Schijf', taak: 'bewaart gegevens', kol: 4, rij: 4, helft: 1, vanaf: 2 },
]
function stijl(d: Doos) {
  if (smal.value) {
    return { gridColumn: d.helft === undefined ? '1 / 3' : d.helft + 1, gridRow: (d.kol === 2 ? 3 : 16) + (d.rij - 2) * 3 }
  }
  const o: Record<string, string | number> = { gridColumn: d.kol, gridRow: (d.rij - 1) * 2 }
  if (d.helft !== undefined) { o.width = 'calc(50% - 4px)'; o.justifySelf = d.helft === 0 ? 'start' : 'end' }
  return o
}
const rijen = ['toepassingslaag', 'logische laag', 'fysieke laag']
// Rows on a narrow stage: Telefoon 1 to 9, Netwerk 10 to 13, Server 14 to 22.
const heel = (r: number) => ({ gridColumn: '1 / 3', gridRow: r })
const kopStijl = (k: number) => (smal.value ? heel([1, 10, 14][k]) : { gridColumn: k + 2 })
const labels = computed(() => (smal.value
  ? [...rijen.map((t, i) => ({ t, st: heel(2 + i * 3) })), ...rijen.map((t, i) => ({ t, st: heel(15 + i * 3) }))]
  : rijen.map((t, i) => ({ t, st: { gridRow: i * 2 + 2 } }))))
const legeVakken = computed(() => (smal.value
  ? [0, 1, 2].flatMap((i) => [{ k: 't', st: heel(3 + i * 3) }, { k: 's', st: heel(16 + i * 3) }])
  : [1, 2, 3].flatMap((i) => [{ k: 't', st: { gridRow: i * 2, gridColumn: 2 } }, { k: 's', st: { gridRow: i * 2, gridColumn: 4 } }])))
/** Pijlen (vraag omlaag, antwoord omhoog): kolom 2 is de telefoon, kolom 4 de server. */
const pijlen = computed(() => [
  { kol: 2, rij: 3, vanaf: 3 }, { kol: 2, rij: 5, vanaf: 3 }, { kol: 4, rij: 3, vanaf: 4 }, { kol: 4, rij: 5, vanaf: 4 },
].map((p) => ({ ...p, st: smal.value ? heel((p.kol === 2 ? 4 : 17) + (p.rij - 3) * 1.5) : { gridColumn: p.kol, gridRow: p.rij } })))
const netStijl = computed(() => (smal.value ? heel(13) : { gridColumn: 3, gridRow: 6 }))
const httpStijl = computed(() => (smal.value ? heel(11) : { gridColumn: 3, gridRow: 2 }))
const ipStijl = computed(() => (smal.value ? heel(12) : { gridColumn: 3, gridRow: 4 }))
const zinnen = [
  'Drie lagen op de telefoon, drie lagen op de server, en het netwerk ertussen.',
  'De telefoon: elk onderdeel heeft één taak in één laag.',
  'De server heeft ook drie lagen, met andere onderdelen.',
  'Binnen de telefoon vraagt elke laag alleen aan de laag eronder. Het antwoord gaat omhoog.',
  'Op de server werkt het net zo: vragen omlaag, antwoorden omhoog.',
  'Tussen de twee computers reizen de pakketjes als signalen via kabels, radio en routers.',
  'Toch praat elke laag in gedachten met dezelfde laag aan de overkant.',
]
</script>

<template>
  <div class="ok">
    <div class="ok-grid">
      <div class="ok-kop" :style="kopStijl(0)">Telefoon</div>
      <div class="ok-kop" :style="kopStijl(1)">Netwerk</div>
      <div class="ok-kop" :style="kopStijl(2)">Server</div>
      <div v-for="(r, i) in labels" :key="i" class="ok-rij" :style="r.st">{{ r.t }}</div>
      <div v-for="(l, i) in legeVakken" :key="'l' + i" class="ok-leeg" :class="`ok-leeg-${l.k}`" :style="l.st" />
      <div
        v-for="d in dozen" :key="d.kol + d.naam + d.rij + (d.helft ?? '')"
        class="ok-doos" :class="{ 'is-aan': stap >= d.vanaf, 'is-nu': stap === d.vanaf }"
        :style="stijl(d)"
      ><b>{{ d.naam }}</b><span>{{ d.taak }}</span></div>

      <!-- verticale vragen en antwoorden, rij 3 en 5 zijn de smalle tussenrijen -->
      <div v-for="(p, i) in pijlen" :key="'p' + i" class="ok-pijl" :class="{ 'is-aan': stap >= p.vanaf, 'is-nu': stap === p.vanaf }" :style="p.st">↓ vraag &nbsp; ↑ antwoord</div>

      <div class="ok-net" :class="{ 'is-aan': stap >= 5, 'is-nu': stap === 5 }" :style="netStijl"><b>Internet</b><span>routers</span></div>
      <div class="ok-afspraak" :class="{ 'is-aan': stap >= 6, 'is-nu': stap === 6 }" :style="httpStijl"><b>HTTP</b><span>verzoek en antwoord</span></div>
      <div class="ok-afspraak" :class="{ 'is-aan': stap >= 6, 'is-nu': stap === 6 }" :style="ipStijl"><b>IP</b><span>adressen, pakketjes</span></div>
    </div>
    <p class="ok-zin">{{ zinnen[stap] }}</p>
  </div>
</template>

<style>
.ok { margin-top: -8px; }
.ok-grid {
  display: grid;
  grid-template-columns: 128px 290px 140px 290px;
  grid-template-rows: 26px 66px 22px 66px 22px 66px;
  row-gap: 0;
  align-items: stretch;
}
.ok-kop { font-size: 18px; font-weight: 900; color: var(--c-moss); text-align: center; align-self: center; }
.ok-rij { grid-column: 1; align-self: center; font-size: 16px; font-weight: 700; color: var(--c-moss); }
.ok-leeg { border: 2px dashed var(--c-sage); border-radius: var(--r-sm); margin: 0; }
.ok-doos {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  text-align: center; line-height: 1.1;
  border: 3px solid var(--c-forest); background: var(--c-sage); border-radius: var(--r-sm);
  opacity: 0; transition: opacity 0.4s ease, background-color 0.4s ease;
  z-index: 1;
}
.ok-doos b { font-size: 17px; }
.ok-doos span { font-size: 14px; color: var(--c-forest); font-weight: 700; }
.ok-doos.is-aan { opacity: 1; }
.ok-doos.is-nu { background: var(--c-sunflower); border-color: var(--c-sunflower); }
.ok-pijl {
  display: flex; align-items: center; justify-content: center;
  font-size: 15px; font-weight: 900; color: var(--c-forest);
  opacity: 0; transition: opacity 0.4s ease;
}
.ok-pijl.is-aan { opacity: 1; }
.ok-pijl.is-nu { background: var(--c-sunflower); border-radius: 4px; }
.ok-net, .ok-afspraak {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  text-align: center; line-height: 1.1;
  opacity: 0; transition: opacity 0.4s ease, background-color 0.4s ease;
}
.ok-net { border: 3px solid var(--c-forest); border-radius: var(--r-sm); margin: 0 14px; background: var(--c-sage); }
.ok-net b { font-size: 17px; } .ok-net span { font-size: 14px; color: var(--c-forest); font-weight: 700; }
.ok-afspraak { border-top: 3px dashed var(--c-forest); border-bottom: 3px dashed var(--c-forest); margin: 6px 0; }
.ok-afspraak b { font-size: 17px; } .ok-afspraak span { font-size: 13px; color: var(--c-forest); font-weight: 700; }
.ok-net.is-aan, .ok-afspraak.is-aan { opacity: 1; }
.ok-net.is-nu, .ok-afspraak.is-nu { background: var(--c-sunflower); }
.slidev-layout p.ok-zin { margin: 12px 0 0; font-size: 22px; line-height: 1.3; min-height: 2.6em; max-width: 840px; }
@container dia (max-width: 700px) {
  .ok-grid { grid-template-columns: 1fr 1fr; grid-template-rows: none; column-gap: 8px; row-gap: 4px; }
  .ok-kop { text-align: left; font-size: 20px; margin-top: 10px; align-self: end; }
  .ok-rij { align-self: end; }
  .ok-doos, .ok-net { min-height: 60px; width: auto !important; }
  .ok-doos b, .ok-net b, .ok-afspraak b { font-size: 18px; }
  .ok-doos span, .ok-net span, .ok-afspraak span { font-size: 16px; }
  .ok-pijl { font-size: 16px; min-height: 26px; }
  .ok-net { margin: 0; }
  .ok-afspraak { margin: 0; min-height: 56px; }
  .ok-leeg { min-height: 60px; }
  p.ok-zin { margin-top: 22px; }
}
</style>
