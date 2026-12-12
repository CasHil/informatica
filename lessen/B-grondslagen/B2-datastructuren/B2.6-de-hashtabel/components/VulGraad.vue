<script setup lang="ts">
/**
 * De vulgraad van een hashtabel: dezelfde tien namen in een tabel met 5, 10 en 20 emmers. Hoe voller
 * de tabel, hoe meer botsingen en hoe meer vergelijkingen een zoektocht kost. De hashfunctie is die
 * van `hashdata.ts` (som van de lettercodes, rest bij delen door het aantal emmers). Eén klik laat
 * de volgende grootte zien; de laatste klik zet de drie naast elkaar. Het beeld hangt alleen af van
 * het kliknummer.
 *
 *   <VulGraad />        zet `clicks: 4` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { namen, hash, gemiddeld, komma } from './hashdata'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const GROOTTES = [5, 10, 20]
const STAPPEN = 4
const stap = computed(() => Math.min(STAPPEN, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

function tabel(g: number): string[][] {
  const t: string[][] = Array.from({ length: g }, () => [])
  for (const n of namen) t[hash(n, g)].push(n)
  return t
}
const rijen = GROOTTES.map((g) => {
  const t = tabel(g)
  const gevuld = t.filter(e => e.length > 0).length
  return {
    g, t,
    botsingen: namen.length - gevuld,
    leeg: g - gevuld,
    langste: Math.max(...t.map(e => e.length)),
    gem: gemiddeld(t),
    vulgraad: namen.length / g,
  }
})
const gr = (x: number) => String(x).replace('.', ',')
const huidig = computed(() => (stap.value >= 1 && stap.value <= 3 ? rijen[stap.value - 1] : null))

const tekst = computed(() => {
  const h = huidig.value
  if (stap.value === 0) return `Tien namen moeten in een hashtabel: elke naam gaat naar het emmertje dat de hashfunctie aanwijst. De vraag: hoeveel emmertjes heb je nodig? We proberen er 5, 10 en 20.`
  if (h) {
    return `${h.g} emmers voor ${namen.length} namen: gemiddeld ${gr(h.vulgraad)} namen per emmer (de vulgraad). ${h.botsingen === 0 ? 'Geen enkele botsing' : `${h.botsingen} ${h.botsingen === 1 ? 'botsing' : 'botsingen'}`}, ${h.leeg === 0 ? "geen enkele emmer blijft" : `${h.leeg} ${h.leeg === 1 ? "emmer blijft" : "emmers blijven"}`} leeg en de volste emmer heeft ${h.langste} ${h.langste === 1 ? 'naam' : 'namen'}. Een naam zoeken kost gemiddeld ${komma(h.gem)} vergelijkingen.`
  }
  return `Naast elkaar: hoe voller de tabel, hoe meer botsingen en hoe meer vergelijkingen per zoektocht (${rijen.map(r => komma(r.gem)).join(', ')}). Meer emmers kost wel geheugen: veel emmers blijven leeg.`
})
</script>

<template>
  <div class="vg">
    <div class="vg-namen"><span v-for="n in namen" :key="n">{{ n }}</span></div>
    <template v-if="stap >= 1 && stap <= 3 && huidig">
      <div class="vg-tabel" :style="{ gridTemplateColumns: `repeat(${Math.min(10, huidig.g)}, 1fr)` }">
        <div v-for="(e, i) in huidig.t" :key="i" class="vg-emmer" :class="{ 'is-botsing': e.length > 1 }">
          <span class="vg-nr">{{ i }}</span>
          <span v-for="n in e" :key="n" class="vg-naam">{{ n }}</span>
        </div>
      </div>
      <p class="vg-getallen">
        <span>vulgraad <b>{{ gr(huidig.vulgraad) }}</b></span>
        <span>botsingen <b>{{ huidig.botsingen }}</b></span>
        <span>lege emmers <b>{{ huidig.leeg }}</b></span>
        <span>gemiddeld zoeken <b>{{ komma(huidig.gem) }}</b> vergelijkingen</span>
      </p>
    </template>
    <table v-else-if="stap === 4" class="vg-vergelijk">
      <thead><tr><th>Emmers</th><th>Vulgraad</th><th>Botsingen</th><th>Lege emmers</th><th>Vergelijkingen per zoektocht</th></tr></thead>
      <tbody><tr v-for="r in rijen" :key="r.g"><td>{{ r.g }}</td><td>{{ gr(r.vulgraad) }}</td><td>{{ r.botsingen }}</td><td>{{ r.leeg }}</td><td><b>{{ komma(r.gem) }}</b></td></tr></tbody>
    </table>
    <div v-else class="vg-wacht">Nog geen tabel.</div>
    <p class="vg-tekst">{{ tekst }}</p>
  </div>
</template>

<style scoped>
.vg { width: 100%; max-width: 880px; }
.vg-namen { margin: 0 0 10px; display: flex; flex-wrap: wrap; gap: 6px; }
.vg-namen span { background: #1e3a2b; color: #f5efe0; padding: 3px 10px; border-radius: 14px; font-weight: 700; font-size: 16px; }
.vg-tabel { display: grid; gap: 6px; }
.vg-emmer { min-height: 76px; background: rgb(27 31 28 / 0.06); border: 2px solid #1e3a2b; border-radius: 8px; padding: 3px 3px 5px; display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.vg-emmer.is-botsing { background: rgb(214 40 40 / 0.1); border-color: #d62828; }
.vg-nr { font-size: 12px; font-weight: 800; opacity: 0.6; text-align: center; }
.vg-naam { background: #f2b705; color: #1b1f1c; border-radius: 5px; font-size: 13px; font-weight: 700; text-align: center; padding: 1px 2px; overflow: hidden; text-overflow: ellipsis; }
.vg-getallen { display: flex; flex-wrap: wrap; gap: 6px 22px; margin: 10px 0 0; font-size: 17px; }
.vg-vergelijk { border-collapse: collapse; font-size: 17px; font-variant-numeric: tabular-nums; }
.vg-vergelijk th, .vg-vergelijk td { padding: 4px 14px; text-align: right; border-bottom: 1px solid rgb(27 31 28 / 0.15); }
.vg-wacht { min-height: 100px; opacity: 0.6; display: flex; align-items: center; }
.vg-tekst { margin: 8px 0 0; font-size: 19px; line-height: 1.4; min-height: 4.2em; }
@media (max-width: 640px) { .vg-tekst { font-size: 17px; } .vg-vergelijk { font-size: 14px; } .vg-vergelijk th, .vg-vergelijk td { padding: 3px 6px; } }
</style>
