<script setup lang="ts">
/**
 * G3.1: een waarheidstabel die kolom voor kolom wordt opgebouwd. Het beeld hangt alleen
 * af van het kliknummer.
 *
 *   <FormuleTabel :vars="['p', 'q']" :kolommen="[{ kop: 'p → q', expr: 'p → q' }]" />
 *
 * - `vars`: de stellingen (één letter elk). Rijen: alle combinaties, W (waar) eerst.
 * - `kolommen`: per kolom een kop (wat je ziet) en een formule `expr` met ¬ ∧ ∨ → en haakjes.
 *   Voorrang: ¬, dan ∧, dan ∨, dan →. Klik k laat kolom k zien.
 * - `onwaar`: nummer (vanaf 0) van een kolom; na de laatste kolom kleuren de rijen waarin
 *   die kolom onwaar is (de tegenvoorbeelden).
 * - `verschil`: twee kolomnummers; na de laatste kolom kleuren de rijen waarin ze verschillen.
 * Zet `clicks:` op de slide op het aantal kolommen, plus 1 als `onwaar` of `verschil` is gezet.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = defineProps<{
  vars: string[]
  kolommen: { kop: string; expr: string }[]
  onwaar?: number
  verschil?: [number, number]
}>()

const { $clicks } = useSlideContext()
const k = computed(() => $clicks.value ?? 0)

function tokens(s: string): string[] {
  return s.replace(/\s+/g, '').split('')
}

/** Recursive-descent parser: geeft een functie van de waarden (een object) naar een boolean. */
function parse(expr: string): (w: Record<string, boolean>) => boolean {
  const t = tokens(expr)
  let i = 0
  type F = (w: Record<string, boolean>) => boolean
  const impl = (): F => {
    const l = or()
    if (t[i] === '→') { i++; const r = impl(); return w => !l(w) || r(w) }
    return l
  }
  const or = (): F => {
    let l = and()
    while (t[i] === '∨') { i++; const a = l; const r = and(); l = w => a(w) || r(w) }
    return l
  }
  const and = (): F => {
    let l = not()
    while (t[i] === '∧') { i++; const a = l; const r = not(); l = w => a(w) && r(w) }
    return l
  }
  const not = (): F => {
    if (t[i] === '¬') { i++; const f = not(); return w => !f(w) }
    if (t[i] === '(') { i++; const f = impl(); i++; return f }
    const naam = t[i++]
    return w => w[naam]
  }
  return impl()
}

const fns = computed(() => props.kolommen.map(c => parse(c.expr)))
const rijen = computed(() => {
  const n = props.vars.length
  const uit: { w: Record<string, boolean>; uit: boolean[] }[] = []
  for (let r = 0; r < 2 ** n; r++) {
    const w: Record<string, boolean> = {}
    props.vars.forEach((v, j) => { w[v] = ((r >> (n - 1 - j)) & 1) === 0 })
    uit.push({ w, uit: fns.value.map(f => f(w)) })
  }
  return uit
})
const nk = computed(() => props.kolommen.length)
const markeer = computed(() => (props.onwaar !== undefined || props.verschil !== undefined) && k.value > nk.value)
function gemarkeerd(r: { uit: boolean[] }): boolean {
  if (!markeer.value) return false
  if (props.onwaar !== undefined) return !r.uit[props.onwaar]
  if (props.verschil) return r.uit[props.verschil[0]] !== r.uit[props.verschil[1]]
  return false
}
const wo = (b: boolean) => (b ? 'W' : 'O')
</script>

<template>
  <table class="ft">
    <thead>
      <tr>
        <th v-for="(v, vi) in vars" :key="v" class="ft-var" :class="{ 'is-laatste': vi === vars.length - 1 }">{{ v }}</th>
        <th v-for="(c, j) in kolommen" :key="j" class="ft-uit" :class="{ 'is-aan': k > j }">{{ k > j ? c.kop : '' }}</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(r, i) in rijen" :key="i" :class="{ 'is-mark': gemarkeerd(r) }">
        <td v-for="(v, vi) in vars" :key="v" class="ft-var" :class="{ 'is-o': !r.w[v], 'is-laatste': vi === vars.length - 1 }">{{ wo(r.w[v]) }}</td>
        <td v-for="(c, j) in kolommen" :key="j" class="ft-uit" :class="{ 'is-aan': k > j, 'is-o': k > j && !r.uit[j] }">{{ k > j ? wo(r.uit[j]) : '' }}</td>
      </tr>
    </tbody>
  </table>
</template>

<style>
.ft { border-collapse: collapse; margin-top: 8px; font-size: 24px; }
.ft th, .ft td { padding: 4px 18px; text-align: center; border-bottom: 2px solid var(--c-sage); font-variant-numeric: tabular-nums; }
.ft th { font-size: 22px; color: var(--c-moss); border-bottom: 3px solid var(--c-forest); }
.ft td { font-weight: 700; color: var(--c-forest); }
.ft td.is-o { color: var(--c-moss); font-weight: 400; }
.ft th.is-laatste, .ft td.is-laatste { border-right: 3px solid var(--c-forest); }
.ft tr.is-mark td { background: var(--c-sunflower); color: var(--c-ink); }
.ft td.ft-uit { transition: background-color 0.3s ease; }
</style>
