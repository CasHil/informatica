<script setup lang="ts">
/**
 * Waarom breedte-eerst zoeken een bezocht-lijst bijhoudt. Dezelfde graaf met een kring (Sam, Noor
 * en Daan zijn onderling bevriend) wordt twee keer doorlopen vanaf Sam: links zonder lijst, rechts
 * met. Zonder lijst zet het algoritme elke buur opnieuw in de wachtrij en stopt het nooit; met de
 * lijst slaat het al bezochte knopen over en is de wachtrij na vier stappen leeg. Eén klik is één
 * knoop uit de wachtrij halen. Het beeld hangt alleen af van het kliknummer.
 *
 *   <BezochtLijst />        zet `clicks: 8` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const STAPPEN = 8
const stap = computed(() => Math.min(STAPPEN, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const knopen: { naam: string; x: number; y: number }[] = [
  { naam: 'Sam', x: 40, y: 50 },
  { naam: 'Noor', x: 130, y: 20 },
  { naam: 'Daan', x: 130, y: 90 },
  { naam: 'Yara', x: 215, y: 90 },
]
const kanten: [string, string][] = [['Sam', 'Noor'], ['Sam', 'Daan'], ['Noor', 'Daan'], ['Daan', 'Yara']]
const buren = (n: string) => kanten.flatMap(([a, b]) => (a === n ? [b] : b === n ? [a] : []))
const pos = (n: string) => knopen.find(k => k.naam === n)!

interface Toestand { rij: string[]; nu: string | null; gedaan: string[]; bekeken: number; tekst: string }

/** Doorloop de graaf; `met` bepaalt of een bezocht-lijst dubbele knopen tegenhoudt. */
function loop(met: boolean): Toestand[] {
  const uit: Toestand[] = []
  const rij = ['Sam']
  const bezocht = new Set(['Sam'])
  const gedaan: string[] = []
  uit.push({ rij: [...rij], nu: null, gedaan: [], bekeken: 0, tekst: met ? 'Sam staat in de wachtrij en op de bezocht-lijst.' : 'Alleen Sam staat in de wachtrij.' })
  for (let i = 1; i <= STAPPEN; i++) {
    const k = rij.shift()
    if (k === undefined) {
      uit.push({ ...uit[uit.length - 1], nu: null, tekst: 'De wachtrij is leeg: klaar. Iedereen is precies één keer bekeken.' })
      continue
    }
    gedaan.push(k)
    const nieuw: string[] = []
    const overslaan: string[] = []
    for (const b of buren(k)) {
      if (met && bezocht.has(b)) overslaan.push(b)
      else { nieuw.push(b); bezocht.add(b) }
    }
    rij.push(...nieuw)
    let tekst = `${k} is aan de beurt. De buren zijn ${buren(k).join(', ')}.`
    if (met) {
      tekst += nieuw.length ? ` Nieuw in de rij: ${nieuw.join(', ')}.` : ' Niemand is nieuw.'
      if (overslaan.length) tekst += ` ${overslaan.join(' en ')} ${overslaan.length > 1 ? 'staan' : 'staat'} al op de bezocht-lijst en worden overgeslagen.`
      if (rij.length === 0) tekst += ' De wachtrij is leeg: klaar!'
    } else {
      tekst += ` Allemaal erbij in de rij, ook als ze al geweest zijn. De rij is nu ${rij.length} lang.`
    }
    uit.push({ rij: [...rij], nu: k, gedaan: [...gedaan], bekeken: gedaan.length, tekst })
  }
  return uit
}
const zonder = computed(() => loop(false)[stap.value])
const met = computed(() => loop(true)[stap.value])
const MAXROW = 9
const kort = (r: string[]) => (r.length > MAXROW ? [...r.slice(0, MAXROW), `… (+${r.length - MAXROW})`] : r)
const kleur = (t: Toestand, n: string) => (t.nu === n ? 'is-nu' : t.gedaan.includes(n) ? 'is-klaar' : t.rij.includes(n) ? 'is-wacht' : '')

const opening = computed(() =>
  stap.value === 0
    ? 'Sam, Noor en Daan zijn alle drie met elkaar bevriend: een kring. Elke vriendschap werkt bovendien twee kanten op. We gaan de graaf doorlopen vanaf Sam, met een wachtrij. Links houdt het algoritme niet bij wie er al is geweest, rechts wel (de bezocht-lijst).'
    : stap.value < STAPPEN
      ? 'Let op de wachtrij: links groeit hij, rechts raakt hij leeg.'
      : `Links is de wachtrij nu ${zonder.value.rij.length} lang en het zou eeuwig doorgaan. Rechts was het na 4 stappen klaar. Zonder bezocht-lijst komt het algoritme steeds terug bij knopen waar het al was en komt het nooit klaar.`)
</script>

<template>
  <div class="bz">
    <div class="bz-twee">
      <section v-for="(p, i) in [{ t: zonder, titel: 'Zonder bezocht-lijst' }, { t: met, titel: 'Met bezocht-lijst' }]" :key="i" class="bz-kol">
        <h4>{{ p.titel }}</h4>
        <svg viewBox="0 0 255 115" class="bz-svg" aria-hidden="true">
          <line v-for="(e, j) in kanten" :key="j" :x1="pos(e[0]).x" :y1="pos(e[0]).y" :x2="pos(e[1]).x" :y2="pos(e[1]).y" class="bz-kant" />
          <g v-for="k in knopen" :key="k.naam" :class="['bz-knoop', kleur(p.t, k.naam)]">
            <circle :cx="k.x" :cy="k.y" r="19" />
            <text :x="k.x" :y="k.y + 4" text-anchor="middle">{{ k.naam }}</text>
          </g>
        </svg>
        <div class="bz-rij"><span class="bz-label">Wachtrij</span>
          <span v-for="(n, j) in kort(p.t.rij)" :key="j" class="bz-vak">{{ n }}</span>
          <span v-if="p.t.rij.length === 0" class="bz-leeg">leeg</span>
        </div>
        <p class="bz-teller">Knopen uit de rij gehaald: <b>{{ p.t.bekeken }}</b></p>
        <p class="bz-uitleg">{{ p.t.tekst }}</p>
      </section>
    </div>
    <p class="bz-tekst">{{ opening }}</p>
  </div>
</template>

<style scoped>
.bz { width: 100%; max-width: 880px; }
.bz-twee { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.bz-kol { background: rgb(27 31 28 / 0.05); border-radius: 12px; padding: 10px 14px; min-width: 0; }
.bz-kol h4 { margin: 0 0 2px; font-size: 18px; font-weight: 800; }
.bz-svg { width: 100%; height: auto; max-height: 120px; display: block; }
.bz-kant { stroke: rgb(27 31 28 / 0.4); stroke-width: 2.5; }
.bz-knoop circle { fill: #f5efe0; stroke: #1e3a2b; stroke-width: 2; transition: fill 300ms ease; }
.bz-knoop text { font-size: 11px; font-weight: 800; fill: #1b1f1c; }
.bz-knoop.is-wacht circle { fill: #b8cfb0; stroke-dasharray: 4 3; }
.bz-knoop.is-klaar circle { fill: #3f6a4b; }
.bz-knoop.is-klaar text { fill: #f5efe0; }
.bz-knoop.is-nu circle { fill: #f2b705; stroke: #d62828; stroke-width: 3; }
.bz-rij { display: flex; flex-wrap: wrap; gap: 4px; align-items: center; min-height: 34px; }
.bz-label { font-weight: 800; font-size: 15px; margin-right: 4px; }
.bz-vak { padding: 2px 7px; border-radius: 6px; background: #1e3a2b; color: #f5efe0; font-size: 14px; font-weight: 700; }
.bz-leeg { opacity: 0.6; font-size: 15px; }
.bz-teller { margin: 4px 0; font-size: 15px; }
.bz-uitleg { margin: 0; font-size: 15.5px; line-height: 1.35; min-height: 5.6em; }
.bz-tekst { margin: 8px 0 0; font-size: 19px; line-height: 1.4; min-height: 3em; font-weight: 700; }
@media (prefers-reduced-motion: reduce) { .bz-knoop circle { transition: none; } }
@media (max-width: 640px) { .bz-twee { grid-template-columns: 1fr; } .bz-tekst { font-size: 17px; } }
</style>
