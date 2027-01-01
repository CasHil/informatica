<script setup lang="ts">
/**
 * Een beslisboom die uit voorbeelden ontstaat. Tien dagen met wat het weer was en of Sam toen
 * naar het strand ging. De computer zoekt zelf de vraag die de dagen het schoonst in twee
 * groepen splitst (kleinste Gini-onzuiverheid), vraagt daarna verder in de groep die nog
 * gemengd is, en laat dan een nieuwe dag langs de vragen lopen tot hij bij een antwoord is.
 * De boom wordt in de component berekend; de stap komt uit het kliknummer.
 *
 *   <BoomBeslis />        zet `clicks: 5` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()

interface Dag { nr: number; zon: boolean; warm: boolean; wind: boolean; strand: boolean }
const DAGEN: Dag[] = [
  { nr: 1, zon: true, warm: true, wind: false, strand: true },
  { nr: 2, zon: true, warm: true, wind: true, strand: true },
  { nr: 3, zon: true, warm: true, wind: false, strand: true },
  { nr: 4, zon: false, warm: true, wind: false, strand: false },
  { nr: 5, zon: false, warm: true, wind: true, strand: false },
  { nr: 6, zon: true, warm: false, wind: false, strand: false },
  { nr: 7, zon: true, warm: false, wind: true, strand: false },
  { nr: 8, zon: false, warm: false, wind: false, strand: false },
  { nr: 9, zon: false, warm: false, wind: true, strand: false },
  { nr: 10, zon: false, warm: true, wind: true, strand: false },
]
type Kenmerk = 'zon' | 'warm' | 'wind'
const VRAGEN: Record<Kenmerk, string> = { zon: 'Schijnt de zon?', warm: 'Is het warm?', wind: 'Waait het?' }
const NIEUW: Dag = { nr: 0, zon: true, warm: false, wind: true, strand: false }

interface Splitsing { vraag: Kenmerk; ja: Knoop; nee: Knoop }
interface Knoop { dagen: Dag[]; diepte: number; x: number; splitsing?: Splitsing }
const aantalJa = (d: Dag[]) => d.filter((x) => x.strand).length
const gini = (d: Dag[]) => { if (!d.length) return 0; const p = aantalJa(d) / d.length; return 1 - p * p - (1 - p) * (1 - p) }
const gemengd = (d: Dag[]) => aantalJa(d) > 0 && aantalJa(d) < d.length

function besteVraag(dagen: Dag[]): Kenmerk | null {
  let beste: Kenmerk | null = null
  let besteScore = Infinity
  for (const v of Object.keys(VRAGEN) as Kenmerk[]) {
    const ja = dagen.filter((d) => d[v])
    const nee = dagen.filter((d) => !d[v])
    if (!ja.length || !nee.length) continue
    const score = (ja.length * gini(ja) + nee.length * gini(nee)) / dagen.length
    if (score < besteScore - 1e-9) { besteScore = score; beste = v }
  }
  return beste
}
function bouw(dagen: Dag[], diepte: number): Knoop {
  const vraag = gemengd(dagen) ? besteVraag(dagen) : null
  if (!vraag) return { dagen, diepte, x: 0 }
  const ja = bouw(dagen.filter((d) => d[vraag]), diepte + 1)
  const nee = bouw(dagen.filter((d) => !d[vraag]), diepte + 1)
  return { dagen, diepte, x: 0, splitsing: { vraag, ja, nee } }
}
const boom = bouw(DAGEN, 0)

// Layout: leaves spread evenly, a question sits in the middle of its two answers.
const knopen: Knoop[] = []
let blad = 0
function plaats(k: Knoop): void {
  knopen.push(k)
  if (!k.splitsing) { k.x = blad++; return }
  const { ja, nee } = k.splitsing
  plaats(ja); plaats(nee)
  k.x = (ja.x + nee.x) / 2
}
plaats(boom)
const bladeren = blad
const maxDiepte = Math.max(...knopen.map((k) => k.diepte))
const xPct = (k: Knoop) => ((k.x + 0.5) / bladeren) * 100
const RIJ = 128
const HOOGTE = (maxDiepte + 1) * RIJ - 30

// The path of the new day.
const pad: Knoop[] = []
for (let k: Knoop | undefined = boom; k;) {
  pad.push(k)
  k = k.splitsing && (NIEUW[k.splitsing.vraag] ? k.splitsing.ja : k.splitsing.nee)
}
const antwoord = (d: Dag[]) => (aantalJa(d) > 0 ? 'Naar het strand' : 'Thuisblijven')

const STAPPEN = maxDiepte + pad.length
const stap = computed(() => Math.min(STAPPEN, Math.max(0, $clicks.value ?? 0)))
const zichtbaarTot = computed(() => Math.min(stap.value, maxDiepte)) // deepest level revealed
const loop = computed(() => Math.max(0, stap.value - maxDiepte)) // nodes of the path walked
const zichtbaar = (k: Knoop) => k.diepte === 0 || k.diepte <= zichtbaarTot.value
const opPad = (k: Knoop) => loop.value > 0 && pad.slice(0, loop.value).includes(k)

const lijst = (d: Dag[]) => d.map((x) => x.nr).join(', ')
const telling = (k: Knoop) => `${k.dagen.length} dagen: ${aantalJa(k.dagen)} strand, ${k.dagen.length - aantalJa(k.dagen)} thuis`
const jaNee = (b: boolean) => (b ? 'ja' : 'nee')

function zegSplitsing({ vraag, ja, nee }: Splitsing, diepte: number) {
  return diepte === 0
    ? `De computer probeert elke vraag en kiest degene die de dagen het schoonst splitst: **${VRAGEN[vraag]}** Bij ja zijn het de dagen ${lijst(ja.dagen)} (${aantalJa(ja.dagen)} van ${ja.dagen.length} naar het strand), bij nee de dagen ${lijst(nee.dagen)}${aantalJa(nee.dagen) === 0 ? ': dan ging Sam nooit' : ''}.`
    : `Dezelfde truc in de groep die nog gemengd is: **${VRAGEN[vraag]}** Bij ja de dagen ${lijst(ja.dagen)}, bij nee de dagen ${lijst(nee.dagen)}. Nu zit in elke groep maar één soort dag, dus de boom is klaar.`
}
function zegPad({ dagen, splitsing }: Knoop, n: number) {
  if (!splitsing) return `Warm is ${jaNee(NIEUW.warm)}, dus de tak nee. Een blad: **${antwoord(dagen)}**. De boom voorspelt dat Sam ${aantalJa(dagen) > 0 ? 'naar het strand gaat' : 'thuisblijft'}, omdat dat bij alle ${dagen.length} dagen in dit blad zo was.`
  const vraag = VRAGEN[splitsing.vraag]
  return n === 1
    ? `Een nieuwe dag: zon ${jaNee(NIEUW.zon)}, warm ${jaNee(NIEUW.warm)}, wind ${jaNee(NIEUW.wind)}. Hij begint bovenaan bij de eerste vraag: **${vraag}**`
    : `Zon is ${jaNee(NIEUW.zon)}, dus de tak ja. Volgende vraag: **${vraag}** De vraag naar de wind komt nergens voor: die splitste de dagen niet beter.`
}

const tekst = computed(() => {
  const s = stap.value
  if (s === 0) return `Tien dagen uit het logboek van Sam: het weer, en of hij toen naar het strand ging (${aantalJa(DAGEN)} keer) of thuisbleef (${DAGEN.length - aantalJa(DAGEN)} keer). De computer zoekt een boom van vragen waarmee hij van een nieuwe dag kan raden wat Sam doet.`
  if (s <= maxDiepte) {
    return knopen.flatMap(({ splitsing, diepte }) => (splitsing && diepte === s - 1 ? [zegSplitsing(splitsing, diepte)] : [])).join(' ')
  }
  const n = s - maxDiepte
  return zegPad(pad[n - 1], n)
})
const html = (t: string) => t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
</script>

<template>
  <div class="bb">
    <div class="bb-boven">
      <table class="bb-tabel" aria-label="Het logboek van Sam">
        <thead><tr><th>Dag</th><th>Zon</th><th>Warm</th><th>Wind</th><th>Sam</th></tr></thead>
        <tbody>
          <tr v-for="d in DAGEN" :key="d.nr" :class="{ 'is-strand': d.strand }">
            <td>{{ d.nr }}</td><td>{{ jaNee(d.zon) }}</td><td>{{ jaNee(d.warm) }}</td><td>{{ jaNee(d.wind) }}</td>
            <td><b>{{ d.strand ? 'strand' : 'thuis' }}</b></td>
          </tr>
          <tr v-if="loop > 0" class="is-nieuw">
            <td>nieuw</td><td>{{ jaNee(NIEUW.zon) }}</td><td>{{ jaNee(NIEUW.warm) }}</td><td>{{ jaNee(NIEUW.wind) }}</td>
            <td><b>{{ loop >= pad.length ? (aantalJa(pad[pad.length - 1].dagen) > 0 ? 'strand' : 'thuis') : '?' }}</b></td>
          </tr>
        </tbody>
      </table>
      <div class="bb-boom" :style="{ height: `${HOOGTE}px` }">
        <svg class="bb-lijnen" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <template v-for="(k, ki) in knopen" :key="ki">
            <template v-if="k.splitsing && zichtbaar(k.splitsing.ja)">
              <line
                v-for="(kind, i) in [k.splitsing.ja, k.splitsing.nee]" :key="i"
                :x1="xPct(k)" :y1="((k.diepte * RIJ + 74) / HOOGTE) * 100"
                :x2="xPct(kind)" :y2="((kind.diepte * RIJ) / HOOGTE) * 100"
                :class="{ 'is-pad': opPad(kind) }" vector-effect="non-scaling-stroke"
              />
            </template>
          </template>
        </svg>
        <template v-for="(k, ki) in knopen" :key="ki">
          <div
            v-if="zichtbaar(k)" class="bb-knoop"
            :class="{ 'is-blad': !k.splitsing, 'is-strand': !k.splitsing && aantalJa(k.dagen) > 0, 'is-pad': opPad(k) }"
            :style="{ left: `${xPct(k)}%`, top: `${k.diepte * RIJ}px` }"
          >
            <template v-if="k.splitsing"><b>{{ VRAGEN[k.splitsing.vraag] }}</b><span>{{ telling(k) }}</span></template>
            <template v-else><b>{{ antwoord(k.dagen) }}</b><span>dag {{ lijst(k.dagen) }}</span></template>
          </div>
          <template v-if="k.splitsing && zichtbaar(k.splitsing.ja)">
            <span class="bb-tak" :style="{ left: `${(xPct(k) + xPct(k.splitsing.ja)) / 2}%`, top: `${k.diepte * RIJ + 82}px` }">ja</span>
            <span class="bb-tak" :style="{ left: `${(xPct(k) + xPct(k.splitsing.nee)) / 2}%`, top: `${k.diepte * RIJ + 82}px` }">nee</span>
          </template>
        </template>
      </div>
    </div>
    <p class="bb-tekst" v-html="html(tekst)" />
  </div>
</template>

<style scoped>
.bb { width: 100%; max-width: 880px; margin: 0 auto; font-family: var(--f-sans, system-ui, sans-serif); color: var(--c-ink); }
.bb-boven { display: flex; gap: 20px; align-items: flex-start; flex-wrap: wrap; }
.bb-tabel { border-collapse: collapse; font-size: 14px; flex: 0 0 auto; }
.bb-tabel th, .bb-tabel td { padding: 3px 9px; text-align: left; border-bottom: 1px solid color-mix(in srgb, var(--c-ink) 12%, transparent); }
.bb-tabel th { font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; opacity: 0.7; }
.bb-tabel tr.is-strand td:last-child { color: #1a4a7d; }
.bb-tabel tr.is-nieuw { background: color-mix(in srgb, var(--c-sunflower) 30%, transparent); }
.bb-boom { position: relative; flex: 1 1 360px; min-width: 300px; }
.bb-lijnen { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.bb-lijnen line { stroke: color-mix(in srgb, var(--c-ink) 30%, transparent); stroke-width: 2; }
.bb-lijnen line.is-pad { stroke: #d62828; stroke-width: 4; }
.bb-knoop { position: absolute; width: 30%; min-width: 108px; transform: translateX(-50%); box-sizing: border-box; padding: 6px 8px; border-radius: 10px; background: var(--c-forest); color: var(--c-cream); text-align: center; font-size: 14px; line-height: 1.2; transition: box-shadow 0.3s ease; }
.bb-knoop b { display: block; font-size: 15px; }
.bb-knoop span { display: block; font-size: 12px; opacity: 0.85; margin-top: 2px; }
.bb-knoop.is-blad { background: var(--c-sage); color: var(--c-ink); }
.bb-knoop.is-blad.is-strand { background: var(--c-sunflower); }
.bb-knoop.is-pad { box-shadow: 0 0 0 3px #ffffff, 0 0 0 5px #d62828; }
.bb-tak { position: absolute; transform: translate(-50%, 0); font-size: 13px; font-weight: 800; background: var(--c-cream); padding: 0 4px; border-radius: 4px; }
.bb-tekst { margin: 14px 0 0; font-size: 17px; line-height: 1.45; min-height: 4.4em; }
@media (prefers-reduced-motion: reduce) { .bb-knoop { transition: none; } }
@container dia (max-width: 700px) {
  .bb-boven { flex-direction: column; gap: 12px; }
  .bb-tabel { font-size: 16px; }
  .bb-tabel th { font-size: 16px; }
  .bb-boom { flex: none; width: 100%; min-width: 0; }
  .bb-knoop { width: 32%; min-width: 0; font-size: 16px; padding: 4px 4px; }
  .bb-knoop b, .bb-knoop span { font-size: 16px; }
  .bb-tak { font-size: 16px; }
  .bb-tekst { font-size: 20px; }
}
</style>
