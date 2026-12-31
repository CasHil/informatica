<script setup lang="ts">
/**
 * De drie soorten fouten in een programma, en wanneer je ze merkt: een syntaxfout (Python wil het
 * programma niet eens starten), een uitvoeringsfout (het programma start, doet een stuk en stopt met
 * een foutmelding) en een denkfout (het programma loopt helemaal door, maar het antwoord
 * klopt niet en niemand meldt iets). Bovenaan een tijdlijn met de plek waar je de fout ziet.
 * Vier stappen: de tijdlijn, en dan elk soort fout. Het beeld hangt alleen af van het kliknummer.
 *
 *   <SoortenFouten />       clicks: 4
 */
import { computed } from 'vue'
import { useStap } from '../../../../../addon/gedeeld/stap'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const stap = useStap(props, 4)

// The logic-error program: the answer is computed here, not typed.
const c1 = 6
const c2 = 8
const pyFloat = (x: number) => (Number.isInteger(x) ? x.toFixed(1) : String(x))
const fout = c1 + c2 / 2
const goed = (c1 + c2) / 2

const FASEN = ['Je schrijft de code', 'Python leest de code', 'Python voert de code uit', 'Je bekijkt het resultaat']
const KAARTEN = [
  { naam: 'Syntaxfout', fase: 1, code: ['print("Hallo"'], uit: ["SyntaxError: '(' was never closed"], uitStijl: 'fout',
    wanneer: 'Voordat het programma start', wie: 'Python vindt hem, nog vóór de eerste regel draait.' },
  { naam: 'Uitvoeringsfout', fase: 2, code: ['print("Hallo")', 'leeftijd = int("vijftien")', 'print(leeftijd)'], uit: ['Hallo', "ValueError: invalid literal for int() with base 10: 'vijftien'"], uitStijl: 'fout',
    wanneer: 'Tijdens het uitvoeren', wie: 'Python meldt hem, midden in het programma.' },
  { naam: 'Denkfout', fase: 3, code: [`cijfer1 = ${c1}`, `cijfer2 = ${c2}`, 'gemiddelde = cijfer1 + cijfer2 / 2', 'print(gemiddelde)'], uit: [pyFloat(fout)], uitStijl: 'goed',
    wanneer: 'Pas bij het resultaat', wie: 'Python merkt niets. Jij moet zien dat het antwoord niet klopt.' },
]
const TEKST = computed(() => [
  'Een programma kan op drie momenten misgaan. Hieronder zie je de weg van code naar resultaat. Bij elke soort fout zie je waar het misgaat, en wie het merkt.',
  'Bij een **syntaxfout** klopt de schrijfwijze niet: hier ontbreekt het haakje sluiten. Python snapt de regel niet en weigert het hele programma te starten. Er verschijnt niets op het scherm behalve de melding.',
  'Een **uitvoeringsfout** merk je pas als de regel draait. "Hallo" verschijnt nog wel, maar `int("vijftien")` kan geen getal maken. Python stopt midden in het programma en zegt op welke regel en waarom.',
  `Een **denkfout** geeft geen melding. Het programma loopt netjes door en laat ${pyFloat(fout)} zien, maar het gemiddelde van ${c1} en ${c2} is ${pyFloat(goed)}. Door de ontbrekende haakjes deelt Python eerst ${c2} door 2 en telt dan ${c1} erbij op. Alleen jij kunt zien dat het antwoord niet klopt.`,
  'Samen: een syntaxfout merk je vóór de start, een uitvoeringsfout onderweg met een melding, en een denkfout pas als je het resultaat bekijkt, zonder melding. Hoe later je een fout merkt, hoe meer je zelf moet zoeken.',
][stap.value])
const delen = computed(() => TEKST.value.split(/(`[^`]+`|\*\*[^*]+\*\*)/).filter(Boolean).map((t) => (
  t.startsWith('`') ? { k: 'c', t: t.slice(1, -1) } : t.startsWith('**') ? { k: 'b', t: t.slice(2, -2) } : { k: 't', t })))
const zichtbaar = (i: number) => stap.value === 4 || stap.value === i + 1
const pin = (fase: number) => KAARTEN.filter((k, i) => k.fase === fase && (stap.value === 4 || stap.value >= i + 1))
</script>

<template>
  <div class="sf">
    <div class="sf-tijdlijn">
      <div v-for="(f, i) in FASEN" :key="f" class="sf-fase" :class="{ 'is-nu': pin(i).length > 0 }">
        <span class="sf-pin" :class="{ 'is-aan': pin(i).length > 0 }">{{ pin(i)[0]?.naam ?? '' }}</span>
        <span class="sf-naam">{{ f }}</span>
      </div>
    </div>
    <div class="sf-kaarten">
      <article v-for="(k, i) in KAARTEN" :key="k.naam" class="sf-kaart" :class="{ 'is-aan': zichtbaar(i), 'is-actief': stap === i + 1 }">
        <h4>{{ k.naam }}</h4>
        <div class="sf-code"><code v-for="(r, j) in k.code" :key="j">{{ r }}</code></div>
        <div class="sf-uit" :class="`is-${k.uitStijl}`"><span v-for="(u, j) in k.uit" :key="j" :class="{ 'is-melding': k.uitStijl === 'fout' && j === k.uit.length - 1 }">{{ u }}</span></div>
        <p class="sf-wanneer"><b>{{ k.wanneer }}</b></p>
        <p class="sf-wie">{{ k.wie }}</p>
      </article>
    </div>
    <p class="sf-tekst" aria-live="polite">
      <template v-for="(d, i) in delen" :key="i"><code v-if="d.k === 'c'">{{ d.t }}</code><b v-else-if="d.k === 'b'">{{ d.t }}</b><template v-else>{{ d.t }}</template></template>
    </p>
  </div>
</template>

<style scoped>
.sf { width: 100%; max-width: 880px; }
.sf-tijdlijn { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; margin-bottom: 14px; }
.sf-fase { position: relative; display: flex; flex-direction: column; align-items: center; gap: 4px; padding-top: 30px; text-align: center; }
.sf-fase::before { content: ''; position: absolute; top: 22px; left: 0; right: 0; height: 4px; background: var(--c-muted); }
.sf-fase.is-nu::before { background: var(--c-ink); }
.sf-pin { position: absolute; top: 0; font-size: 13px; font-weight: 800; border-radius: 999px; padding: 1px 10px; background: #d62828; color: #ffffff; opacity: 0; white-space: nowrap; transition: opacity 250ms ease; }
.sf-pin.is-aan { opacity: 1; }
.sf-naam { font-size: 14px; font-weight: 700; }
.sf-kaarten { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.sf-kaart { min-width: 0; border-radius: 14px; border: 2px solid color-mix(in srgb, var(--c-ink) 15%, transparent); padding: 10px 12px; background: transparent; border-style: dashed; border-color: var(--c-muted); color: var(--c-muted); transition: background-color 300ms ease; }
.sf-kaart:not(.is-aan) .sf-uit { background: var(--c-track); color: var(--c-muted); }
.sf-kaart:not(.is-aan) .sf-uit .is-melding { color: var(--c-muted); }
.sf-kaart.is-aan { background: #ffffff; border-style: solid; border-color: var(--c-ink); }
.sf-kaart.is-actief { box-shadow: 0 0 0 3px var(--c-sunflower); }
.sf-kaart h4 { margin: 0 0 6px; font-size: 18px; font-weight: 800; }
.sf-code { display: flex; flex-direction: column; background: color-mix(in srgb, var(--c-ink) 6%, transparent); border-radius: 8px; padding: 6px 8px; min-height: 88px; }
.sf-code code { font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 13px; background: none; padding: 0; white-space: pre-wrap; overflow-wrap: anywhere; }
.sf-uit { margin-top: 6px; background: var(--c-ink); color: var(--c-cream); border-radius: 8px; padding: 6px 8px; font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 13px; display: flex; flex-direction: column; min-height: 72px; overflow-wrap: anywhere; }
.sf-uit .is-melding { color: #ff9d94; }
.sf-wanneer { margin: 8px 0 2px; font-size: 15px; }
.sf-wie { margin: 0; font-size: 14px; line-height: 1.3; }
p.sf-tekst { margin: 12px 0 0; font-size: 20px; line-height: 1.4; min-height: 5.6em; }
p.sf-tekst code { font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace; font-size: 0.9em; background: color-mix(in srgb, var(--c-ink) 8%, transparent); border-radius: 5px; padding: 1px 5px; }
@media (prefers-reduced-motion: reduce) { .sf-kaart, .sf-pin { transition: none; } }
@media (max-width: 640px) { .sf-kaarten { grid-template-columns: 1fr; } .sf-fase { font-size: 12px; } p.sf-tekst { font-size: 17px; } }
</style>

<style>
@container dia (max-width: 700px) {
  .sf.sf .sf-kaarten { grid-template-columns: minmax(0, 1fr); }
  .sf.sf .sf-pin, .sf.sf .sf-naam, .sf.sf .sf-wie, .sf.sf .sf-wanneer { font-size: 16px; }
  .sf.sf .sf-fase { font-size: 16px; }
  .sf.sf .sf-code code, .sf.sf .sf-uit { font-size: 16px; }
  .sf.sf .sf-code, .sf.sf .sf-uit { min-height: 0; }
  .sf.sf p.sf-tekst { font-size: 18px; }
}
</style>
