<script setup lang="ts">
/**
 * Een waarde omzetten naar een ander type met `int()`, `float()` of `str()`. Links de waarde met
 * zijn type, in het midden de omzetting, rechts het resultaat met zijn type, of de foutmelding
 * (ValueError) als Python er geen getal van kan maken. De uitkomsten worden hier uitgerekend
 * volgens de regels van Python. Drie stappen: de waarde, de aanroep, het resultaat.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <Omzetten waarde='"42"' functie="int" />       clicks: 2
 *
 * `waarde` is een Python-waarde: tekst met aanhalingstekens ("42"), een geheel getal (42)
 * of een kommagetal (3.7).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ waarde?: string; functie?: string; at?: number }>(), { waarde: '"42"', functie: 'int', at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(2, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

type Soort = 'str' | 'int' | 'float'
type Waarde = { soort: 'str'; tekst: string } | { soort: 'int' | 'float'; tekst: string; getal: number }
type Uitkomst = { ok: true; w: Waarde } | { ok: false; fout: string }
const begin = computed<Waarde>(() => {
  const w = props.waarde.trim()
  if (w.startsWith('"')) return { soort: 'str', tekst: w.slice(1, -1) }
  if (w.includes('.')) return { soort: 'float', tekst: w, getal: Number(w) }
  return { soort: 'int', tekst: w, getal: Number(w) }
})
const toon = (w: Waarde) => (w.soort === 'str' ? `"${w.tekst}"` : w.tekst)
const kommaVorm = (x: number) => (Number.isInteger(x) ? x.toFixed(1) : String(x))

function naarInt(b: Waarde): Uitkomst {
  if (b.soort === 'str' && !/^\s*[+-]?\d+\s*$/.test(b.tekst)) {
    return { ok: false, fout: `ValueError: invalid literal for int() with base 10: '${b.tekst}'` }
  }
  const x = b.soort === 'str' ? Number(b.tekst) : Math.trunc(b.getal)
  return { ok: true, w: { soort: 'int', tekst: String(x), getal: x } }
}
function naarFloat(b: Waarde): Uitkomst {
  if (b.soort === 'str' && !/^\s*[+-]?(\d+\.?\d*|\.\d+)\s*$/.test(b.tekst)) {
    return { ok: false, fout: `ValueError: could not convert string to float: '${b.tekst}'` }
  }
  const x = b.soort === 'str' ? Number(b.tekst) : b.getal
  return { ok: true, w: { soort: 'float', tekst: kommaVorm(x), getal: x } }
}
const uitkomst = computed<Uitkomst>(() => {
  if (props.functie === 'str') return { ok: true, w: { soort: 'str', tekst: begin.value.tekst } }
  return props.functie === 'int' ? naarInt(begin.value) : naarFloat(begin.value)
})
const aanroep = computed(() => `${props.functie}(${props.waarde})`)
const NAAM: Record<Soort, string> = { str: 'tekst (str)', int: 'geheel getal (int)', float: 'kommagetal (float)' }

const soortNaam = computed(() => ({ str: 'tekst', int: 'geheel getal' })[props.functie] ?? 'kommagetal')
const verbogen = computed(() => (props.functie === 'int' ? 'hele getal' : 'kommagetal'))

function zegBegin(b: Waarde) {
  return b.soort === 'str'
    ? `De waarde ${toon(b)} staat tussen aanhalingstekens, dus Python ziet het als **tekst**, ook als er cijfers in staan. Met tekst kun je niet rekenen.`
    : `De waarde ${toon(b)} is een **${b.soort === 'int' ? 'geheel getal' : 'kommagetal'}**: Python ziet het als een getal.`
}
function zegFout(b: Waarde) {
  if (b.tekst === '') return 'Het lukt niet: een lege tekst bevat geen getal. Python stopt het programma met een **ValueError**.'
  const komma = props.functie === 'int' && /^\s*[+-]?\d*\.\d+\s*$/.test(b.tekst)
  return `Het lukt niet: "${b.tekst}" ${komma ? 'heeft cijfers achter de punt, en int() accepteert alleen hele getallen in tekst. Gebruik float() als het een kommagetal is' : 'is geen getal'}. Python stopt het programma met een **ValueError**.`
}
function zegGelukt(b: Waarde, w: Waarde) {
  if (props.functie === 'str') return `Het resultaat is de tekst ${toon(w)}. Bij \`str()\` gaat het altijd goed: elke waarde kun je als tekst opschrijven.`
  if (props.functie === 'int' && b.soort === 'float') return `Het resultaat is het hele getal ${w.tekst}. Let op: \`int()\` rondt niet af, maar laat het stuk achter de punt gewoon weg.`
  if (b.soort === 'str') return `Het lukt: de tekst ${toon(b)} wordt het ${verbogen.value} ${w.tekst}. Nu kun je ermee rekenen.`
  return `Het resultaat is het ${verbogen.value} ${w.tekst}.`
}
const tekst = computed(() => {
  const b = begin.value
  const u = uitkomst.value
  if (stap.value === 0) return zegBegin(b)
  if (stap.value === 1) return `\`${aanroep.value}\` vraagt Python om de waarde om te zetten naar het type ${soortNaam.value}. Python kijkt of dat kan.`
  return u.ok ? zegGelukt(b, u.w) : zegFout(b)
})
const delen = computed(() => tekst.value.split(/(`[^`]+`|\*\*[^*]+\*\*)/).filter(Boolean).map((t) => (
  t.startsWith('`') ? { k: 'c', t: t.slice(1, -1) } : t.startsWith('**') ? { k: 'b', t: t.slice(2, -2) } : { k: 't', t })))
</script>

<template>
  <div class="om">
    <div class="om-rij">
      <div class="om-doos">
        <span class="om-kop">Waarde</span>
        <b class="om-waarde">{{ toon(begin) || '""' }}</b>
        <span class="om-type" :class="`is-${begin.soort}`">{{ NAAM[begin.soort] }}</span>
      </div>
      <div class="om-midden" :class="{ 'is-aan': stap >= 1 }">
        <code>{{ aanroep }}</code>
        <span class="om-pijl">→</span>
      </div>
      <div class="om-doos" :class="{ 'is-leeg': stap < 2, 'is-fout': stap >= 2 && !uitkomst.ok }">
        <span class="om-kop">Resultaat</span>
        <template v-if="stap >= 2">
          <b v-if="uitkomst.ok" class="om-waarde">{{ toon(uitkomst.w) }}</b>
          <b v-else class="om-waarde om-melding">{{ uitkomst.fout }}</b>
          <span v-if="uitkomst.ok" class="om-type" :class="`is-${uitkomst.w.soort}`">{{ NAAM[uitkomst.w.soort] }}</span>
          <span v-else class="om-type is-fout">geen resultaat: het programma stopt</span>
        </template>
        <b v-else class="om-waarde">?</b>
      </div>
    </div>
    <p class="om-tekst" aria-live="polite">
      <template v-for="(d, i) in delen" :key="i"><code v-if="d.k === 'c'">{{ d.t }}</code><b v-else-if="d.k === 'b'">{{ d.t }}</b><template v-else>{{ d.t }}</template></template>
    </p>
  </div>
</template>

<style scoped>
.om { width: 100%; max-width: 880px; }
.om-rij { display: grid; grid-template-columns: minmax(0, 1fr) 190px minmax(0, 1.3fr); gap: 12px; align-items: center; min-height: 190px; }
.om-doos { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 14px 10px; border: 3px solid var(--c-ink); border-radius: 14px; background: #fffdf6; min-height: 150px; justify-content: center; text-align: center; transition: opacity 300ms ease, background 300ms ease; }
.om-doos.is-leeg { border-style: dashed; border-color: var(--c-muted); color: var(--c-muted); }
.om-doos.is-leeg .om-kop { color: var(--c-muted); }
.om-doos.is-fout { border-color: #d62828; background: #fdecea; }
.om-kop { font-size: 13px; font-weight: 700; color: var(--c-muted); }
.om-waarde { font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 28px; overflow-wrap: anywhere; }
.om-melding { font-size: 15px; color: #b3201f; font-weight: 700; }
.om-type { font-size: 14px; font-weight: 700; border-radius: 999px; padding: 2px 10px; background: var(--c-sage); }
.om-type.is-int { background: var(--c-sunflower); }
.om-type.is-float { background: #f9c9a0; }
.om-type.is-fout { background: #d62828; color: #fffdf6; }
.om-midden { display: flex; flex-direction: column; align-items: center; gap: 2px; color: var(--c-muted); }
.om-midden:not(.is-aan) code { background: transparent; color: var(--c-muted); box-shadow: inset 0 0 0 2px var(--c-muted); }
.om-midden.is-aan { color: inherit; }
.om-midden code { font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 17px; background: var(--c-sunflower); border-radius: 8px; padding: 4px 8px; overflow-wrap: anywhere; text-align: center; }
.om-pijl { font-size: 28px; }
p.om-tekst { margin: 14px 0 0; font-size: 20px; line-height: 1.4; min-height: 4.2em; }
p.om-tekst code { font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace; font-size: 0.9em; background: color-mix(in srgb, var(--c-ink) 8%, transparent); border-radius: 5px; padding: 1px 5px; }
@media (prefers-reduced-motion: reduce) { .om-doos, .om-midden { transition: none; } }
@media (max-width: 640px) { .om-rij { grid-template-columns: 1fr; } p.om-tekst { font-size: 17px; } }
@container dia (max-width: 700px) {
  .om-kop, .om-type { font-size: 16px; }
}
</style>
