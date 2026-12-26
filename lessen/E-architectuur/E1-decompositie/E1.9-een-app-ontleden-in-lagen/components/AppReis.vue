<script setup lang="ts">
/**
 * De reis van één tik door een rooster-app: omlaag door de lagen van de telefoon,
 * over het netwerk, omhoog en weer omlaag op de server, en dezelfde weg terug.
 * Elke klik is één stap; het beeld hangt alleen af van het kliknummer, dus terug en springen werkt.
 * Zet `clicks: 10` op de slide.
 *
 *   <AppReis />
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useStap } from '../../../../../addon/gedeeld/stap'

// Narrow stage (phone): the three columns become three blocks under each other.
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => breedte.value <= 700)
const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const stap = useStap(props, 10)

// kolom: t = telefoon, m = midden, s = server; rij: 0 toepassing, 1 logisch, 2 fysiek
interface Doos { id: string; kol: 't' | 'm' | 's'; rij: number; naam: string; plek: number; van: number }
const dozen: Doos[] = [
  { id: 't-app', kol: 't', rij: 0, naam: 'Rooster-app', plek: 0, van: 1 },
  { id: 't-os', kol: 't', rij: 1, naam: 'Besturingssysteem', plek: 0, van: 1 },
  { id: 't-touch', kol: 't', rij: 2, naam: 'Scherm en touch', plek: 0, van: 2 },
  { id: 't-wifi', kol: 't', rij: 2, naam: 'Wifi-chip', plek: 1, van: 2 },
  { id: 'net', kol: 'm', rij: 2, naam: 'Internet', plek: 0, van: 1 },
  { id: 's-app', kol: 's', rij: 0, naam: 'Server-programma', plek: 0, van: 1 },
  { id: 's-db', kol: 's', rij: 0, naam: 'Database', plek: 1, van: 1 },
  { id: 's-os', kol: 's', rij: 1, naam: 'Besturingssysteem', plek: 0, van: 1 },
  { id: 's-net', kol: 's', rij: 2, naam: 'Netwerkkaart', plek: 0, van: 1 },
  { id: 's-schijf', kol: 's', rij: 2, naam: 'Schijf', plek: 1, van: 1 },
]
// per stap: de dozen die nu aan de beurt zijn
const aanDeBeurt: string[][] = [
  [],
  ['t-touch'],
  ['t-os'],
  ['t-app'],
  ['t-os'],
  ['t-wifi'],
  ['net'],
  ['s-net', 's-os'],
  ['s-app', 's-db', 's-os', 's-schijf'],
  ['s-app', 's-os', 's-net', 'net', 't-wifi', 't-os'],
  ['t-app', 't-os', 't-touch'],
]
const zinnen = [
  'Je tikt op Morgen in de rooster-app. Wat gebeurt er allemaal?',
  'Het scherm merkt je tik op.',
  'Het besturingssysteem geeft de tik door aan de app.',
  'De app schrijft een verzoek: GET /klas4/morgen, Host: rooster.example.nl.',
  'Het besturingssysteem zoekt het adres bij DNS en maakt pakketjes.',
  'De wifi-chip stuurt de pakketjes weg als radiosignaal.',
  'Routers geven de pakketjes van router naar router door.',
  'De server ontvangt de pakketjes en zet ze weer in elkaar.',
  'Het server-programma vraagt de database om het rooster. De database leest de schijf via het besturingssysteem.',
  'Het antwoord, 200 met het rooster, reist dezelfde weg terug.',
  'De app laat via het besturingssysteem het rooster op het scherm zien.',
]
function nu(id: string) { return aanDeBeurt[stap.value].includes(id) }
function gehad(id: string) {
  for (let s = 1; s < stap.value; s++) if (aanDeBeurt[s].includes(id)) return true
  return false
}
// Een rij met twee dozen deelt de kolom: de eerste links, de tweede rechts.
const tweeInRij = new Set(['t-touch', 't-wifi', 's-app', 's-db', 's-net', 's-schijf'])
const RIJ_SMAL: Record<string, number> = { t: 3, s: 12 }
const KOLOM: Record<string, number> = { t: 2, m: 3, s: 4 }
function plekSmal(d: Doos) {
  const rij = d.kol === 'm' ? 9 : RIJ_SMAL[d.kol] + d.rij * 2
  return { gridRow: rij, gridColumn: tweeInRij.has(d.id) ? d.plek + 1 : '1 / 3' }
}
function plekStijl(d: Doos) {
  if (smal.value) return plekSmal(d)
  const basis: Record<string, string | number> = { gridRow: d.rij + 2, gridColumn: KOLOM[d.kol] }
  if (d.kol === 'm') basis.margin = '0 8px'
  if (tweeInRij.has(d.id)) {
    basis.width = 'calc(50% - 4px)'
    basis.justifySelf = d.plek === 0 ? 'start' : 'end'
  }
  return basis
}
const rijen = ['toepassingslaag', 'logische laag', 'fysieke laag']
const kopStijl = (k: number) => (smal.value ? { gridColumn: '1 / 3', gridRow: [1, 8, 10][k] } : { gridColumn: k + 2 })
const rijLabels = computed(() => (smal.value
  ? [...rijen.map((t, i) => ({ t, gridRow: 2 + i * 2 })), ...rijen.map((t, i) => ({ t, gridRow: 11 + i * 2 }))].map((r) => ({ ...r, gridColumn: '1 / 3' }))
  : rijen.map((t, i) => ({ t, gridRow: i + 2, gridColumn: 1 }))))
</script>

<template>
  <div class="ar">
    <div class="ar-grid">
      <div class="ar-kop" :style="kopStijl(0)">Telefoon</div>
      <div class="ar-kop" :style="kopStijl(1)">Netwerk</div>
      <div class="ar-kop" :style="kopStijl(2)">Server</div>
      <div v-for="(r, i) in rijLabels" :key="i" class="ar-rij" :style="{ gridRow: r.gridRow, gridColumn: r.gridColumn }">{{ r.t }}</div>
      <div
        v-for="d in dozen" :key="d.id"
        class="ar-doos"
        :class="{ 'is-nu': nu(d.id), 'is-gehad': !nu(d.id) && gehad(d.id) }"
        :style="plekStijl(d)"
      >{{ d.naam }}</div>
    </div>
    <p class="ar-zin">{{ zinnen[stap] }}</p>
  </div>
</template>

<style>
.ar { margin-top: -8px; }
.ar-grid {
  display: grid;
  grid-template-columns: 128px 290px 140px 290px;
  grid-template-rows: 26px 60px 60px 60px;
  row-gap: 10px;
}
.ar-kop { font-size: 18px; font-weight: 900; color: var(--c-moss); text-align: center; }
.ar-rij { grid-column: 1; align-self: center; font-size: 16px; font-weight: 700; color: var(--c-moss); }
.ar-doos {
  align-self: stretch;
  display: flex; align-items: center; justify-content: center;
  text-align: center;
  font-size: 17px; font-weight: 700; line-height: 1.1;
  border: 3px solid var(--c-sage);
  border-radius: var(--r-sm);
  color: var(--c-ink);
  transition: background-color 0.4s ease, border-color 0.4s ease;
}
.ar-doos.is-gehad { background: var(--c-sage); }
.ar-doos.is-nu { background: var(--c-sunflower); border-color: var(--c-sunflower); }
.slidev-layout p.ar-zin { margin: 14px 0 0; font-size: 22px; line-height: 1.3; min-height: 2.6em; max-width: 840px; }
@container dia (max-width: 700px) {
  .ar-grid { grid-template-columns: 1fr 1fr; grid-template-rows: none; column-gap: 8px; row-gap: 4px; }
  .ar-kop { text-align: left; font-size: 20px; margin-top: 10px; }
  .ar-rij { align-self: end; }
  .ar-doos { min-height: 56px; font-size: 18px; padding: 2px 4px; }
  .ar-doos { width: auto !important; }
  p.ar-zin { margin-top: 22px; }
}
</style>
