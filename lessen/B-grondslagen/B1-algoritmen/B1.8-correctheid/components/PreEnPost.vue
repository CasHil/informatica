<script setup lang="ts">
/**
 * Binair zoeken met een voorwaarde vooraf (preconditie) en een garantie achteraf (postconditie).
 * Twee keer hetzelfde programma naast elkaar, op dezelfde getallen en met hetzelfde doel: links
 * is de lijst gesorteerd (de voorwaarde klopt), rechts staat dezelfde lijst door elkaar (de
 * voorwaarde is geschonden). Eerst wordt de voorwaarde gecontroleerd, dan loopt het zoeken
 * ronde voor ronde, en aan het eind wordt de garantie gecontroleerd met een test.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <PreEnPost :lijst="[35, 9, 21, 42, 4, 27, 13]" :doel="27" />
 *
 * Het aantal stappen is 2 + het grootste aantal rondes van de twee kanten (zet `clicks:` daarop).
 * Links staat `lijst` op volgorde; rechts staat `lijst` zoals hij is gegeven.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  lijst?: number[]
  doel?: number
  at?: number
}>(), {
  lijst: () => [35, 9, 21, 42, 4, 27, 13],
  doel: 27,
  at: 1,
})

interface Ronde { laag: number; hoog: number; midden: number | null; zeg: string }
interface Kant {
  titel: string
  lijst: number[]
  voorwaarde: Oordeel
  rondes: Ronde[]
  uitkomst: number
  garantie: Oordeel
}

interface Oordeel { goed: boolean; tekst: string }

function controleerVoorwaarde(lijst: number[]): Oordeel {
  const fout = lijst.findIndex((w, i) => i > 0 && w < lijst[i - 1])
  return fout < 0
    ? { goed: true, tekst: 'De lijst is gesorteerd: elk getal is minstens zo groot als het getal ervoor.' }
    : { goed: false, tekst: `De lijst is niet gesorteerd: ${lijst[fout]} staat achter ${lijst[fout - 1]}.` }
}

function zoekBinair(lijst: number[], doel: number): { rondes: Ronde[]; uitkomst: number } {
  const rondes: Ronde[] = []
  let laag = 0
  let hoog = lijst.length - 1
  while (laag <= hoog) {
    const midden = Math.floor((laag + hoog) / 2)
    const w = lijst[midden]
    const kop = `Ronde ${rondes.length + 1}: laag ${laag}, hoog ${hoog}, midden ${midden}. Op plek ${midden} staat ${w}`
    if (w === doel) {
      rondes.push({ laag, hoog, midden, zeg: `${kop}. Dat is ${doel}: gevonden.` })
      return { rondes, uitkomst: midden }
    }
    if (w < doel) {
      rondes.push({ laag, hoog, midden, zeg: `${kop}. ${w} is kleiner dan ${doel}, dus zoek rechts: laag wordt ${midden + 1}.` })
      laag = midden + 1
    }
    else {
      rondes.push({ laag, hoog, midden, zeg: `${kop}. ${w} is groter dan ${doel}, dus zoek links: hoog wordt ${midden - 1}.` })
      hoog = midden - 1
    }
  }
  rondes.push({ laag, hoog, midden: null, zeg: `Laag (${laag}) is groter dan hoog (${hoog}): er is niets meer over. Het programma geeft −1 terug.` })
  return { rondes, uitkomst: -1 }
}

function controleerGarantie(lijst: number[], doel: number, uitkomst: number): Oordeel {
  if (uitkomst >= 0) {
    return lijst[uitkomst] === doel
      ? { goed: true, tekst: `Klopt: op plek ${uitkomst} staat ${doel}.` }
      : { goed: false, tekst: `Klopt niet: op plek ${uitkomst} staat ${lijst[uitkomst]}.` }
  }
  const plek = lijst.indexOf(doel)
  return plek < 0
    ? { goed: true, tekst: `Klopt: ${doel} staat niet in de lijst, dus −1 is het goede antwoord.` }
    : { goed: false, tekst: `Klopt niet: ${doel} staat wel in de lijst, op plek ${plek}. Het antwoord had ${plek} moeten zijn.` }
}

function bouw(titel: string, lijst: number[], doel: number): Kant {
  const { rondes, uitkomst } = zoekBinair(lijst, doel)
  return { titel, lijst, voorwaarde: controleerVoorwaarde(lijst), rondes, uitkomst, garantie: controleerGarantie(lijst, doel, uitkomst) }
}

const kanten = computed<Kant[]>(() => [
  bouw('De voorwaarde klopt', props.lijst.toSorted((a, b) => a - b), props.doel),
  bouw('De voorwaarde klopt niet', [...props.lijst], props.doel),
])

const aantalRondes = computed(() => Math.max(...kanten.value.map((k) => k.rondes.length)))
const { $clicks } = useSlideContext()
const nr = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), aantalRondes.value + 2))

const toon = computed(() => kanten.value.map((k) => {
  const s = nr.value
  const ronde = s >= 2 ? Math.min(s - 1, k.rondes.length) : 0 // 0: nog geen ronde
  const r = ronde > 0 ? k.rondes[ronde - 1] : null
  const klaar = ronde === k.rondes.length && ronde > 0
  let zeg = ''
  if (s === 0) zeg = `Zoek ${props.doel} met binair zoeken. Dat werkt alleen als de lijst gesorteerd is.`
  else if (s === 1) zeg = k.voorwaarde.tekst
  else if (s === aantalRondes.value + 2) zeg = k.garantie.tekst
  else if (r) zeg = r.zeg
  return {
    k, r, klaar, zeg,
    pre: s >= 1,
    post: s === aantalRondes.value + 2,
    cellen: k.lijst.map((w, i) => ({
      w, i,
      weg: r ? i < r.laag || i > r.hoog : false,
      mid: r ? r.midden === i : false,
      laag: r ? r.laag === i && r.laag <= r.hoog : false,
      hoog: r ? r.hoog === i && r.laag <= r.hoog : false,
      gevonden: klaar && k.uitkomst === i,
    })),
    uitkomst: klaar ? k.uitkomst : null,
  }
}))
</script>

<template>
  <div class="pp">
    <section v-for="(t, n) in toon" :key="n" class="pp-kant">
      <h4 class="pp-titel" :class="{ 'is-fout': n === 1 }">{{ t.k.titel }}</h4>
      <div class="pp-cellen">
        <div v-for="c in t.cellen" :key="c.i" class="pp-cel" :class="{ 'is-weg': c.weg, 'is-mid': c.mid, 'is-gevonden': c.gevonden }">
          <div class="pp-getal">{{ c.w }}</div>
          <div class="pp-index">{{ c.i }}</div>
          <div class="pp-merk">{{ [c.laag ? 'laag' : '', c.mid ? 'midden' : '', c.hoog ? 'hoog' : ''].filter(Boolean).join(' ') || '&nbsp;' }}</div>
        </div>
      </div>
      <div class="pp-rij">
        <span class="pp-label">Voorwaarde vooraf <small>(preconditie)</small></span>
        <span v-if="t.pre" class="pp-teken" :class="t.k.voorwaarde.goed ? 'is-goed' : 'is-fout'">{{ t.k.voorwaarde.goed ? '✓' : '✗' }}</span>
        <span v-else class="pp-teken is-open" />
      </div>
      <div class="pp-rij">
        <span class="pp-label">Uitkomst</span>
        <span class="pp-uitkomst">{{ t.uitkomst === null ? '…' : t.uitkomst }}</span>
      </div>
      <div class="pp-rij">
        <span class="pp-label">Garantie achteraf <small>(postconditie)</small></span>
        <span v-if="t.post" class="pp-teken" :class="t.k.garantie.goed ? 'is-goed' : 'is-fout'">{{ t.k.garantie.goed ? '✓' : '✗' }}</span>
        <span v-else class="pp-teken is-open" />
      </div>
      <p class="pp-zeg">{{ t.zeg || ' ' }}</p>
    </section>
  </div>
</template>

<style>
.pp {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 8px 28px;
  margin-top: 4px;
}
.pp-titel { margin: 0 0 8px; font-size: 20px; font-weight: 800; color: var(--c-forest); }
.pp-titel.is-fout { color: var(--c-ink); }
.pp-cellen { display: flex; gap: 4px; margin-bottom: 10px; }
.pp-cel { flex: 1 1 0; min-width: 0; text-align: center; transition: opacity 0.25s ease; }
.pp-getal {
  font-family: var(--f-mono);
  font-size: 20px;
  font-weight: 700;
  padding: 8px 0;
  background: var(--c-sage);
  border-radius: var(--r-sm);
  border: 3px solid transparent;
  transition: background-color 0.25s ease, border-color 0.25s ease;
}
.pp-index { font-size: 13px; color: var(--c-moss); margin-top: 2px; }
.pp-merk { font-size: 12px; font-weight: 700; color: var(--c-forest); min-height: 1.2em; white-space: nowrap; }
.pp-cel.is-weg .pp-getal { background: transparent; color: var(--c-muted); text-decoration: line-through; border: 3px dashed var(--c-muted); }
.pp-cel.is-mid .pp-getal { background: var(--c-sunflower); border-color: var(--c-ink); }
.pp-cel.is-gevonden .pp-getal { background: var(--c-forest); color: var(--c-cream); border-color: var(--c-forest); }
.pp-rij { display: flex; align-items: center; gap: 10px; margin: 4px 0; font-size: 18px; }
.pp-label { font-weight: 700; color: var(--c-moss); min-width: 15.5em; }
.pp-label small { font-weight: 400; font-size: 0.85em; }
.pp-teken {
  width: 1.6em;
  height: 1.6em;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
  box-shadow: inset 0 0 0 2px var(--c-sage);
}
.pp-teken.is-goed { background: var(--c-moss); color: var(--c-cream); box-shadow: none; }
.pp-teken.is-fout { background: var(--c-sunflower); color: var(--c-ink); box-shadow: inset 0 0 0 3px var(--c-ink); }
.pp-uitkomst { font-family: var(--f-mono); font-size: 20px; font-weight: 700; }
.slidev-layout p.pp-zeg { font-size: 18px; line-height: 1.3; min-height: 3.9em; margin: 6px 0 0; max-width: none; }
@container dia (max-width: 700px) {
  .pp { grid-template-columns: minmax(0, 1fr); gap: 4px; }
  .pp-kant { margin-bottom: 10px; }
  .pp-index { font-size: 16px; }
  .pp-merk { font-size: 16px; white-space: normal; line-height: 1.1; }
  .pp-label { min-width: 0; flex: 1; }
  .slidev-layout p.pp-zeg { min-height: 2.6em; }
}
</style>
