<script setup lang="ts">
/**
 * Meten en voorspellen: een tabel met gemeten tijden van "alles proberen", waaruit de klas per klik
 * de factor haalt en de volgende tijden voorspelt. Het beeld hangt alleen af van het kliknummer.
 *
 *   <MeetVoorspel spoor="rondreis" />   zet `clicks: 4` op de slide
 *   <MeetVoorspel spoor="rugzak" />     zet `clicks: 2` op de slide (toestanden 0 tot en met 2)
 *   <MeetVoorspel spoor="rugzak" :vast="3" />   toont de toestand met de controle en de grens, zonder klikken
 *
 * rondreis: klik 1 de factor (aantal routes), klik 2 de voorspelling voor 11 steden,
 *           klik 3 de meting daarvan, klik 4 de voorspellingen voor 12 tot en met 15 steden.
 * rugzak:   klik 1 de gemeten factor, klik 2 de voorspellingen, klik 3 de controle en de grens van een minuut.
 * De tijden zijn gemeten op de laptop van de docent; die van de klas verschillen, de factoren niet veel.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Rij = { n: number; telt: string; tijd: string; soort: 'gemeten' | 'voorspeld' | 'vraag'; stap?: string; vanaf: number; markeer?: boolean }

const props = withDefaults(defineProps<{ spoor?: 'rondreis' | 'rugzak'; vast?: number }>(), { spoor: 'rondreis', vast: undefined })
const { $clicks } = useSlideContext()
const k = computed(() => props.vast ?? $clicks.value ?? 0)

const data = {
  rondreis: {
    eenheid: 'steden',
    telkop: 'routes',
    stapkop: 'keer zoveel routes',
    rijen: [
      { n: 8, telt: '5 040', tijd: '0,017 s', soort: 'gemeten', stap: '', vanaf: 0 },
      { n: 9, telt: '40 320', tijd: '0,16 s', soort: 'gemeten', stap: '× 8', vanaf: 0 },
      { n: 10, telt: '362 880', tijd: '1,7 s', soort: 'gemeten', stap: '× 9', vanaf: 0 },
      { n: 11, telt: '3 628 800', tijd: '?', soort: 'vraag', stap: '', vanaf: 0 },
      { n: 11, telt: '3 628 800', tijd: 'ongeveer 17 s', soort: 'voorspeld', stap: '× 10', vanaf: 2 },
      { n: 12, telt: '39 916 800', tijd: 'ongeveer 3 min', soort: 'voorspeld', stap: '× 11', vanaf: 4 },
      { n: 13, telt: '479 001 600', tijd: 'ongeveer 37 min', soort: 'voorspeld', stap: '× 12', vanaf: 4 },
      { n: 14, telt: '6 227 020 800', tijd: 'ongeveer 8 uur', soort: 'voorspeld', stap: '× 13', vanaf: 4 },
      { n: 15, telt: '87 178 291 200', tijd: 'ongeveer 4,7 dagen', soort: 'voorspeld', stap: '× 14', vanaf: 4 },
    ] as Rij[],
    zinnen: [
      'Alle routes proberen op een laptop. Schrijf je schatting voor 11 steden op.',
      'Elke stad erbij: de routes worden 8, dan 9 keer zoveel.',
      'Volgende stap: 10 keer zoveel routes, dus ongeveer 10 keer zoveel tijd.',
      'Gemeten: 21 s. Iets langer, maar dezelfde orde van grootte.',
      'Dit hoef je niet meer te draaien: je rekent het door.',
    ],
    gemeten11: '21 s',
  },
  rugzak: {
    eenheid: 'voorwerpen',
    telkop: 'rugzakken',
    stapkop: 'keer zoveel tijd',
    rijen: [
      { n: 14, telt: '16 384', tijd: '0,036 s', soort: 'gemeten', stap: '', vanaf: 0 },
      { n: 16, telt: '65 536', tijd: '0,14 s', soort: 'gemeten', stap: '× 3,9', vanaf: 0 },
      { n: 18, telt: '262 144', tijd: '0,61 s', soort: 'gemeten', stap: '× 4,4', vanaf: 0 },
      { n: 20, telt: '1 048 576', tijd: 'ongeveer 2,7 s', soort: 'voorspeld', stap: '× 4,4', vanaf: 2 },
      { n: 22, telt: '4 194 304', tijd: 'ongeveer 12 s', soort: 'voorspeld', stap: '× 4,4', vanaf: 2 },
      { n: 24, telt: '16 777 216', tijd: 'ongeveer 52 s', soort: 'voorspeld', stap: '× 4,4', vanaf: 2, markeer: true },
      { n: 26, telt: '67 108 864', tijd: 'ongeveer 3,8 min', soort: 'voorspeld', stap: '× 4,4', vanaf: 2 },
    ] as Rij[],
    zinnen: [
      'Zo lang duurde het op een laptop. Wat gebeurt er met de tijd bij twee voorwerpen erbij?',
      'Twee voorwerpen erbij: ongeveer 4 keer zoveel tijd. We rekenen met de laatste factor, 4,4.',
      'We rekenen door met 4,4 per twee voorwerpen.',
      'Controle: 20 voorwerpen duurde 2,9 s. Binnen een minuut: hoogstens 24 voorwerpen.',
    ],
    gemeten11: '',
  },
}

const d = computed(() => data[props.spoor])
const rijen = computed(() => {
  const r = d.value.rijen.filter((x) => k.value >= x.vanaf)
  if (props.spoor === 'rondreis') {
    // de vraagrij verdwijnt zodra de voorspelling er staat
    return r.filter((x) => !(x.soort === 'vraag' && k.value >= 2))
  }
  return r
})
const toonStap = computed(() => k.value >= 1)
const zin = computed(() => d.value.zinnen[Math.min(k.value, d.value.zinnen.length - 1)])
const gemeten = (x: Rij) => props.spoor === 'rondreis' && x.n === 11 && x.soort === 'voorspeld' && k.value >= 3
const controle20 = computed(() => props.spoor === 'rugzak' && k.value >= 3)
</script>

<template>
  <div class="mv">
    <table class="mv-tabel">
      <thead>
        <tr>
          <th>{{ d.eenheid }}</th>
          <th>{{ d.telkop }}</th>
          <th>tijd</th>
          <th v-if="toonStap">{{ d.stapkop }}</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(x, i) in rijen" :key="i"
          :class="['mv-' + x.soort, { 'is-grens': x.markeer && (spoor === 'rondreis' ? k >= 4 : k >= 3) }]"
        >
          <td>{{ x.n }}</td>
          <td>{{ x.telt }}</td>
          <td>
            <span :class="{ 'mv-doorgestreept': gemeten(x) }">{{ x.tijd }}</span>
            <span v-if="gemeten(x)" class="mv-meting"> gemeten: {{ d.gemeten11 }}</span>
            <span v-if="controle20 && x.n === 20" class="mv-meting"> gemeten: 2,9 s</span>
          </td>
          <td v-if="toonStap" class="mv-stap">{{ k >= x.vanaf || x.soort === 'gemeten' ? x.stap : '' }}</td>
        </tr>
      </tbody>
    </table>
    <p class="les-bijschrift mv-zin">{{ zin }}</p>
  </div>
</template>

<style>
.mv { margin-top: 4px; }
.slidev-layout table.mv-tabel { margin-top: 0; font-size: 21px; }
.mv-tabel td, .mv-tabel th { white-space: nowrap; }
.mv-tabel th { color: var(--c-moss); font-size: 16px; font-weight: 700; }
.mv-tabel td { padding-top: 2px; padding-bottom: 2px; }
.mv-gemeten td { color: var(--c-ink); font-weight: 700; }
.mv-voorspeld td { color: var(--c-moss); }
.mv-voorspeld td:nth-child(3) { font-weight: 900; color: var(--c-forest); }
.mv-vraag td { color: var(--c-moss); }
.mv-vraag td:nth-child(3) { font-size: 30px; font-weight: 900; color: var(--c-forest); }
.mv-stap { font-weight: 900; color: var(--c-forest); }
.mv-doorgestreept { text-decoration: line-through; text-decoration-color: var(--c-moss); }
.mv-meting { font-weight: 900; color: var(--c-ink); background: var(--c-sunflower); border-radius: 4px; padding: 0 6px; margin-left: 4px; }
.mv-tabel tr.is-grens td { box-shadow: inset 0 -3px 0 var(--c-sunflower); }
.slidev-layout p.mv-zin { font-size: 22px; color: var(--c-ink); margin-top: 4px; }
@container dia (max-width: 700px) {
  .slidev-layout table.mv-tabel { font-size: 18px; }
  .mv-tabel td, .mv-tabel th { white-space: normal; padding-right: 10px; }
  .mv-vraag td:nth-child(3) { font-size: 22px; }
  .mv-meting { padding: 0 3px; margin-left: 0; }
  .slidev-layout p.mv-zin { font-size: 20px; }
}
</style>
