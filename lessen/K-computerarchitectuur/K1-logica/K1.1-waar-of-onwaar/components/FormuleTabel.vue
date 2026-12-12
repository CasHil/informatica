<script setup lang="ts">
/**
 * K1: een waarheidstabel die kolom voor kolom wordt opgebouwd. Het beeld hangt alleen
 * af van het kliknummer. Waarden zijn 1 en 0; de rijen tellen binair op (00, 01, 10, 11).
 *
 *   <FormuleTabel :vars="['A', 'B']" :kolommen="[{ kop: 'A AND B', expr: 'A AND B' }]" />
 *
 * - `vars`: de variabelen (één hoofdletter elk, niet O of N).
 * - `kolommen`: per kolom een kop en een formule `expr` met AND, OR, NOT en haakjes.
 *   Voorrang: NOT, dan AND, dan OR. Klik `start + j + 1` laat kolom j zien.
 * - `start`: aantal klikken voordat de rijen verschijnen (0 = rijen staan er meteen).
 * - `verschil`: twee kolomnummers; na de laatste kolom kleuren de rijen waarin ze verschillen.
 * - `legenda`: toon boven de tabel welke letter bij welke formule hoort (kolom `naam`).
 * Zet `clicks:` op de slide op start + het aantal kolommen (+ 1 bij `verschil`).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  vars: string[]
  kolommen: { kop: string; expr: string; naam?: string }[]
  start?: number
  verschil?: [number, number]
  legenda?: boolean
}>(), { start: 0 })

const { $clicks } = useSlideContext()
const k = computed(() => $clicks.value ?? 0)

type W = Record<string, boolean>
type F = (w: W) => boolean

function parse(expr: string): F {
  const t = expr.match(/AND|OR|NOT|\(|\)|[A-Z]/g) ?? []
  let i = 0
  const or = (): F => {
    let l = and()
    while (t[i] === 'OR') { i++; const a = l; const r = and(); l = w => a(w) || r(w) }
    return l
  }
  const and = (): F => {
    let l = not()
    while (t[i] === 'AND') { i++; const a = l; const r = not(); l = w => a(w) && r(w) }
    return l
  }
  const not = (): F => {
    if (t[i] === 'NOT') { i++; const f = not(); return w => !f(w) }
    if (t[i] === '(') { i++; const f = or(); i++; return f }
    const naam = t[i++]
    return w => w[naam]
  }
  return or()
}

const fns = computed(() => props.kolommen.map(c => parse(c.expr)))
const rijen = computed(() => {
  const n = props.vars.length
  const uit: { w: W; uit: boolean[] }[] = []
  for (let r = 0; r < 2 ** n; r++) {
    const w: W = {}
    props.vars.forEach((v, j) => { w[v] = ((r >> (n - 1 - j)) & 1) === 1 })
    uit.push({ w, uit: fns.value.map(f => f(w)) })
  }
  return uit
})
const nk = computed(() => props.kolommen.length)
const zichtbaar = computed(() => props.start === 0 || k.value >= props.start)
const aan = (j: number) => k.value > j + props.start
const markeer = computed(() => props.verschil !== undefined && k.value > nk.value + props.start)
function gemarkeerd(r: { uit: boolean[] }): boolean {
  return markeer.value && props.verschil ? r.uit[props.verschil[0]] !== r.uit[props.verschil[1]] : false
}
const bit = (b: boolean) => (b ? '1' : '0')
</script>

<template>
  <div class="ft-wrap">
    <div v-if="legenda" class="ft-legenda">
      <span v-for="(c, j) in kolommen" :key="j"><b>{{ c.kop }}</b> {{ c.naam ?? c.expr }}</span>
    </div>
    <table class="ft">
      <thead>
        <tr>
          <th v-for="(v, vi) in vars" :key="v" class="ft-var" :class="{ 'is-laatste': vi === vars.length - 1 }">{{ v }}</th>
          <th v-for="(c, j) in kolommen" :key="j" class="ft-uit" :class="{ 'is-aan': aan(j) }">{{ aan(j) ? c.kop : '' }}</th>
        </tr>
      </thead>
      <tbody v-if="zichtbaar">
        <tr v-for="(r, i) in rijen" :key="i" :class="{ 'is-mark': gemarkeerd(r) }">
          <td v-for="(v, vi) in vars" :key="v" class="ft-var" :class="{ 'is-o': !r.w[v], 'is-laatste': vi === vars.length - 1 }">{{ bit(r.w[v]) }}</td>
          <td v-for="(c, j) in kolommen" :key="j" class="ft-uit" :class="{ 'is-aan': aan(j), 'is-o': aan(j) && !r.uit[j] }">{{ aan(j) ? bit(r.uit[j]) : '' }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style>
.ft-wrap { display: inline-block; }
.ft { border-collapse: collapse; margin-top: 8px; font-size: 24px; }
.ft th, .ft td { padding: 4px 20px; text-align: center; border-bottom: 2px solid var(--c-sage); font-variant-numeric: tabular-nums; }
.ft th { font-size: 22px; color: var(--c-moss); border-bottom: 3px solid var(--c-forest); white-space: nowrap; }
.ft td { font-weight: 700; color: var(--c-forest); }
.ft td.is-o { color: var(--c-moss); font-weight: 400; }
.ft th.is-laatste, .ft td.is-laatste { border-right: 3px solid var(--c-forest); }
.ft tr.is-mark td { background: var(--c-sunflower); color: var(--c-ink); }
.ft td.ft-uit { transition: background-color 0.3s ease; }
.ft-legenda { display: flex; flex-wrap: wrap; gap: 6px 26px; font-size: 20px; color: var(--c-ink); margin-bottom: 6px; }
.ft-legenda b { color: var(--c-forest); margin-right: 6px; }
@container dia (max-width: 700px) {
  .ft-wrap { max-width: 100%; }
  .ft th, .ft td { padding: 4px 9px; }
  .ft th { white-space: normal; }
}
</style>
