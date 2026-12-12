<script setup lang="ts">
/**
 * Een programma met lijsten en functies stap voor stap uitvoeren, met nadruk op naamkaartjes:
 * een lijst is een rij vakjes, en meer dan één naam kan aan dezelfde rij hangen.
 * Namen die alleen binnen de functie bestaan (prop `binnen`) hebben een geel kaartje.
 * Een klik is één stap. Het beeld hangt alleen af van het kliknummer.
 *
 *   const stappen = [
 *     { regel: 1, rijen: { a: [3, 5] }, tags: { punten: 'a' }, zeg: '...' },
 *     { regel: 2, tags: { lijst: 'a' } },                 // een tweede naam aan dezelfde rij
 *     { regel: 3, rijen: { a: [6, 5] } },                 // de rij verandert: beide namen zien het
 *     { regel: 4, tags: { lijst: null }, vars: { x: 1 }, uit: '[6, 5]' },
 *   ]
 *   <DeelLijst :code="code" :stappen="stappen" :binnen="['lijst']" />
 *
 * Zet `clicks:` op de slide gelijk aan het aantal stappen.
 * - `rijen`: de hele inhoud van een rij na deze stap, per rij-id. Een rij die niet meer bestaat: null.
 * - `tags`: naamkaartjes: naam naar rij-id, of null als het kaartje verdwijnt.
 * - `vars`: gewone vakjes; waarde null haalt het vakje weg.
 * - `uit`: een regel uitvoer die erbij komt. `zeg`: de gedachte die de docent hardop uitspreekt.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Waarde = string | number | boolean
interface Stap {
  regel?: number
  rijen?: Record<string, Waarde[] | null>
  tags?: Record<string, string | null>
  vars?: Record<string, Waarde | null>
  uit?: string
  zeg?: string
}

const props = withDefaults(defineProps<{
  code: string
  stappen: Stap[]
  binnen?: string[]
  at?: number
}>(), { binnen: () => [], at: 1 })

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.stappen.length))
const regels = computed(() => props.code.replace(/\n$/, '').split('\n'))
const huidig = computed(() => (stap.value ? props.stappen[stap.value - 1] : undefined))

function stand(tot: number) {
  const rijen: Record<string, Waarde[]> = {}
  const tags: Record<string, string> = {}
  const vars: Record<string, Waarde> = {}
  const uit: string[] = []
  for (const s of props.stappen.slice(0, tot)) {
    for (const [k, v] of Object.entries(s.rijen ?? {})) {
      if (v === null) delete rijen[k]
      else rijen[k] = v
    }
    for (const [k, v] of Object.entries(s.tags ?? {})) {
      if (v === null) delete tags[k]
      else tags[k] = v
    }
    for (const [k, v] of Object.entries(s.vars ?? {})) {
      if (v === null) delete vars[k]
      else vars[k] = v
    }
    if (s.uit !== undefined) uit.push(s.uit)
  }
  return { rijen, tags, vars, uit }
}
const nu = computed(() => stand(stap.value))
const vorig = computed(() => stand(Math.max(0, stap.value - 1)))
const volgorde = computed(() => {
  const ids: string[] = []
  for (const s of props.stappen) for (const k of Object.keys(s.rijen ?? {})) if (!ids.includes(k)) ids.push(k)
  return ids.filter(id => id in nu.value.rijen)
})
function kaartjes(id: string) {
  return Object.entries(nu.value.tags).filter(([, v]) => v === id).map(([n]) => n)
}
function veranderd(id: string, i: number) {
  const a = vorig.value.rijen[id]
  const b = nu.value.rijen[id]
  return !a || a[i] !== b[i]
}
</script>

<template>
  <div class="dl">
    <div class="dl-code">
      <div v-for="(r, i) in regels" :key="i" class="dl-regel" :class="{ 'is-nu': huidig?.regel === i + 1 }">
        <span class="dl-nr">{{ i + 1 }}</span><span class="dl-tekst">{{ r }}</span>
      </div>
    </div>
    <div class="dl-geheugen">
      <p class="dl-kop">Geheugen</p>
      <div v-for="id in volgorde" :key="id" class="dl-rijblok">
        <div class="dl-tags">
          <span v-for="n in kaartjes(id)" :key="n" class="dl-tag" :class="{ 'is-binnen': binnen.includes(n) }">{{ n }}</span>
        </div>
        <div class="dl-rij">
          <span v-for="(w, i) in nu.rijen[id]" :key="i" class="dl-vak" :class="{ 'is-nieuw': veranderd(id, i) }">{{ w }}</span>
        </div>
      </div>
      <div v-if="Object.keys(nu.vars).length" class="dl-vars">
        <span v-for="(w, n) in nu.vars" :key="n" class="dl-var"><small>{{ n }}</small><b>{{ w }}</b></span>
      </div>
      <p class="dl-kop">Uitvoer</p>
      <div class="dl-uit"><div v-for="(u, i) in nu.uit" :key="i">{{ u }}</div></div>
    </div>
    <p class="dl-zeg">{{ huidig?.zeg ?? '' }}</p>
  </div>
</template>

<style>
.dl {
  display: grid;
  grid-template-columns: 410px 1fr;
  grid-template-rows: auto auto;
  gap: 8px var(--s-gap);
  margin-top: 4px;
}
.dl-code {
  background: #F3EDDD;
  border-radius: var(--r-sm);
  padding: 14px 8px;
  font-family: var(--f-mono);
  font-size: 18px;
  line-height: 1.5;
}
.dl-regel { display: flex; padding: 0 8px; white-space: pre; }
.dl-regel.is-nu { background: var(--c-sage); border-left: 5px solid var(--c-forest); padding-left: 3px; }
.dl-nr { width: 28px; color: var(--c-forest); flex: none; }
.dl-kop { font-size: 16px; font-weight: 700; color: var(--c-forest); margin: 0 0 4px; }
.dl-rijblok { margin-bottom: 6px; }
.dl-tags { display: flex; gap: 8px; min-height: 26px; margin-bottom: 2px; }
.dl-tag {
  font-size: 17px;
  font-weight: 700;
  background: var(--c-forest);
  color: var(--c-cream);
  padding: 2px 10px;
  border-radius: 12px;
}
.dl-tag.is-binnen { background: var(--c-sunflower); color: var(--c-ink); }
.dl-rij { display: flex; gap: 5px; }
.dl-vak {
  min-width: 52px;
  height: 40px;
  padding: 0 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sage);
  border-radius: var(--r-sm);
  font-size: 22px;
  font-weight: 700;
  transition: background-color 0.3s ease;
}
.dl-vak.is-nieuw { background: var(--c-sunflower); }
.dl-vars { display: flex; gap: 10px; margin-bottom: 12px; }
.dl-var { display: inline-flex; flex-direction: column; align-items: center; font-size: 20px; }
.dl-var small { font-size: 15px; color: var(--c-moss); font-weight: 700; }
.dl-var b { min-width: 48px; text-align: center; border: 3px solid var(--c-forest); border-radius: var(--r-sm); padding: 2px 8px; }
.dl-uit {
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm);
  padding: 8px 12px;
  font-family: var(--f-mono);
  font-size: 18px;
  min-height: 40px;
}
.slidev-layout p.dl-zeg { grid-column: 1 / 3; font-size: var(--t-body); min-height: 2.6em; margin: 0; }
@container dia (max-width: 700px) {
  .dl { grid-template-columns: minmax(0, 1fr); gap: 8px; }
  .dl-code { font-size: 16px; overflow-x: auto; }
  .slidev-layout p.dl-zeg { grid-column: 1; }
  .dl-tags { flex-wrap: wrap; }
  .dl-rij { flex-wrap: wrap; }
  .dl-vars { flex-wrap: wrap; }
  .dl-var small { font-size: 16px; }
  .dl-uit { font-size: 16px; }
}
</style>
