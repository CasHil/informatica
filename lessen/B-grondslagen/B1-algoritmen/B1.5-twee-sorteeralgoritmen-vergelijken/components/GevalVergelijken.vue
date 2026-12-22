<script setup lang="ts">
/**
 * Beste, gemiddeld en ergste geval: insertion sort op drie rijen van acht getallen naast elkaar:
 * al gesorteerd, door elkaar en omgekeerd. Elke staafgrafiek toont de rij, en de balk eronder het
 * aantal vergelijkingen. Eén klik onthult de volgende rij; de laatste klik toont het gemiddelde
 * over alle mogelijke rijen. Het beeld hangt alleen af van het kliknummer.
 *
 *   <GevalVergelijken />        zet `clicks: 4` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const N = 8
const STAPPEN = 4
const stap = computed(() => Math.min(STAPPEN, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

/** Insertion sort; telt de vergelijkingen (elke keer dat een kaart met zijn linkerbuur wordt vergeleken). */
function vergelijkingen(rij: number[]): number {
  const a = [...rij]
  let v = 0
  for (let i = 1; i < a.length; i++) {
    let j = i
    while (j > 0) {
      v++
      if (a[j - 1] > a[j]) { [a[j - 1], a[j]] = [a[j], a[j - 1]]; j-- } else break
    }
  }
  return v
}
function permutaties(rest: number[], gekozen: number[], uit: (r: number[]) => void) {
  if (rest.length === 0) { uit(gekozen); return }
  for (let i = 0; i < rest.length; i++) {
    permutaties([...rest.slice(0, i), ...rest.slice(i + 1)], [...gekozen, rest[i]], uit)
  }
}

const gevallen = [
  { naam: 'Al gesorteerd', geval: 'Beste geval', rij: Array.from({ length: N }, (_, i) => i + 1) },
  { naam: 'Door elkaar', geval: 'Een gewone rij', rij: [5, 2, 7, 1, 8, 3, 6, 4] },
  { naam: 'Omgekeerd', geval: 'Ergste geval', rij: Array.from({ length: N }, (_, i) => N - i) },
].map(g => ({ ...g, v: vergelijkingen(g.rij) }))
const gemiddeld = computed(() => {
  let totaal = 0
  let aantal = 0
  permutaties(Array.from({ length: N }, (_, i) => i + 1), [], (r) => { totaal += vergelijkingen(r); aantal++ })
  return { gem: totaal / aantal, aantal }
})
const MAX = gevallen[2].v
const komma = (x: number) => x.toFixed(1).replace('.', ',')

const tekst = computed(() => {
  const [best, door, slecht] = gevallen
  switch (stap.value) {
    case 0: return `Dezelfde sorteermethode, drie verschillende rijen van ${N} getallen. Hoeveel werk kost elke rij? Het werk tel je in vergelijkingen.`
    case 1: return `Al gesorteerd: elke kaart kijkt één keer naar zijn buur links, die kleiner is, en blijft liggen. Dat zijn ${best.v} vergelijkingen: het beste geval.`
    case 2: return `Door elkaar: kaarten schuiven een eind naar links. ${door.v} vergelijkingen, ergens tussen het beste en het ergste geval.`
    case 3: return `Omgekeerd: elke kaart zakt helemaal naar voren. ${slecht.v} vergelijkingen: het ergste geval, ${Math.round(slecht.v / best.v)} keer zoveel als het beste.`
    default: return `Gemiddeld over alle ${gemiddeld.value.aantal.toLocaleString('nl-NL')} mogelijke rijen: ${komma(gemiddeld.value.gem)} default: return `Gemiddeld over alle ${gemiddeld.value.aantal.toLocaleString('nl-NL')} mogelijke rijen: ${komma(gemiddeld.value.gem)} vergelijkingen, tussen het beste geval (${best.v}) en het ergste geval (${slecht.v}) in. Dezelfde methode heeft dus een beste, een gemiddeld en een ergste geval: het aantal stappen hangt af van de rij.` Dezelfde methode heeft dus een beste, een gemiddeld en een ergste geval: het aantal stappen hangt af van de rij.`
  }
})
</script>

<template>
  <div class="gv">
    <div class="gv-rijen">
      <section v-for="(g, i) in gevallen" :key="g.naam" class="gv-kol" :class="{ 'is-uit': stap < i + 1 }">
        <h4>{{ g.naam }}</h4>
        <div class="gv-staven" role="img" :aria-label="`Rij: ${g.rij.join(', ')}`">
          <span v-for="(w, j) in g.rij" :key="j" class="gv-staaf" :style="{ height: `${w * 7 + 4}px` }">{{ w }}</span>
        </div>
        <div class="gv-balk"><span :style="{ width: stap >= i + 1 ? `${(g.v / MAX) * 100}%` : '0%' }" /></div>
        <p class="gv-tel">{{ stap >= i + 1 ? g.v : '?' }} <small>vergelijkingen</small></p>
        <p class="gv-geval">{{ g.geval }}</p>
      </section>
    </div>
    <p class="gv-gem" :class="{ 'is-aan': stap >= 4 }">
      {{ stap >= 4 ? `Gemiddeld over alle rijen: ${komma(gemiddeld.gem)}` : ' ' }}
    </p>
    <p class="gv-tekst">{{ tekst }}</p>
  </div>
</template>

<style scoped>
.gv { width: 100%; max-width: 880px; }
.gv-rijen { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.gv-kol { background: rgb(31 29 82 / 0.05); border-radius: 12px; padding: 10px 12px; transition: opacity 300ms ease; }
.gv-kol.is-uit { color: #5F5D84; outline: 2px dashed #5F5D84; outline-offset: -2px; }
.gv-kol.is-uit h4 { color: #5F5D84; }
.gv-kol h4 { margin: 0 0 6px; font-size: 18px; font-weight: 800; }
.gv-staven { display: flex; align-items: flex-end; gap: 3px; height: 66px; }
.gv-staaf { flex: 1; background: #4a4880; color: #fbf7ec; font-size: 12px; font-weight: 700; text-align: center; border-radius: 3px 3px 0 0; overflow: hidden; }
.gv-balk { height: 16px; margin-top: 10px; background: rgb(31 29 82 / 0.1); border-radius: 8px; overflow: hidden; }
.gv-balk span { display: block; height: 100%; background: #f2b705; border-radius: 8px; transition: width 600ms cubic-bezier(0.32, 0.72, 0, 1); }
.gv-tel { margin: 6px 0 0; font-size: 28px; font-weight: 800; font-variant-numeric: tabular-nums; line-height: 1.1; }
.gv-tel small { font-size: 14px; font-weight: 600; }
.gv-geval { margin: 2px 0 0; font-size: 15px; color: #383664; }
.gv-gem { margin: 10px 0 0; font-size: 20px; font-weight: 800; color: #d62828; opacity: 0; transition: opacity 300ms ease; }
.gv-gem.is-aan { opacity: 1; }
.gv-tekst { margin: 6px 0 0; font-size: 20px; line-height: 1.4; min-height: 4.2em; }
@container dia (max-width: 700px) {
  .gv-rijen { grid-template-columns: 1fr; }
  .gv-staaf { font-size: 16px; }
  .gv-tel small, .gv-geval { font-size: 16px; }
  .gv-tekst { font-size: 18px; }
}
@media (prefers-reduced-motion: reduce) { .gv-balk span, .gv-kol, .gv-gem { transition: none; } }
@media (max-width: 640px) { .gv-rijen { grid-template-columns: 1fr; } .gv-tekst { font-size: 17px; } }
</style>
