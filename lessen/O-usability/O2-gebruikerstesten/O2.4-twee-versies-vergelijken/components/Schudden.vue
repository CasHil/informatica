<script setup lang="ts">
/**
 * De schudtest. Stappen (klikken):
 *  0 de gevonden groepen A en B
 *  1 alles in één pot: we doen alsof er geen verschil is
 *  2, 3, 4 één schudronde: de pot wordt in twee groepen gedeeld
 *  5 tien schudrondes in een staafdiagram
 *  6 duizend schudrondes, met het gevonden verschil gemarkeerd
 * `start` laat de slide op een latere stap beginnen (dan zijn er minder klikken nodig).
 * Alle schudrondes komen uit een vaste reeks (seed): het beeld hangt alleen af van het kliknummer.
 * Alleen voor groepen van gelijke grootte.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  n?: number
  gelukt_a?: number
  gelukt_b?: number
  start?: number
}>(), { n: 20, gelukt_a: 12, gelukt_b: 16, start: 0 })

function mulberry32(a: number) {
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const totaal = computed(() => props.gelukt_a + props.gelukt_b)
const gevonden = computed(() => props.gelukt_b - props.gelukt_a)

// Duizend schudrondes. De eerste drie bewaren we helemaal om te tekenen.
const rondes = computed(() => {
  const rnd = mulberry32(8)
  const pot: number[] = Array.from({ length: 2 * props.n }, (_, i) => (i < totaal.value ? 1 : 0))
  const uit: { pot: number[]; verschil: number }[] = []
  for (let r = 0; r < 1000; r++) {
    for (let i = pot.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1))
      ;[pot[i], pot[j]] = [pot[j], pot[i]]
    }
    let a = 0
    let b = 0
    for (let i = 0; i < pot.length; i++) (i < props.n ? (a += pot[i]) : (b += pot[i]))
    uit.push({ pot: r < 3 ? pot.slice() : [], verschil: b - a })
  }
  return uit
})

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(6, Math.max(0, props.start + ($clicks.value ?? 0))))
const aantal = computed(() => (stap.value === 5 ? 10 : stap.value === 6 ? 1000 : stap.value - 1))
const huidig = computed(() => (stap.value >= 2 ? Math.min(stap.value - 2, 2) : -1))

// Welke dotjes tonen we in de rijen?
const rijA = computed(() => {
  if (stap.value === 0) return Array.from({ length: props.n }, (_, i) => (i < props.gelukt_a ? 1 : 0))
  if (stap.value === 1) return []
  return rondes.value[huidig.value].pot.slice(0, props.n)
})
const rijB = computed(() => {
  if (stap.value === 0) return Array.from({ length: props.n }, (_, i) => (i < props.gelukt_b ? 1 : 0))
  if (stap.value === 1) return []
  return rondes.value[huidig.value].pot.slice(props.n)
})
const pot = computed(() => Array.from({ length: 2 * props.n }, (_, i) => (i < totaal.value ? 1 : 0)))
const som = (r: number[]) => r.reduce((s, x) => s + x, 0)

const lijst = computed(() => {
  const n = stap.value >= 5 ? 0 : Math.max(0, stap.value - 1)
  return Array.from({ length: n }, (_, i) => rondes.value[i].verschil)
})

const MIN = -10
const MAX = 10
const bakken = Array.from({ length: MAX - MIN + 1 }, (_, i) => MIN + i)
const telling = computed(() => {
  const t: Record<number, number> = {}
  for (const d of bakken) t[d] = 0
  for (let i = 0; i < aantal.value; i++) {
    t[Math.max(MIN, Math.min(MAX, rondes.value[i].verschil))]++
  }
  return t
})
const hoogste = computed(() => Math.max(3, ...Object.values(telling.value)))
const minstens = computed(() => {
  let k = 0
  for (let i = 0; i < aantal.value; i++) if (rondes.value[i].verschil >= gevonden.value) k++
  return k
})
const toon = (d: number) => (d > 0 ? '+' : d < 0 ? '−' : '') + Math.abs(d)
</script>

<template>
  <div class="sch">
    <div class="sch-links">
      <template v-if="stap === 0">
        <p class="sch-kop">Wat we vonden</p>
        <div class="sch-rij"><span class="sch-naam">A</span>
          <span class="sch-stippen"><i v-for="(x, k) in rijA" :key="k" :class="{ 'is-vol': x }" /></span>
          <b class="sch-tel">{{ som(rijA) }}</b></div>
        <div class="sch-rij"><span class="sch-naam">B</span>
          <span class="sch-stippen"><i v-for="(x, k) in rijB" :key="k" :class="{ 'is-vol': x }" /></span>
          <b class="sch-tel">{{ som(rijB) }}</b></div>
        <p class="sch-verschil">B min A: <b>{{ toon(gevonden) }}</b></p>
      </template>
      <template v-else-if="stap === 1">
        <p class="sch-kop">De pot: {{ totaal }} gelukt, {{ 2 * n - totaal }} mislukt</p>
        <span class="sch-stippen sch-pot"><i v-for="(x, k) in pot" :key="k" :class="{ 'is-vol': x }" /></span>
        <p class="sch-verschil">Alsof A en B niet verschillen.</p>
      </template>
      <template v-else-if="stap < 5">
        <p class="sch-kop">Schudronde {{ huidig + 1 }}</p>
        <div class="sch-rij"><span class="sch-naam">A</span>
          <span class="sch-stippen"><i v-for="(x, k) in rijA" :key="k" :class="{ 'is-vol': x }" /></span>
          <b class="sch-tel">{{ som(rijA) }}</b></div>
        <div class="sch-rij"><span class="sch-naam">B</span>
          <span class="sch-stippen"><i v-for="(x, k) in rijB" :key="k" :class="{ 'is-vol': x }" /></span>
          <b class="sch-tel">{{ som(rijB) }}</b></div>
        <p class="sch-verschil">B min A: <b>{{ toon(som(rijB) - som(rijA)) }}</b></p>
      </template>
      <template v-else>
        <p class="sch-kop">{{ aantal }} schudrondes</p>
        <p class="sch-groot">{{ minstens }}</p>
        <p class="sch-verschil">
          rondes met B min A van {{ toon(gevonden) }} of meer
          <template v-if="stap === 6"><br />(dat is {{ (minstens / 10).toFixed(1).replace('.', ',') }}%)</template>
        </p>
      </template>
    </div>
    <div class="sch-rechts">
      <template v-if="stap >= 2 && stap < 5">
        <p class="sch-kop">B min A per ronde</p>
        <ol class="sch-lijst">
          <li v-for="(v, i) in lijst" :key="i">ronde {{ i + 1 }}: <b>{{ toon(v) }}</b></li>
        </ol>
      </template>
      <template v-else-if="stap >= 5">
        <div class="sch-hist">
          <div v-for="d in bakken" :key="d" class="sch-bak">
            <span class="sch-balk" :class="{ 'is-ver': d >= gevonden }" :style="{ height: `${(telling[d] / hoogste) * 100}%` }" />
            <span class="sch-as">{{ d % 2 === 0 || d === gevonden ? toon(d) : '' }}</span>
          </div>
        </div>
        <p class="les-bijschrift sch-uitleg">Geel: net zo groot als wat we vonden, of groter.</p>
      </template>
    </div>
  </div>
</template>

<style>
.sch {
  display: grid;
  grid-template-columns: 500px 1fr;
  gap: var(--s-gap);
  align-items: start;
  margin-top: 4px;
  min-height: 330px;
}
.slidev-layout p.sch-kop { font-size: var(--t-heading); font-weight: 700; margin: 0 0 14px; color: var(--c-moss); }
.sch-rij { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
.sch-naam { font-size: var(--t-heading); font-weight: 900; width: 26px; }
.sch-stippen { display: grid; grid-template-columns: repeat(10, 24px); gap: 5px; }
.sch-pot { grid-template-columns: repeat(10, 28px); gap: 7px; margin-bottom: 14px; }
.sch-pot i { width: 28px; height: 28px; }
.sch-stippen i { width: 24px; height: 24px; border-radius: 50%; box-shadow: inset 0 0 0 3px var(--c-forest); display: block; }
.sch-stippen i.is-vol { background: var(--c-forest); }
.sch-tel { font-size: 52px; line-height: 1; font-variant-numeric: tabular-nums; color: var(--c-forest); min-width: 64px; text-align: right; }
.slidev-layout p.sch-verschil { font-size: var(--t-body); margin: 8px 0 0; }
.slidev-layout p.sch-groot { font-size: 130px; font-weight: 900; line-height: 0.95; color: var(--c-forest); margin: 4px 0 6px; font-variant-numeric: tabular-nums; }
.slidev-layout ol.sch-lijst { list-style: none; padding: 0; margin: 0; font-size: var(--t-body); }
.slidev-layout ol.sch-lijst > li { margin: 0 0 8px; }
.sch-hist { display: flex; align-items: flex-end; gap: 3px; height: 250px; border-bottom: 3px solid var(--c-forest); }
.sch-bak { flex: 1 1 0; height: 100%; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; position: relative; }
.sch-balk { width: 100%; background: var(--c-sage); border-radius: 3px 3px 0 0; transition: height 0.3s; }
.sch-balk.is-ver { background: var(--c-sunflower); }
.sch-as { position: absolute; bottom: -28px; font-size: 16px; color: var(--c-moss); white-space: nowrap; }
.sch-rechts .sch-uitleg { margin-top: 44px; color: var(--c-ink); font-size: 20px; }
@media (prefers-reduced-motion: reduce) { .sch-balk { transition: none; } }
@container dia (max-width: 700px) {
  .sch { grid-template-columns: minmax(0, 1fr); min-height: 0; }
  .sch-hist { height: 200px; }
  .slidev-layout p.sch-groot { font-size: 100px; }
}
</style>
