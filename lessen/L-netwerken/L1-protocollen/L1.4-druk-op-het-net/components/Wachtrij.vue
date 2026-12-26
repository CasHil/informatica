<script setup lang="ts">
/**
 * Een router met een wachtrij, tik voor tik. Elke klik is één tik.
 * Regels per tik: eerst komen de pakketjes binnen; wat niet in de rij past, valt weg;
 * daarna stuurt de router er `snelheid` door. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks:` op de slide gelijk aan het aantal tikken (aankomsten.length).
 *
 *   <Wachtrij :aankomsten="[3, 3, 3, 3]" :snelheid="2" :buffer="6" />
 *   met `opnieuw`: elk pakketje dat in de vorige tik wegviel, komt in deze tik er nog een keer bij.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  aankomsten: number[]
  snelheid?: number
  buffer?: number
  begin?: number
  opnieuw?: boolean
  tabel?: boolean
  at?: number
}>(), { snelheid: 2, buffer: 6, begin: 0, opnieuw: false, tabel: true, at: 1 })

interface Tik {
  tik: number
  nieuw: number
  opnieuw: number
  binnen: number
  past: number
  weg: number
  verstuurd: number
  rij: number
  wacht: number | null
  totaalWeg: number
  gedachte: string
}

const eenOfMeer = (n: number, een: string, meer: string) => (n === 1 ? een : meer)

function plekZin(t: Pick<Tik, 'binnen' | 'past' | 'weg'>) {
  if (t.weg > 0) return `er is plek voor ${t.past}, dus ${t.weg} ${eenOfMeer(t.weg, 'valt', 'vallen')} weg`
  return eenOfMeer(t.binnen, 'dat past', 'ze passen allemaal')
}

function vertel(t: Omit<Tik, 'gedachte' | 'totaalWeg'>) {
  const delen = [
    `Tik ${t.tik}: er ${eenOfMeer(t.binnen, 'komt', 'komen')} ${t.binnen} binnen${t.opnieuw > 0 ? ` (${t.nieuw} nieuw en ${t.opnieuw} opnieuw)` : ''}`,
    plekZin(t),
    `de router stuurt er ${t.verstuurd}`,
    `er ${eenOfMeer(t.rij, 'blijft', 'blijven')} ${t.rij} over`,
  ]
  if (!props.tabel && t.wacht !== null) delen.push(`het laatste pakketje wacht ${t.wacht} ${eenOfMeer(t.wacht, 'tik', 'tikken')}`)
  return `${delen.join(', ')}.`
}

const tikken = computed<Tik[]>(() => {
  const uit: Tik[] = [{
    tik: 0, nieuw: 0, opnieuw: 0, binnen: 0, past: 0, weg: 0, verstuurd: 0, rij: props.begin,
    wacht: null, totaalWeg: 0,
    gedachte: props.begin > 0
      ? `Er staan al ${props.begin} pakketjes in de rij. De router stuurt er ${props.snelheid} per tik door.`
      : `De rij is leeg. De router stuurt er ${props.snelheid} per tik door en de rij heeft ${props.buffer} plekken.`,
  }]
  let rij = props.begin
  let wegVorige = 0
  let totaalWeg = 0
  props.aankomsten.forEach((nieuw, i) => {
    const opnieuw = props.opnieuw ? wegVorige : 0
    const binnen = nieuw + opnieuw
    const past = Math.min(binnen, props.buffer - rij)
    const weg = binnen - past
    const p = rij + past
    const verstuurd = Math.min(props.snelheid, p)
    rij = p - verstuurd
    const wacht = past > 0 ? Math.floor((p - 1) / props.snelheid) : null
    totaalWeg += weg
    wegVorige = weg
    uit.push({ tik: i + 1, nieuw, opnieuw, binnen, past, weg, verstuurd, rij, wacht, totaalWeg, gedachte: vertel({ tik: i + 1, nieuw, opnieuw, binnen, past, weg, verstuurd, rij, wacht }) })
  })
  return uit
})

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), tikken.value.length - 1))
const nu = computed(() => tikken.value[stap.value])
const kolommen = computed(() => tikken.value.slice(1))
const heeftOpnieuw = computed(() => props.opnieuw)
</script>

<template>
  <div class="wr">
    <div class="wr-boven">
      <div class="wr-deel">
        <div class="wr-label">binnen{{ stap > 0 ? ` in tik ${stap}` : '' }}</div>
        <div class="wr-blokken wr-binnen">
          <span v-for="i in nu.past" :key="'p' + i" class="wr-blok is-past" />
          <span v-for="i in nu.weg" :key="'w' + i" class="wr-blok is-weg" />
          <span v-if="nu.binnen === 0" class="wr-leeg">geen</span>
        </div>
      </div>
      <div class="wr-deel wr-midden">
        <div class="wr-label">wachtrij: {{ nu.rij }} van {{ buffer }} plekken</div>
        <div class="wr-blokken">
          <span v-for="i in buffer" :key="i" class="wr-plek" :class="{ 'is-vol': i <= nu.rij }" />
        </div>
      </div>
      <div class="wr-deel">
        <div class="wr-label">verstuurd</div>
        <div class="wr-blokken wr-uit">
          <span v-for="i in nu.verstuurd" :key="i" class="wr-blok is-uit" />
          <span v-if="nu.verstuurd === 0" class="wr-leeg">geen</span>
        </div>
      </div>
      <div class="wr-deel wr-teller">
        <div class="wr-label">verloren</div>
        <div class="wr-getal" :class="{ 'is-aan': nu.totaalWeg > 0 }">{{ nu.totaalWeg }}</div>
      </div>
    </div>

    <table v-if="tabel" class="wr-tabel">
      <thead>
        <tr>
          <th>tik</th>
          <th v-for="k in kolommen" :key="k.tik" :class="{ 'is-nu': k.tik === stap }">{{ k.tik }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="heeftOpnieuw">
          <td>nieuw</td>
          <td v-for="k in kolommen" :key="k.tik" :class="{ 'is-nu': k.tik === stap }">{{ k.tik <= stap ? k.nieuw : '' }}</td>
        </tr>
        <tr v-if="heeftOpnieuw">
          <td>opnieuw erbij</td>
          <td v-for="k in kolommen" :key="k.tik" :class="{ 'is-nu': k.tik === stap }">{{ k.tik <= stap ? k.opnieuw : '' }}</td>
        </tr>
        <tr>
          <td>komt binnen</td>
          <td v-for="k in kolommen" :key="k.tik" :class="{ 'is-nu': k.tik === stap }">{{ k.tik <= stap ? k.binnen : '' }}</td>
        </tr>
        <tr>
          <td>valt weg</td>
          <td v-for="k in kolommen" :key="k.tik" :class="{ 'is-nu': k.tik === stap, 'is-weg': k.tik <= stap && k.weg > 0 }">{{ k.tik <= stap ? k.weg : '' }}</td>
        </tr>
        <tr>
          <td>verstuurd</td>
          <td v-for="k in kolommen" :key="k.tik" :class="{ 'is-nu': k.tik === stap }">{{ k.tik <= stap ? k.verstuurd : '' }}</td>
        </tr>
        <tr>
          <td>blijft in de rij</td>
          <td v-for="k in kolommen" :key="k.tik" :class="{ 'is-nu': k.tik === stap }">{{ k.tik <= stap ? k.rij : '' }}</td>
        </tr>
        <tr>
          <td>wachttijd (tikken)</td>
          <td v-for="k in kolommen" :key="k.tik" :class="{ 'is-nu': k.tik === stap }">{{ k.tik <= stap ? (k.wacht === null ? '-' : k.wacht) : '' }}</td>
        </tr>
      </tbody>
    </table>
    <p class="wr-gedachte">{{ nu.gedachte }}</p>
  </div>
</template>

<style>
.wr { margin-top: 2px; }
.wr-boven { display: flex; align-items: flex-start; gap: 28px; }
.wr-deel { min-width: 120px; }
.wr-midden { min-width: 270px; }
.wr-label { font-size: 17px; font-weight: 700; color: var(--c-moss); margin-bottom: 6px; white-space: nowrap; }
.wr-blokken { display: flex; gap: 5px; min-height: 36px; align-items: center; flex-wrap: wrap; max-width: 220px; }
.wr-midden .wr-blokken { max-width: none; }
.wr-blok { width: 26px; height: 26px; border-radius: var(--r-sm); background: var(--c-forest); }
.wr-blok.is-weg { background: var(--c-sunflower); }
.wr-blok.is-uit { background: var(--c-sage); }
.wr-plek {
  width: 36px; height: 36px; border-radius: var(--r-sm);
  box-shadow: inset 0 0 0 2px var(--c-sage);
  transition: background-color 0.3s ease;
}
.wr-plek.is-vol { background: var(--c-forest); box-shadow: none; }
.wr-leeg { font-size: 17px; color: var(--c-moss); }
.wr-getal {
  font-size: 40px; font-weight: 700; line-height: 36px; color: var(--c-moss);
  font-variant-numeric: tabular-nums;
}
.wr-getal.is-aan { color: var(--c-ink); background: var(--c-sunflower); border-radius: var(--r-sm); padding: 0 12px; display: inline-block; }
.slidev-layout table.wr-tabel { font-size: 18px; margin-top: 14px; width: 100%; }
.slidev-layout table.wr-tabel th,
.slidev-layout table.wr-tabel td {
  padding: 3px 6px; text-align: center; font-variant-numeric: tabular-nums; min-width: 40px;
}
.slidev-layout table.wr-tabel th:first-child,
.slidev-layout table.wr-tabel td:first-child { text-align: left; padding-right: 14px; white-space: nowrap; color: var(--c-forest); font-weight: 700; }
.slidev-layout table.wr-tabel .is-nu { background: var(--c-sage); }
.slidev-layout table.wr-tabel td.is-weg { background: var(--c-sunflower); font-weight: 700; }
.slidev-layout p.wr-gedachte { font-size: 21px; margin-top: 10px; min-height: 2.6em; max-width: 848px; }
@container dia (max-width: 700px) {
  .wr-boven { flex-wrap: wrap; gap: 12px 24px; }
  .wr-deel { min-width: 100px; }
  .wr-midden { min-width: 0; flex: 1 1 100%; order: -1; }
  .wr-label { font-size: 16px; white-space: normal; }
  .wr-leeg { font-size: 16px; }
  .slidev-layout table.wr-tabel { font-size: 16px; }
  .slidev-layout table.wr-tabel th,
  .slidev-layout table.wr-tabel td { padding: 3px 2px; min-width: 24px; }
  .slidev-layout table.wr-tabel th:first-child,
  .slidev-layout table.wr-tabel td:first-child { padding-right: 6px; white-space: normal; }
  .slidev-layout p.wr-gedachte { max-width: 100%; }
}
</style>
