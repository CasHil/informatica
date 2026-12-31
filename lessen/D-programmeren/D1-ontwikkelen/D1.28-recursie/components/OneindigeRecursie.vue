<script setup lang="ts">
/**
 * Een functie die zichzelf aanroept zonder basisgeval: elke aanroep legt een nieuw kader
 * op de stapel, er komt nooit een antwoord, en na ongeveer 1000 kaders stopt Python met een
 * RecursionError. Met `basisgeval="ja"` staat er een basisgeval in (`if n == 0: return`) en
 * loopt de stapel na vier aanroepen weer leeg. Acht stappen. Het beeld hangt alleen af van het
 * kliknummer.
 *
 *   <OneindigeRecursie />                       clicks: 8
 *   <OneindigeRecursie basisgeval="ja" />       clicks: 8
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ basisgeval?: string; at?: number }>(), { basisgeval: 'nee', at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(8, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const metBasis = computed(() => props.basisgeval === 'ja')
const LIMIET = 1000

const code = computed(() => metBasis.value
  ? ['def aftellen(n):', '    if n == 0:', '        return', '    print(n)', '    aftellen(n - 1)', '', 'aftellen(3)']
  : ['def aftellen(n):', '    print(n)', '    aftellen(n - 1)', '', 'aftellen(3)'])
// Which line is busy at this step (1-based).
const regelNu = computed(() => {
  if (metBasis.value) return [7, 5, 5, 5, 2, 3][stap.value] ?? 5
  return stap.value === 0 ? 5 : 3
})

// Frames on the stack (first call at the bottom) and the output so far.
const kaders = computed(() => {
  const s = stap.value
  if (metBasis.value) {
    const opgebouwd = Math.min(s, 4)
    const weg = Math.max(0, s - 4)
    return Array.from({ length: opgebouwd - weg }, (_, i) => 3 - i)
  }
  return Array.from({ length: Math.min(s, 6) }, (_, i) => 3 - i)
})
const uitvoer = computed(() => {
  const s = stap.value
  if (metBasis.value) return [3, 2, 1].filter((_, i) => i < Math.min(s, 3)).map(String)
  return Array.from({ length: Math.min(s, 6) }, (_, i) => String(3 - i))
})
const wacht = (n: number) => `wacht op aftellen(${n - 1})`
const gestopt = computed(() => !metBasis.value && stap.value >= 8)
const TEKST = computed(() => {
  const s = stap.value
  if (metBasis.value) {
    return [
      'Dit is een recursieve functie mét een basisgeval: bij `n == 0` doet hij niets meer. We roepen `aftellen(3)` aan.',
      '`aftellen(3)` krijgt een kader met `n = 3`, laat 3 zien en roept `aftellen(2)` aan. Het kader van 3 wacht.',
      'Een nieuw kader bovenop, `n = 2`. Het laat 2 zien en roept `aftellen(1)` aan.',
      'Nog een kader: `n = 1`. Het laat 1 zien en roept `aftellen(0)` aan.',
      'Het kader met `n = 0`: de test `n == 0` is waar, dus de functie gaat **niet** verder met een nieuwe aanroep. Daar stopt de keten.',
      '`return`: het kader van `n = 0` verdwijnt. De functie eronder (`n = 1`) was klaar na zijn aanroep.',
      'Ook het kader `n = 1` is klaar en verdwijnt. Het laat niets meer zien.',
      'Het kader `n = 2` verdwijnt. Nog één kader over.',
    ][s] ?? 'Het laatste kader (`n = 3`) verdwijnt: de stapel is leeg en het programma is klaar. Dankzij het basisgeval stopte de keten na vier aanroepen.'
  }
  return [
    'Een recursieve functie **zonder** basisgeval: `aftellen` roept zichzelf aan en nergens staat dat hij moet stoppen. We roepen `aftellen(3)` aan.',
    '`aftellen(3)` krijgt een kader met `n = 3`, laat 3 zien en roept `aftellen(2)` aan. Dat kader wacht op een antwoord.',
    'Een nieuw kader bovenop, `n = 2`. Het laat 2 zien en roept `aftellen(1)` aan. Het kader van 3 wacht nog steeds.',
    'Kader `n = 1`: het laat 1 zien en roept `aftellen(0)` aan. Er is niets dat de keten stopt, dus ook 0 gaat gewoon door.',
    'Kader `n = 0`. Er is geen test op 0, dus de functie roept `aftellen(-1)` aan. De getallen worden negatief en blijven dalen.',
    'Kader `n = -1`: de functie telt gewoon door naar beneden. Elke aanroep wacht op de volgende en niemand kan al een antwoord geven. De stapel wordt steeds hoger.',
    'Kader `n = -2`, en zo gaat het door: elk nieuw kader kost geheugen. De rest van de kaders laten we weg.',
    'Nog steeds geen einde: er is geen aanroep die zegt dat het genoeg is. De stapel blijft groeien.',
    `Na ongeveer ${LIMIET} kaders is de stapel te hoog. Python grijpt in en stopt het programma met een **RecursionError**.`,
  ][s] ?? ''
})
const delen = computed(() => TEKST.value.split(/(`[^`]+`|\*\*[^*]+\*\*)/).filter(Boolean).map((t) => (
  t.startsWith('`') ? { k: 'c', t: t.slice(1, -1) } : t.startsWith('**') ? { k: 'b', t: t.slice(2, -2) } : { k: 't', t })))
</script>

<template>
  <div class="or">
    <div class="or-boven">
      <div class="or-code">
        <div v-for="(r, i) in code" :key="i" class="or-regel" :class="{ 'is-nu': regelNu === i + 1 && !gestopt }"><code>{{ r || ' ' }}</code></div>
      </div>
      <div class="or-stapel">
        <div class="or-kop">Stapel van kaders</div>
        <div class="or-toren">
          <div v-if="gestopt" class="or-fout">RecursionError: maximum recursion depth exceeded</div>
          <div v-if="!metBasis && stap >= 6" class="or-stip">⋮ <span>{{ stap >= 8 ? `${LIMIET} kaders` : 'nog veel meer kaders' }}</span></div>
          <TransitionGroup name="or-kader">
            <div v-for="(n, i) in [...kaders].reverse()" :key="n" class="or-kader" :class="{ 'is-top': i === 0 && !gestopt, 'is-basis': metBasis && n === 0 && stap === 4 }">
              <b>aftellen({{ n }})</b>
              <span>{{ metBasis && n === 0 && stap === 4 ? 'n == 0: terugkeren' : wacht(n) }}</span>
            </div>
          </TransitionGroup>
          <div v-if="!kaders.length" class="or-leeg">{{ stap === 0 ? 'nog leeg' : 'leeg: klaar' }}</div>
        </div>
        <div class="or-uit"><span v-if="!uitvoer.length" class="or-leegtekst">uitvoer</span><span v-for="(u, i) in uitvoer" :key="i">{{ u }}</span><span v-if="!metBasis && stap >= 7">…</span></div>
      </div>
    </div>
    <p class="or-tekst" aria-live="polite">
      <template v-for="(d, i) in delen" :key="i"><code v-if="d.k === 'c'">{{ d.t }}</code><b v-else-if="d.k === 'b'">{{ d.t }}</b><template v-else>{{ d.t }}</template></template>
    </p>
  </div>
</template>

<style scoped>
.or { width: 100%; max-width: 880px; }
.or-boven { display: grid; grid-template-columns: 1fr 1.1fr; gap: 20px; align-items: start; }
.or-code { background: color-mix(in srgb, var(--c-ink) 4%, transparent); border-radius: 14px; padding: 10px 12px; }
.or-regel { padding: 2px 8px; border-radius: 8px; border: 2px solid transparent; }
.or-regel code { font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace; font-size: 17px; white-space: pre; background: none; padding: 0; }
.or-regel.is-nu { background: #f9e08b; border-color: #c99700; }
.or-kop { font-size: 14px; font-weight: 700; color: var(--c-muted); margin-bottom: 4px; }
.or-toren { display: flex; flex-direction: column; justify-content: flex-end; gap: 4px; min-height: 270px; position: relative; border-bottom: 4px solid var(--c-ink); }
.or-kader { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 5px 12px; border-radius: 8px; border: 2px solid var(--c-ink); background: var(--c-sage); font-size: 15px; }
.or-kader b { font-family: ui-monospace, Menlo, Consolas, monospace; }
.or-kader span { font-size: 13px; text-align: right; }
.or-kader.is-top { background: var(--c-sunflower); }
.or-kader.is-basis { background: #f6c9c4; border-color: #d62828; }
.or-stip { text-align: center; font-size: 22px; line-height: 1; }
.or-stip span { font-size: 14px; font-weight: 700; }
.or-fout { padding: 8px 10px; border-radius: 8px; background: var(--c-ink); color: #ff9d94; font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 14px; margin-bottom: 6px; }
.or-leeg { text-align: center; padding: 10px; color: var(--c-muted); }
.or-uit { margin-top: 8px; min-height: 36px; background: var(--c-ink); color: var(--c-cream); border-radius: 8px; padding: 6px 10px; font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 15px; display: flex; gap: 14px; flex-wrap: wrap; }
.or-leegtekst { color: var(--c-sage); }
.or-kader-enter-active, .or-kader-leave-active { transition: opacity 300ms ease, transform 300ms ease; }
.or-kader-enter-from { opacity: 0; transform: translateY(-16px); }
.or-kader-leave-to { opacity: 0; transform: translateY(-16px); }
p.or-tekst { margin: 12px 0 0; font-size: 20px; line-height: 1.4; min-height: 4.2em; }
p.or-tekst code { font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace; font-size: 0.9em; background: color-mix(in srgb, var(--c-ink) 8%, transparent); border-radius: 5px; padding: 1px 5px; }
@media (prefers-reduced-motion: reduce) { .or-kader-enter-active, .or-kader-leave-active { transition: none; } }
@media (max-width: 640px) { .or-boven { grid-template-columns: 1fr; } p.or-tekst { font-size: 17px; } }
</style>

<style>
@container dia (max-width: 700px) {
  .or.or .or-boven { grid-template-columns: minmax(0, 1fr); }
  .or.or .or-kop { font-size: 16px; }
  .or.or .or-kader { font-size: 16px; }
  .or.or .or-kader span, .or.or .or-stip span, .or.or .or-fout, .or.or .or-uit { font-size: 16px; }
  .or.or .or-regel code { font-size: 16px; }
  .or.or .or-code { overflow-x: auto; }
}
</style>
