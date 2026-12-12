<script setup lang="ts">
/**
 * NAT in een thuisnetwerk: drie apparaten met een thuisadres (192.168.x.x) delen één openbaar adres.
 * Een klik is één stap. Gaat een vraag naar buiten, dan schrijft de router het openbare adres met
 * een eigen poortnummer als afzender in het pakketje en onthoudt hij dat in zijn tabel. Komt het
 * antwoord terug, dan zoekt hij dat poortnummer op en zet hij het thuisadres weer als bestemming.
 * Een pakketje voor een poort die niet in de tabel staat wordt weggegooid. Poortnummers en tabelrijen
 * worden uit de apparaten berekend; het beeld hangt alleen af van het kliknummer.
 *
 * Zet `clicks: 10` op de slide.
 *
 *   <NatTabel />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()

const OPENBAAR = '203.0.113.7'
const SERVER = '198.51.100.7'
const APPARATEN = [
  { naam: 'Telefoon', ip: '192.168.1.20', poort: 51000 },
  { naam: 'Laptop', ip: '192.168.1.21', poort: 52000 },
  { naam: 'Tv', ip: '192.168.1.22', poort: 53000 },
]
const openbarePoort = (i: number) => 40001 + i
const thuis = (i: number) => `${APPARATEN[i].ip}:${APPARATEN[i].poort}`
const volgorde = [1, 2, 0]

interface Beeld { van: string; naar: string; was?: string; wijzigt?: 'van' | 'naar'; plek: string; rijen: number; rij?: number; actief?: number; weg?: boolean; zin: string }
const beelden = computed<Beeld[]>(() => {
  const lijst: Beeld[] = [{
    van: '', naar: '', plek: '', rijen: 0,
    zin: `Drie apparaten thuis hebben elk een thuisadres dat met 192.168 begint. Zulke adressen mag iedereen gebruiken, dus ze zijn niet uniek. Naar buiten heeft het hele huis één openbaar adres: ${OPENBAAR}, van de router. Hoe weet de router dan voor wie een antwoord is?`,
  }]
  APPARATEN.forEach((a, i) => {
    lijst.push({
      van: thuis(i), naar: `${SERVER}:443`, plek: 'Onderweg naar de router', rijen: i, actief: i,
      zin: i === 0
        ? `De telefoon vraagt een pagina aan de server. In het pakketje staat als afzender het thuisadres ${thuis(i)}. Buiten het huis zegt dat adres niets, daar kan geen antwoord naartoe.`
        : `${a.naam} stuurt ook een vraag naar buiten, met als afzender ${thuis(i)}.`,
    })
    lijst.push({
      van: `${OPENBAAR}:${openbarePoort(i)}`, was: thuis(i), wijzigt: 'van', naar: `${SERVER}:443`, plek: 'In de router, op weg naar het internet',
      rijen: i + 1, rij: i, actief: i,
      zin: `De router schrijft zijn openbare adres als afzender in het pakketje, met een vrij poortnummer: ${openbarePoort(i)}. In zijn tabel onthoudt hij: poort ${openbarePoort(i)} hoort bij ${a.naam} (${thuis(i)}).`,
    })
  })
  volgorde.forEach((i, n) => {
    lijst.push({
      van: `${SERVER}:443`, naar: thuis(i), was: `${OPENBAAR}:${openbarePoort(i)}`, wijzigt: 'naar', plek: 'In de router, op weg naar het thuisnetwerk',
      rijen: 3, rij: i, actief: i,
      zin: n === 0
        ? `Het antwoord van de server komt aan bij ${OPENBAAR}, poort ${openbarePoort(i)}. De router zoekt ${openbarePoort(i)} op in zijn tabel: dat is ${APPARATEN[i].naam}. Hij zet ${thuis(i)} als bestemming en stuurt het pakketje door.`
        : `Weer een antwoord, nu voor poort ${openbarePoort(i)}. De tabel zegt: ${APPARATEN[i].naam}. Het adres is hetzelfde als daarnet, alleen de poort wijst de goede aan.`,
    })
  })
  lijst.push({
    van: '198.51.100.99:443', naar: `${OPENBAAR}:40009`, plek: 'Bij de router, van buiten', rijen: 3, weg: true,
    zin: 'Een pakketje van buiten komt binnen voor poort 40009. Er staat geen regel voor in de tabel: niemand binnen heeft erom gevraagd. De router gooit het weg. Zo kan niemand van buiten zomaar een apparaat in huis bereiken.',
  })
  return lijst
})
const STAPPEN = 10
const stap = computed(() => Math.min(STAPPEN, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const beeld = computed(() => beelden.value[stap.value])
const tabel = computed(() => APPARATEN.slice(0, beeld.value.rijen).map((a, i) => ({ poort: openbarePoort(i), naam: a.naam, thuis: thuis(i) })))
</script>

<template>
  <div class="nat">
    <div class="nat-veld">
      <div class="nat-kol">
        <div class="nat-kop">Thuisnetwerk</div>
        <div v-for="(a, i) in APPARATEN" :key="a.naam" class="nat-app" :class="{ 'is-actief': beeld.actief === i }">
          <b>{{ a.naam }}</b><span>{{ a.ip }}</span>
        </div>
      </div>
      <div class="nat-router">
        <div class="nat-kop">Router</div>
        <div class="nat-open">openbaar adres <b>{{ OPENBAAR }}</b></div>
        <table class="nat-tabel">
          <thead><tr><th>Openbare poort</th><th>Apparaat</th><th>Thuisadres : poort</th></tr></thead>
          <tbody>
            <tr v-for="(r, i) in tabel" :key="r.poort" :class="{ 'is-rij': beeld.rij === i }">
              <td>{{ r.poort }}</td><td>{{ r.naam }}</td><td>{{ r.thuis }}</td>
            </tr>
            <tr v-if="!tabel.length" class="nat-nog"><td colspan="3">De tabel is nog leeg.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="nat-kol">
        <div class="nat-kop">Internet</div>
        <div class="nat-app is-server"><b>Server</b><span>{{ SERVER }}</span></div>
      </div>
    </div>
    <div v-if="beeld.van" class="nat-pak" :class="{ 'is-weg': beeld.weg }">
      <div class="nat-plek">Pakketje: {{ beeld.plek }}{{ beeld.weg ? ' (wordt weggegooid)' : '' }}</div>
      <div class="nat-adressen">
        <div :class="{ 'is-nieuw': beeld.wijzigt === 'van' }"><small>van</small> <b>{{ beeld.van }}</b><em v-if="beeld.wijzigt === 'van'"> was {{ beeld.was }}</em></div>
        <div :class="{ 'is-nieuw': beeld.wijzigt === 'naar' }"><small>naar</small> <b>{{ beeld.naar }}</b><em v-if="beeld.wijzigt === 'naar'"> was {{ beeld.was }}</em></div>
      </div>
    </div>
    <p class="nat-tekst" aria-live="polite">{{ beeld.zin }}</p>
  </div>
</template>

<style scoped>
.nat { width: 100%; max-width: 880px; }
.nat-veld { display: grid; grid-template-columns: 190px 1fr 190px; gap: 14px; align-items: start; }
.nat-kop { font-weight: 800; font-size: 16px; margin-bottom: 6px; }
.nat-app { display: flex; flex-direction: column; padding: 7px 10px; margin-bottom: 8px; border-radius: 10px; background: #b8cfb0; color: #1b1f1c; line-height: 1.2; transition: box-shadow 250ms ease; }
.nat-app span { font-size: 14px; opacity: 0.85; }
.nat-app.is-actief { box-shadow: 0 0 0 3px #fffdf6, 0 0 0 6px #d62828; }
.nat-app.is-server { background: #1e3a2b; color: #f5efe0; }
.nat-router { background: #f5efe0; border: 2px solid #1e3a2b; border-radius: 12px; padding: 10px 12px; min-width: 0; }
.nat-open { margin-bottom: 8px; font-size: 15px; }
.nat-tabel { width: 100%; border-collapse: collapse; font-size: 14px; }
.nat-tabel th { text-align: left; font-size: 12px; padding: 3px 4px; border-bottom: 2px solid #1e3a2b; }
.nat-tabel td { padding: 4px; border-bottom: 1px solid rgb(27 31 28 / 0.15); }
.nat-tabel tr.is-rij td { background: #f2b705; font-weight: 800; }
.nat-nog td { opacity: 0.6; font-style: italic; }
.nat-pak { margin-top: 12px; padding: 8px 12px; border-radius: 10px; background: #fffdf6; border: 2px solid #1e3a2b; }
.nat-pak.is-weg { border-color: #d62828; background: rgb(214 40 40 / 0.08); }
.nat-plek { font-weight: 800; font-size: 14px; margin-bottom: 4px; }
.nat-adressen { display: flex; flex-wrap: wrap; gap: 4px 28px; font-size: 16px; }
.nat-adressen small { font-size: 13px; opacity: 0.7; }
.nat-adressen em { font-size: 13px; color: rgb(27 31 28 / 0.6); }
.nat-adressen .is-nieuw b { background: #f2b705; padding: 0 5px; border-radius: 5px; }
.nat-tekst { margin: 10px 0 0; font-size: 19px; line-height: 1.4; min-height: 5.6em; }
@media (max-width: 640px) { .nat-veld { grid-template-columns: 1fr; } .nat-tekst { font-size: 17px; } }
</style>
