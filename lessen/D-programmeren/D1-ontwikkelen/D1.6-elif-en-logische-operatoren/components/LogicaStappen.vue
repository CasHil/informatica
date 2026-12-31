<script setup lang="ts">
/**
 * Een uitdrukking met `and`, `or` en `not` stap voor stap uitrekenen, zoals Python het doet:
 * eerst de haakjes, dan `not`, dan `and`, dan `or`. Elke regel onder elkaar is één stap; de nieuwe
 * waarde van de laatste stap is geel. De uitdrukking en de waarden van a, b en c zijn te kiezen.
 * Het aantal stappen hangt van de uitdrukking af (hoogstens 5): extra klikken doen niets meer.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <LogicaStappen uitdrukking="a or b and c" a="True" b="False" c="False" />   clicks: 4
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  uitdrukking?: string
  a?: string
  b?: string
  c?: string
  at?: number
}>(), { uitdrukking: 'a or b and c', a: 'True', b: 'False', c: 'False', at: 1 })

const { $clicks } = useSlideContext()

type Boom =
  | { t: 'naam'; n: string }
  | { t: 'waarde'; w: boolean; nieuw?: boolean }
  | { t: 'not'; k: Boom; h?: boolean }
  | { t: 'and' | 'or'; l: Boom; r: Boom; h?: boolean }

// A tiny parser for: or -> and -> not -> name | ( or ). Haakjes are remembered in `h`.
function parse(bron: string): Boom {
  const tokens = bron.match(/\(|\)|[a-z]+/g) ?? []
  let i = 0
  const lees = () => tokens[i++]
  function atoom(): Boom {
    const t = lees()
    if (t === '(') {
      const k = alsof()
      lees()
      return { ...k, h: true } as Boom
    }
    return { t: 'naam', n: t }
  }
  function niet(): Boom {
    if (tokens[i] === 'not') { i++; return { t: 'not', k: niet() } }
    return atoom()
  }
  function en(): Boom {
    let l = niet()
    while (tokens[i] === 'and') { i++; l = { t: 'and', l, r: niet() } }
    return l
  }
  function alsof(): Boom {
    let l = en()
    while (tokens[i] === 'or') { i++; l = { t: 'or', l, r: en() } }
    return l
  }
  return alsof()
}

const waardeVan = (n: string) => ({ a: props.a, b: props.b, c: props.c } as Record<string, string>)[n] === 'True'
const vul = (b: Boom): Boom => {
  if (b.t === 'naam') return { t: 'waarde', w: waardeVan(b.n), nieuw: true }
  if (b.t === 'waarde') return b
  if (b.t === 'not') return { ...b, k: vul(b.k) }
  return { ...b, l: vul(b.l), r: vul(b.r) }
}
const isW = (b: Boom): b is Extract<Boom, { t: 'waarde' }> => b.t === 'waarde'
const W = (b: boolean) => (b ? 'True' : 'False')

// Reduce the leftmost node whose children are all values. Returns the new tree and a sentence.
type Regel = { boom: Boom; tekst: string }
type Niet = Extract<Boom, { t: 'not' }>
type EnOf = Extract<Boom, { t: 'and' | 'or' }>

function reduceerNiet(b: Niet): Regel | null {
  if (isW(b.k)) {
    const w = !b.k.w
    return { boom: { t: 'waarde', w, nieuw: true }, tekst: `\`not ${W(b.k.w)}\` is \`${W(w)}\`: not draait de waarde om. Dit gaat eerst, vóór and en or.` }
  }
  const r = reduceer(b.k)
  return r && { boom: { ...b, k: r.boom }, tekst: r.tekst }
}
const UITLEG = {
  and: { waar: 'allebei True, dus True', onwaar: 'er is een False bij, dus False', reden: 'and gaat vóór or.' },
  or: { waar: 'er is een True bij, dus True', onwaar: 'allebei False, dus False', reden: 'or komt als laatste.' },
}
function rekenEnOf(b: EnOf, l: boolean, r: boolean): Regel {
  const w = b.t === 'and' ? l && r : l || r
  const uitleg = UITLEG[b.t]
  const reden = b.h ? 'Wat tussen haakjes staat, gaat eerst.' : uitleg.reden
  return { boom: { t: 'waarde', w, nieuw: true }, tekst: `\`${W(l)} ${b.t} ${W(r)}\`: ${w ? uitleg.waar : uitleg.onwaar}. ${reden}` }
}
function reduceer(b: Boom): Regel | null {
  if (b.t === 'naam' || b.t === 'waarde') return null
  if (b.t === 'not') return reduceerNiet(b)
  if (isW(b.l) && isW(b.r)) return rekenEnOf(b, b.l.w, b.r.w)
  const l = reduceer(b.l)
  if (l) return { boom: { ...b, l: l.boom }, tekst: l.tekst }
  const r = reduceer(b.r)
  return r && { boom: { ...b, r: r.boom }, tekst: r.tekst }
}
const schoon = (b: Boom): Boom => {
  if (b.t === 'waarde') return { t: 'waarde', w: b.w }
  if (b.t === 'naam') return b
  if (b.t === 'not') return { ...b, k: schoon(b.k) }
  return { ...b, l: schoon(b.l), r: schoon(b.r) }
}

// Python's own reading: every implied haakje made visible.
const volledig = (b: Boom, top = true): string => {
  if (b.t === 'naam') return b.n
  if (b.t === 'waarde') return W(b.w)
  if (b.t === 'not') return `not ${volledig(b.k, false)}`
  const s = `${volledig(b.l, false)} ${b.t} ${volledig(b.r, false)}`
  return top ? s : `(${s})`
}
// The expression as pieces, so the new value can be coloured.
type Stuk = { tekst: string; soort: 'op' | 'naam' | 'waar' | 'onwaar' | 'nieuw' }
function stukken(b: Boom): Stuk[] {
  if (b.t === 'naam') return [{ tekst: b.n, soort: 'naam' }]
  if (b.t === 'waarde') return [{ tekst: W(b.w), soort: b.nieuw ? 'nieuw' : b.w ? 'waar' : 'onwaar' }]
  const kern: Stuk[] = b.t === 'not'
    ? [{ tekst: 'not ', soort: 'op' }, ...stukken(b.k)]
    : [...stukken(b.l), { tekst: ` ${b.t} `, soort: 'op' }, ...stukken(b.r)]
  return b.h ? [{ tekst: '(', soort: 'op' }, ...kern, { tekst: ')', soort: 'op' }] : kern
}

const regels = computed(() => {
  const start = parse(props.uitdrukking)
  const uit: { boom: Boom; tekst: string }[] = [
    { boom: start, tekst: `Python rekent niet van links naar rechts, maar in een vaste volgorde: haakjes, dan \`not\`, dan \`and\`, dan \`or\`. Zo leest Python dit: \`${volledig(start)}\`. Eerst vullen we de waarden in.` },
  ]
  let nu = vul(start)
  uit.push({ boom: nu, tekst: `Vul de waarden in: a is ${props.a}, b is ${props.b} en c is ${props.c}.` })
  for (;;) {
    const r = reduceer(schoon(nu))
    if (!r) break
    nu = r.boom
    uit.push({ boom: nu, tekst: r.tekst })
  }
  const eind = nu as Extract<Boom, { t: 'waarde' }>
  uit[uit.length - 1].tekst += ` Klaar: de uitkomst is **${W(eind.w)}**.`
  return uit
})
const stap = computed(() => Math.min(regels.value.length - 1, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const getoond = computed(() => regels.value.slice(0, stap.value + 1))
const uitleg = computed(() => regels.value[stap.value].tekst)
// A caption with `code` and **bold** as simple markup.
const delen = computed(() => uitleg.value.split(/(`[^`]+`|\*\*[^*]+\*\*)/).filter(Boolean).map((t) => (
  t.startsWith('`') ? { code: true, bold: false, t: t.slice(1, -1) }
  : t.startsWith('**') ? { code: false, bold: true, t: t.slice(2, -2) }
  : { code: false, bold: false, t })))
</script>

<template>
  <div class="lg">
    <div class="lg-rijen">
      <div v-for="(r, i) in getoond" :key="i" class="lg-rij" :class="{ 'is-nu': i === stap }">
        <span class="lg-nr">{{ i === 0 ? 'Begin' : i === 1 ? 'Waarden' : `Stap ${i - 1}` }}</span>
        <code class="lg-code">
          <span v-for="(s, j) in stukken(r.boom)" :key="j" :class="`lg-${s.soort}`">{{ s.tekst }}</span>
        </code>
      </div>
    </div>
    <p class="lg-tekst" aria-live="polite">
      <template v-for="(d, i) in delen" :key="i"><code v-if="d.code">{{ d.t }}</code><b v-else-if="d.bold">{{ d.t }}</b><template v-else>{{ d.t }}</template></template>
    </p>
  </div>
</template>

<style scoped>
.lg { width: 100%; max-width: 880px; }
.lg-rijen { display: flex; flex-direction: column; gap: 6px; min-height: 250px; }
.lg-rij { display: flex; align-items: center; gap: 14px; padding: 8px 14px; border-radius: 12px; background: color-mix(in srgb, var(--c-ink) 5%, transparent); }
.lg-rij.is-nu { background: #fffdf6; box-shadow: 0 0 0 3px var(--c-ink); }
.lg-nr { flex: 0 0 76px; font-size: 14px; font-weight: 700; color: var(--c-muted); }
.lg-code { font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace; font-size: 24px; white-space: pre-wrap; overflow-wrap: anywhere; background: none; padding: 0; }
.lg-op { color: var(--c-ink); font-weight: 700; }
.lg-naam { color: var(--c-ink); }
.lg-waar { color: var(--c-moss); font-weight: 700; }
.lg-onwaar { color: #a4262c; font-weight: 700; }
.lg-nieuw { background: var(--c-sunflower); border-radius: 6px; padding: 0 4px; font-weight: 700; color: var(--c-ink); }
p.lg-tekst { margin: 12px 0 0; font-size: 20px; line-height: 1.4; min-height: 4.2em; }
p.lg-tekst code { font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace; font-size: 0.9em; background: color-mix(in srgb, var(--c-ink) 8%, transparent); border-radius: 5px; padding: 1px 5px; }
@media (max-width: 600px) { .lg-nr { flex-basis: 56px; } .lg-code { font-size: 18px; } p.lg-tekst { font-size: 17px; } }

@container dia (max-width: 700px) {
  .lg-nr { flex-basis: 84px; font-size: 16px; }
  .lg-code { font-size: 22px; }
  p.lg-tekst { font-size: 20px; }
}
</style>
