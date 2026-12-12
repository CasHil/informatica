<script setup lang="ts">
/**
 * De functie `accepteert` stap voor stap uitvoeren, naast de automaat zelf.
 * Links de code met de regel die nu draait, eronder de invoerband; rechts de
 * tekening (huidige toestand en gebruikte pijl) en de vakjes `toestand` en `symbool`.
 * Eén klik per stap. Het beeld hangt alleen af van het kliknummer.
 *
 * De code is vast (zeven regels, met regelnummers). De automaat komt uit de props:
 *
 *   <ProgrammaSpoor :automaat="eindigtOpAbKlein" :tabel="tabelEindigtOpAb" :eind="['q2']" woord="aab" />
 *
 * Aantal klikken: 2 + 3 per symbool dat de functie leest + 1. Vast zitten (geen pijl)
 * is korter: 2 + 3 per gelezen symbool + 2 voor het symbool waarbij het misgaat.
 * Zie `stappen.length - 1`; de tekst bij de slide zegt hoeveel dat is.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import AutomaatTekening from './AutomaatTekening.vue'

interface Toestand { naam: string; x: number; y: number; eind?: boolean }
interface Overgang { van: string; naar: string; symbolen: string; buig?: number; lus?: 'boven' | 'onder' }
interface Automaat { begin: string; toestanden: Toestand[]; overgangen: Overgang[]; breed?: number; hoog?: number }
interface Stap {
  regel: number
  toestand: string | null
  symbool: string | null
  pos: number
  pijl: number | null
  uit: string | null
  oordeel: '' | 'goed' | 'af'
  tekst: string
}

const props = withDefaults(defineProps<{
  automaat: Automaat
  tabel: Record<string, Record<string, string>>
  eind: string[]
  woord: string
  at?: number
}>(), { at: 1 })

const code = [
  'def accepteert(woord):',
  '    toestand = begin',
  '    for symbool in woord:',
  '        if symbool not in tabel[toestand]:',
  '            return False',
  '        toestand = tabel[toestand][symbool]',
  '    return toestand in eind',
]

const stappen = computed<Stap[]>(() => {
  const a = props.automaat
  const uit: Stap[] = []
  uit.push({ regel: 0, toestand: null, symbool: null, pos: -1, pijl: null, uit: null, oordeel: '', tekst: `Aanroep: accepteert("${props.woord}").` })
  let t = a.begin
  uit.push({ regel: 2, toestand: t, symbool: null, pos: -1, pijl: null, uit: null, oordeel: '', tekst: `Begin in ${t}.` })
  for (let i = 0; i < props.woord.length; i++) {
    const x = props.woord[i]
    uit.push({ regel: 3, toestand: t, symbool: x, pos: i, pijl: null, uit: null, oordeel: '', tekst: `De lus pakt het volgende symbool: ${x}.` })
    const heeft = x in (props.tabel[t] ?? {})
    if (!heeft) {
      uit.push({ regel: 4, toestand: t, symbool: x, pos: i, pijl: null, uit: null, oordeel: '', tekst: `Staat ${x} in tabel["${t}"]? Nee: geen pijl.` })
      uit.push({ regel: 5, toestand: t, symbool: x, pos: i, pijl: null, uit: 'False', oordeel: 'af', tekst: 'return False: de functie stopt meteen. Afgewezen.' })
      return uit
    }
    uit.push({ regel: 4, toestand: t, symbool: x, pos: i, pijl: null, uit: null, oordeel: '', tekst: `Staat ${x} in tabel["${t}"]? Ja, dus ga door.` })
    const nieuw = props.tabel[t][x]
    const idx = a.overgangen.findIndex(o => o.van === t && o.symbolen.split(',').map(s => s.trim()).includes(x))
    uit.push({ regel: 6, toestand: nieuw, symbool: x, pos: i, pijl: idx, uit: null, oordeel: '', tekst: `tabel["${t}"]["${x}"] is "${nieuw}". Dat wordt de nieuwe toestand.` })
    t = nieuw
  }
  const ja = props.eind.includes(t)
  uit.push({
    regel: 7, toestand: t, symbool: null, pos: props.woord.length, pijl: null,
    uit: ja ? 'True' : 'False', oordeel: ja ? 'goed' : 'af',
    tekst: ja ? `${t} staat in eind: True. Geaccepteerd.` : `${t} staat niet in eind: False. Afgewezen.`,
  })
  return uit
})

const { $clicks } = useSlideContext()
const nu = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), stappen.value.length - 1))
const s = computed(() => stappen.value[nu.value])
const toon = (v: string | null) => (v === null ? '' : `"${v}"`)
</script>

<template>
  <div class="ps">
    <div class="ps-links">
      <div class="ps-code" tabindex="0">
        <div v-for="(r, i) in code" :key="i" class="ps-regel" :class="{ 'is-nu': s.regel === i + 1 }">
          <span class="ps-nr">{{ i + 1 }}</span><span class="ps-tekst">{{ r }}</span>
        </div>
      </div>
      <div class="ps-band">
        <span
          v-for="(x, i) in woord.split('')"
          :key="i"
          class="ps-vak"
          :class="{ 'is-gelezen': i < s.pos || (s.regel === 7), 'is-nu': i === s.pos && s.regel !== 7 }"
        >{{ x }}</span>
      </div>
    </div>
    <div class="ps-rechts">
      <AutomaatTekening
        :toestanden="automaat.toestanden"
        :overgangen="automaat.overgangen"
        :begin="automaat.begin"
        :huidig="s.regel >= 2 ? s.toestand : null"
        :stijl="s.oordeel"
        :actief="s.pijl !== null ? [s.pijl] : []"
        :breed="automaat.breed ?? 430"
        :hoog="automaat.hoog ?? 235"
      />
      <div class="ps-vakjes">
        <div class="ps-vakje"><span>toestand</span><b>{{ toon(s.toestand) }}</b></div>
        <div class="ps-vakje"><span>symbool</span><b>{{ toon(s.symbool) }}</b></div>
        <div class="ps-vakje" :class="{ 'is-uit': s.uit }"><span>terug</span><b>{{ s.uit ?? '' }}</b></div>
      </div>
    </div>
    <p class="ps-zeg">{{ s.tekst }}</p>
  </div>
</template>

<style>
.ps { display: grid; grid-template-columns: 492px 1fr; column-gap: 20px; row-gap: 4px; margin-top: -6px; }
.ps-links { display: flex; flex-direction: column; gap: 14px; }
.ps-code { background: #EDE5D0; border-radius: var(--r-sm); padding: 8px 6px; }
.ps-regel {
  display: flex;
  font-family: var(--f-mono);
  font-size: 17px;
  line-height: 26px;
  white-space: pre;
  border-radius: 4px;
  transition: background-color 0.25s ease;
}
.ps-regel.is-nu { background: var(--c-sunflower); }
.ps-regel.is-nu .ps-nr { color: var(--c-forest); }
.ps-nr { width: 26px; text-align: right; padding-right: 10px; color: var(--c-moss); flex: none; }
.ps-band { display: flex; gap: 5px; padding-top: 14px; }
.ps-vak {
  position: relative;
  width: 42px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--f-mono);
  font-size: 26px;
  font-weight: 700;
  color: var(--c-ink);
  box-shadow: inset 0 0 0 2px var(--c-moss);
  border-radius: var(--r-sm);
  transition: background-color 0.3s ease, opacity 0.3s ease;
}
.ps-vak.is-gelezen { background: transparent; color: #625F55; text-decoration: line-through; box-shadow: inset 0 0 0 2px #625F55; }
.ps-vak.is-nu { background: var(--c-sunflower); box-shadow: inset 0 0 0 2px var(--c-forest); }
.ps-vak.is-nu::before {
  content: '';
  position: absolute;
  top: -14px;
  left: 50%;
  transform: translateX(-50%);
  border-left: 7px solid transparent;
  border-right: 7px solid transparent;
  border-top: 10px solid var(--c-forest);
}
.ps-rechts { display: flex; flex-direction: column; gap: 6px; }
.ps-vakjes { display: flex; gap: 10px; margin-top: 4px; }
.ps-vakje {
  flex: 1;
  background: var(--c-cream);
  box-shadow: inset 0 0 0 2px var(--c-moss);
  border-radius: var(--r-sm);
  padding: 4px 10px 6px;
  min-height: 62px;
}
.ps-vakje span { display: block; font-size: 15px; color: var(--c-moss); }
.ps-vakje b { font-family: var(--f-mono); font-size: 24px; color: var(--c-ink); }
.ps-vakje.is-uit { background: var(--c-sunflower); }
.ps-vakje.is-uit span { color: var(--c-forest); }
.slidev-layout p.ps-zeg {
  grid-column: 1 / 3;
  font-size: 22px;
  margin: 4px 0 0;
  color: var(--c-forest);
  font-weight: 700;
  min-height: 1.4em;
}
@container dia (max-width: 700px) {
  .ps { grid-template-columns: minmax(0, 1fr); row-gap: 12px; }
  .slidev-layout p.ps-zeg { grid-column: auto; }
  .ps-code { overflow-x: auto; }
  .ps-regel { font-size: 16px; }
  .ps-vakje span { font-size: 16px; }
}
</style>
