<script setup lang="ts">
/**
 * Dezelfde Turingmachine op twee invoeren. Een Turingmachine leest een lint met symbolen, heeft een
 * toestand en een tabel met regels: lees je dit symbool in deze toestand, schrijf dan dat, ga een
 * vakje naar links of rechts en neem die toestand. Links krijgt de machine een invoer waarbij hij
 * na 4 stappen stopt; rechts een invoer waarbij hij eeuwig heen en weer blijft gaan. De stappen
 * worden vooraf uitgerekend uit de regeltabel. Het beeld hangt alleen af van het kliknummer.
 *
 *   <TuringLus />       zet `clicks: 12` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const STAPPEN = 12
const stap = computed(() => Math.min(STAPPEN, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

type Sym = '1' | '0' | '_'
type Toestand = 'zoek' | 'terug' | 'stop'
interface Regel { toestand: Toestand; leest: Sym; schrijft: Sym; beweeg: -1 | 0 | 1; naar: Toestand; zin: string }
const REGELS: Regel[] = [
  { toestand: 'zoek', leest: '1', schrijft: '1', beweeg: 1, naar: 'zoek', zin: 'Een 1: laat staan en ga naar rechts.' },
  { toestand: 'zoek', leest: '_', schrijft: '_', beweeg: 0, naar: 'stop', zin: 'Een leeg vakje: klaar, stop.' },
  { toestand: 'zoek', leest: '0', schrijft: '0', beweeg: -1, naar: 'terug', zin: 'Een 0: een vakje terug naar links.' },
  { toestand: 'terug', leest: '1', schrijft: '1', beweeg: 1, naar: 'zoek', zin: 'Een 1: weer naar rechts.' },
]
const INVOEREN: { naam: string; lint: Sym[] }[] = [
  { naam: 'Invoer A', lint: ['1', '1', '1', '_', '_', '_'] },
  { naam: 'Invoer B', lint: ['1', '1', '0', '1', '_', '_'] },
]

interface Beeld { lint: Sym[]; pos: number; toestand: Toestand; regel: number | null }
function loop(lint0: Sym[]): Beeld[] {
  const uit: Beeld[] = []
  let lint = [...lint0], pos = 0, toestand: Toestand = 'zoek'
  uit.push({ lint: [...lint], pos, toestand, regel: null })
  for (let i = 0; i < STAPPEN; i++) {
    const idx = toestand === 'stop' ? -1 : REGELS.findIndex((r) => r.toestand === toestand && r.leest === lint[pos])
    if (idx < 0) { uit.push({ lint: [...lint], pos, toestand, regel: null }); continue }
    const r = REGELS[idx]
    lint[pos] = r.schrijft
    pos += r.beweeg
    toestand = r.naar
    uit.push({ lint: [...lint], pos, toestand, regel: idx })
  }
  return uit
}
const lopen = computed(() => INVOEREN.map((x) => loop(x.lint)))
const nu = computed(() => lopen.value.map((l) => l[stap.value]))
/** Na hoeveel stappen de machine stopt (of null). */
const stopt = computed(() => lopen.value.map((l) => { const i = l.findIndex((b) => b.toestand === 'stop'); return i < 0 ? null : i }))
const TOESTAND: Record<Toestand, string> = { zoek: 'zoek', terug: 'terug', stop: 'stop' }
const symTekst = (s: Sym) => (s === '_' ? '' : s)

const tekst = computed(() => {
  const s = stap.value
  const [a, b] = nu.value
  const sa = stopt.value[0]
  if (s === 0) return 'Eén machine met vier regels, twee verschillende invoeren. De pijl wijst de plek aan die de machine nu leest, en de machine begint in de toestand zoek. Klik om beide een stap te laten zetten.'
  if (sa !== null && s < sa) return s < sa - 1 ? `Stap ${s}: beide machines lezen een 1 en gaan een vakje naar rechts. Tot nu toe verschilt er niets.` : `Stap ${s}: machine A leest een 1 en gaat naar rechts. Machine B leest een 0 en gaat een vakje terug naar links, in de toestand terug.`
  if (sa !== null && s === sa) return `Stap ${s}: machine A leest een leeg vakje en stopt in de toestand stop. Machine B leest een 1 en gaat weer naar rechts, naar de 0: die is nog bezig.`
  if (s <= 8) return `Stap ${s}: machine A staat stil, klaar. Machine B is nog bezig: hij loopt heen en weer tussen de 0 en de 1 ervoor, en komt telkens in dezelfde situatie terug.`
  if (s < STAPPEN) return `Stap ${s}: machine B is nog altijd bezig. Hij doet steeds hetzelfde en blijft dat doen. Zonder naar de regels te kijken, weet je niet of hij straks stopt.`
  return `Na ${s} stappen: A stopte na ${sa}, B niet. Hier zie je het aan de regels, maar dat lukt niet bij elk programma. Er bestaat geen programma dat voor elke machine en invoer van tevoren zegt: stopt hij of niet?`
})
</script>

<template>
  <div class="tl">
    <div class="tl-regels">
      <b>Regels</b>
      <div v-for="(r, i) in REGELS" :key="i" class="tl-regel" :class="{ 'is-nu': nu.some((n) => n.regel === i) }">
        <code>{{ r.toestand }}, {{ r.leest === '_' ? 'leeg' : r.leest }}</code>
        <span>{{ r.zin }}</span>
      </div>
    </div>
    <div v-for="(inv, k) in INVOEREN" :key="inv.naam" class="tl-machine" :class="{ 'is-klaar': nu[k].toestand === 'stop' }">
      <div class="tl-kop">
        <b>{{ inv.naam }}</b>
        <span class="tl-toestand">toestand: {{ TOESTAND[nu[k].toestand] }}</span>
        <span class="tl-status">{{ nu[k].toestand === 'stop' ? `gestopt na ${stopt[k]} stappen` : `bezig (stap ${stap})` }}</span>
      </div>
      <div class="tl-lint">
        <div v-for="(sym, p) in nu[k].lint" :key="p" class="tl-vak" :class="{ 'is-hier': p === nu[k].pos }">
          <span class="tl-sym">{{ symTekst(sym) }}</span>
          <span class="tl-pijl">{{ p === nu[k].pos ? '▲' : '' }}</span>
        </div>
      </div>
    </div>
    <p class="tl-tekst">{{ tekst }}</p>
  </div>
</template>

<style scoped>
.tl { width: 848px; max-width: 100%; margin-top: 4px; }
.tl-regels { display: grid; grid-template-columns: auto 1fr 1fr; gap: 6px 14px; align-items: center; margin-bottom: 10px; font-size: 16px; }
.tl-regels b { grid-column: 1 / 4; font-size: 17px; color: var(--c-moss); }
.tl-regel { display: contents; }
.tl-regel code { font-family: var(--f-mono); font-size: 16px; background: var(--c-forest); color: var(--c-cream); border-radius: 6px; padding: 2px 8px; justify-self: start; }
.tl-regel span { grid-column: 2 / 4; }
.tl-regel.is-nu code { background: var(--c-sunflower); color: var(--c-ink); }
.tl-machine { background: var(--c-sage); color: var(--c-ink); border-radius: var(--r-sm); padding: 8px 12px; margin-bottom: 8px; }
.tl-machine.is-klaar { box-shadow: inset 0 0 0 3px var(--c-moss); }
.tl-kop { display: flex; gap: 14px; align-items: baseline; font-size: 18px; }
.tl-status { margin-left: auto; font-weight: 700; }
.tl-lint { display: flex; gap: 6px; margin-top: 6px; }
.tl-vak { width: 60px; display: flex; flex-direction: column; align-items: center; }
.tl-sym { width: 100%; height: 44px; display: flex; align-items: center; justify-content: center; background: var(--c-cream); border: 2px solid var(--c-forest); border-radius: 6px; font-family: var(--f-mono); font-size: 26px; font-weight: 700; box-sizing: border-box; }
.tl-vak.is-hier .tl-sym { background: var(--c-sunflower); }
.tl-pijl { height: 18px; font-size: 15px; color: #8c1c22; }
.tl-tekst { margin: 8px 0 0; font-size: 19px; line-height: 1.4; min-height: 4.3em; }
@container dia (max-width: 700px) {
  .tl-pijl { font-size: 16px; }
}
</style>
