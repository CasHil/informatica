<script setup lang="ts">
/**
 * De reis van één tik door een rooster-app: omlaag door de lagen van de telefoon,
 * over het netwerk, omhoog en weer omlaag op de server, en dezelfde weg terug.
 * Elke klik is één stap; het beeld hangt alleen af van het kliknummer, dus terug en springen werkt.
 * Zet `clicks: 10` op de slide.
 *
 *   <AppReis />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(10, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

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
  ['s-app', 's-db', 's-schijf'],
  ['s-app', 's-os', 's-net', 'net', 't-wifi', 't-os'],
  ['t-app', 't-touch'],
]
const zinnen = [
  'Je tikt op Morgen in de rooster-app. Wat gebeurt er allemaal?',
  'Het scherm merkt je tik op.',
  'Het besturingssysteem geeft de tik door aan de app.',
  'De app schrijft een verzoek: GET /klas4/morgen, Host: rooster.example.nl.',
  'Het besturingssysteem zoekt het adres bij DNS en maakt pakketjes.',
  'De wifi-chip stuurt de pakketjes weg als radiosignaal.',
  'Routers geven de pakketjes hop voor hop door.',
  'De server ontvangt de pakketjes en zet ze weer in elkaar.',
  'Het server-programma vraagt de database om het rooster. De database leest de schijf.',
  'Het antwoord, 200 met het rooster, reist dezelfde weg terug.',
  'De app laat het rooster op het scherm zien.',
]
function nu(id: string) { return aanDeBeurt[stap.value].includes(id) }
function gehad(id: string) {
  for (let s = 1; s < stap.value; s++) if (aanDeBeurt[s].includes(id)) return true
  return false
}
// Een rij met twee dozen deelt de kolom: de eerste links, de tweede rechts.
const tweeInRij = new Set(['t-touch', 't-wifi', 's-app', 's-db', 's-net', 's-schijf'])
function plekStijl(d: Doos) {
  const kolom = d.kol === 't' ? 2 : d.kol === 'm' ? 3 : 4
  const basis: Record<string, string | number> = { gridRow: d.rij + 2, gridColumn: kolom }
  if (tweeInRij.has(d.id)) {
    basis.width = 'calc(50% - 4px)'
    basis.justifySelf = d.plek === 0 ? 'start' : 'end'
  }
  return basis
}
const rijen = ['toepassingslaag', 'logische laag', 'fysieke laag']
</script>

<template>
  <div class="ar">
    <div class="ar-grid">
      <div class="ar-kop" style="grid-column: 2">Telefoon</div>
      <div class="ar-kop" style="grid-column: 3">Netwerk</div>
      <div class="ar-kop" style="grid-column: 4">Server</div>
      <div v-for="(r, i) in rijen" :key="r" class="ar-rij" :style="{ gridRow: i + 2 }">{{ r }}</div>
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
.ar-zin { margin: 14px 0 0; font-size: 22px; line-height: 1.3; min-height: 2.6em; max-width: 840px; }
</style>
