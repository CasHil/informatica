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

interface Knoop { dagen: Dag[]; diepte: number; vraag?: Kenmerk; ja?: Knoop; nee?: Knoop; x: number }
const aantalJa = (d: Dag[]) => d.filter((x) => x.strand).length
const gini = (d: Dag[]) => { if (!d.length) return 0; const p = aantalJa(d) / d.length; return 1 - p * p - (1 - p) * (1 - p) }
const gemengd = (d: Dag[]) => aantalJa(d) > 0 && aantalJa(d) < d.length

function bouw(dagen: Dag[], diepte: number): Knoop {
  const k: Knoop = { dagen, diepte, x: 0 }
  if (!gemengd(dagen)) return k
  let beste: Kenmerk | null = null
  let besteScore = Infinity
  for (const v of Object.keys(VRAGEN) as Kenmerk[]) {
    const ja = dagen.filter((d) => d[v])
    const nee = dagen.filter((d) => !d[v])
    if (!ja.length || !nee.length) continue
    const score = (ja.length * gini(ja) + nee.length * gini(nee)) / dagen.length
    if (score < besteScore - 1e-9) { besteScore = score; beste = v }
  }
  if (!beste) return k
  k.vraag = beste
  k.ja = bouw(dagen.filter((d) => d[beste!]), diepte + 1)
  k.nee = bouw(dagen.filter((d) => !d[beste!]), diepte + 1)
  return k
}
const boom = bouw(DAGEN, 0)

// Layout: leaves spread evenly, a question sits in the middle of its two answers.
const knopen: Knoop[] = []
let blad = 0
function plaats(k: Knoop): void {
  knopen.push(k)
  if (!k.vraag) { k.x = blad++; return }
  plaats(k.ja!); plaats(k.nee!)
  k.x = (k.ja!.x + k.nee!.x) / 2
}
plaats(boom)
const bladeren = blad
const maxDiepte = Math.max(...knopen.map((k) => k.diepte))
const xPct = (k: Knoop) => ((k.x + 0.5) / bladeren) * 100
const RIJ = 128
const HOOGTE = (maxDiepte + 1) * RIJ - 30

// The path of the new day.
const pad: Knoop[] = []
for (let k: Knoop = boom; ; k = NIEUW[k.vraag!] ? k.ja! : k.nee!) { pad.push(k); if (!k.vraag) break }
const ANTWOORD = (k: Knoop) => (aantalJa(k.dagen) > 0 ? 'Naar het strand' : 'Thuisblijven')

const STAPPEN = maxDiepte + pad.length
const stap = computed(() => Math.min(STAPPEN, Math.max(0, $clicks.value ?? 0)))
const zichtbaarTot = computed(() => Math.min(stap.value, maxDiepte)) // deepest level revealed
const loop = computed(() => Math.max(0, stap.value - maxDiepte)) // nodes of the path walked
const zichtbaar = (k: Knoop) => k.diepte === 0 || k.diepte <= zichtbaarTot.value
const opPad = (k: Knoop) => loop.value > 0 && pad.slice(0, loop.value).includes(k)

const lijst = (d: Dag[]) => d.map((x) => x.nr).join(', ')
const telling = (k: Knoop) => `${k.dagen.length} dagen: ${aantalJa(k.dagen)} strand, ${k.dagen.length - aantalJa(k.dagen)} thuis`
const jaNee = (b: boolean) => (b ? 'ja' : 'nee')

const tekst = computed(() => {
  const s = stap.value
  if (s === 0) return `Tien dagen uit het logboek van Sam: het weer, en of hij toen naar het strand ging (${aantalJa(DAGEN)} keer) of thuisbleef (${DAGEN.length - aantalJa(DAGEN)} keer). De computer zoekt een boom van vragen waarmee hij van een nieuwe dag kan raden wat Sam doet.`
  if (s <= maxDiepte) {
    return knopen.filter((k) => k.vraag && k.diepte === s - 1).map((k) => {
      const ja = k.ja!, nee = k.nee!
      return k.diepte === 0
        ? `De computer probeert elke vraag en kiest degene die de dagen het schoonst splitst: **${VRAGEN[k.vraag!]}** Bij ja zijn het de dagen ${lijst(ja.dagen)} (${aantalJa(ja.dagen)} van ${ja.dagen.length} naar het strand), bij nee de dagen ${lijst(nee.dagen)}${aantalJa(nee.dagen) === 0 ? ': dan ging Sam nooit' : ''}.`
        : `Dezelfde truc in de groep die nog gemengd is: **${VRAGEN[k.vraag!]}** Bij ja de dagen ${lijst(ja.dagen)}, bij nee de dagen ${lijst(nee.dagen)}. Nu zit in elke groep maar één soort dag, dus de boom is klaar.`
    }).join(' ')
  }
  const n = s - maxDiepte
  const k = pad[n - 1]
  if (n === 1) return `Een nieuwe dag: zon ${jaNee(NIEUW.zon)}, warm ${jaNee(NIEUW.warm)}, wind ${jaNee(NIEUW.wind)}. Hij begint bovenaan bij de eerste vraag: **${VRAGEN[k.vraag!]}**`
  if (k.vraag) return `Zon is ${jaNee(NIEUW.zon)}, dus de tak ja. Volgende vraag: **${VRAGEN[k.vraag]}** De vraag naar de wind komt nergens voor: die splitste de dagen niet beter.`
  return `Warm is ${jaNee(NIEUW.warm)}, dus de tak nee. Een blad: **${ANTWOORD(k)}**. De boom voorspelt dat Sam ${aantalJa(k.dagen) > 0 ? 'naar het strand gaat' : 'thuisblijft'}, omdat dat bij alle ${k.dagen.length} dagen in dit blad zo was.`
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
            <template v-if="k.vraag && zichtbaar(k.ja!)">
              <line
                v-for="(kind, i) in [k.ja!, k.nee!]" :key="i"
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
            :class="{ 'is-blad': !k.vraag, 'is-strand': !k.vraag && aantalJa(k.dagen) > 0, 'is-pad': opPad(k) }"
            :style="{ left: `${xPct(k)}%`, top: `${k.diepte * RIJ}px` }"
          >
            <template v-if="k.vraag"><b>{{ VRAGEN[k.vraag] }}</b><span>{{ telling(k) }}</span></template>
            <template v-else><b>{{ ANTWOORD(k) }}</b><span>dag {{ lijst(k.dagen) }}</span></template>
          </div>
          <template v-if="k.vraag && zichtbaar(k.ja!)">
            <span class="bb-tak" :style="{ left: `${(xPct(k) + xPct(k.ja!)) / 2}%`, top: `${k.diepte * RIJ + 82}px` }">ja</span>
            <span class="bb-tak" :style="{ left: `${(xPct(k) + xPct(k.nee!)) / 2}%`, top: `${k.diepte * RIJ + 82}px` }">nee</span>
          </template>
        </template>
      </div>
    </div>
    <p class="bb-tekst" v-html="html(tekst)" />
  </div>
</template>

<style scoped>
.bb { width: 100%; max-width: 880px; margin: 0 auto; font-family: var(--f-sans, system-ui, sans-serif); color: var(--c-ink, #1b1f1c); }
.bb-boven { display: flex; gap: 20px; align-items: flex-start; flex-wrap: wrap; }
.bb-tabel { border-collapse: collapse; font-size: 14px; flex: 0 0 auto; }
.bb-tabel th, .bb-tabel td { padding: 3px 9px; text-align: left; border-bottom: 1px solid rgb(27 31 28 / 0.12); }
.bb-tabel th { font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; opacity: 0.7; }
.bb-tabel tr.is-strand td:last-child { color: #8a6500; }
.bb-tabel tr.is-nieuw { background: rgb(242 183 5 / 0.3); }
.bb-boom { position: relative; flex: 1 1 360px; min-width: 300px; }
.bb-lijnen { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.bb-lijnen line { stroke: rgb(27 31 28 / 0.3); stroke-width: 2; }
.bb-lijnen line.is-pad { stroke: #d62828; stroke-width: 4; }
.bb-knoop { position: absolute; width: 30%; min-width: 108px; transform: translateX(-50%); box-sizing: border-box; padding: 6px 8px; border-radius: 10px; background: var(--c-forest, #1e3a2b); color: var(--c-cream, #f5efe0); text-align: center; font-size: 14px; line-height: 1.2; transition: box-shadow 0.3s ease; }
.bb-knoop b { display: block; font-size: 15px; }
.bb-knoop span { display: block; font-size: 12px; opacity: 0.85; margin-top: 2px; }
.bb-knoop.is-blad { background: var(--c-sage, #b8cfb0); color: var(--c-ink, #1b1f1c); }
.bb-knoop.is-blad.is-strand { background: var(--c-sunflower, #f2b705); }
.bb-knoop.is-pad { box-shadow: 0 0 0 3px #fffdf6, 0 0 0 5px #d62828; }
.bb-tak { position: absolute; transform: translate(-50%, 0); font-size: 13px; font-weight: 800; background: var(--c-cream, #f5efe0); padding: 0 4px; border-radius: 4px; }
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
