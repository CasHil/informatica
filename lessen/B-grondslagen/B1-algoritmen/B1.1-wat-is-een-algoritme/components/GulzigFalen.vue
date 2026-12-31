<script setup lang="ts">
/**
 * Een gulzig algoritme kan falen: wisselgeld voor 6 met munten van 1, 3 en 4. Gulzig pakt steeds
 * de grootste munt die nog past (4 + 1 + 1 = drie munten), maar de beste oplossing is 3 + 3 (twee
 * munten). Links bouwt de gulzige kassa het wisselgeld op, rechts staat daarna de beste oplossing,
 * die met uitproberen wordt gevonden. Het beeld hangt alleen af van het kliknummer.
 *
 *   <GulzigFalen />        zet `clicks: 5` op de slide (aantal gulzige munten + 2)
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ munten?: number[]; bedrag?: number; at?: number }>(), {
  munten: () => [1, 3, 4],
  bedrag: 6,
  at: 1,
})
const { $clicks } = useSlideContext()

/** De gulzige keuze: steeds de grootste munt die nog past. */
const gulzig = computed(() => {
  const groot = props.munten.toSorted((a, b) => b - a)
  const uit: number[] = []
  let rest = props.bedrag
  while (rest > 0) {
    const m = groot.find(x => x <= rest)
    if (m === undefined) break
    uit.push(m)
    rest -= m
  }
  return uit
})
/** De beste oplossing: het minste aantal munten, door alle bedragen vanaf 0 uit te rekenen. */
const beste = computed(() => {
  const min: number[] = [0]
  const laatste: number[] = [0]
  for (let b = 1; b <= props.bedrag; b++) {
    min[b] = Infinity
    for (const m of props.munten) {
      if (m <= b && min[b - m] + 1 < min[b]) {
        min[b] = min[b - m] + 1
        laatste[b] = m
      }
    }
  }
  const uit: number[] = []
  for (let b = props.bedrag; b > 0 && min[b] !== Infinity; b -= laatste[b]) uit.push(laatste[b])
  return uit.toSorted((a, b) => b - a)
})

const g = computed(() => gulzig.value.length)
const stappen = computed(() => g.value + 2)
const stap = computed(() => Math.min(stappen.value, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const gepakt = computed(() => gulzig.value.slice(0, Math.min(stap.value, g.value)))
const rest = computed(() => props.bedrag - gepakt.value.reduce((a, b) => a + b, 0))
const toonBeste = computed(() => stap.value >= g.value + 1)
const oordeel = computed(() => stap.value >= g.value + 2)
const lijst = (a: number[]) => a.join(' + ')

const tekst = computed(() => {
  const s = stap.value
  const m = props.munten.join(', ')
  if (s === 0) {
    return `Je kassa heeft munten van ${m} en moet ${props.bedrag} teruggeven met zo min mogelijk munten. Het gulzige plan: pak steeds de grootste munt die nog past.`
  }
  if (s <= g.value) {
    const munt = gulzig.value[s - 1]
    const voor = rest.value + munt
    return `Er moet nog ${voor} terug. De grootste munt die past is ${munt}. Dan blijft er ${rest.value} over${rest.value === 0 ? ': klaar' : ''}.`
  }
  if (s === g.value + 1) {
    return `Maar kijk: ${lijst(beste.value)} = ${props.bedrag} kan ook, met ${beste.value.length} munten. Door alle mogelijkheden uit te proberen vind je de beste oplossing.`
  }
  return gulzig.value.length > beste.value.length
    ? `Gulzig gaf ${g.value} munten, de beste oplossing heeft er ${beste.value.length}. Een gulzig plan kijkt alleen naar het volgende stapje en kan later spijt krijgen, dus het is niet altijd het beste.`
    : `Hier is de gulzige oplossing toevallig ook de beste. Probeer maar een ander bedrag of andere munten: niet altijd gaat het goed.`
})
</script>

<template>
  <div class="gf">
    <div class="gf-kolommen">
      <section class="gf-kol">
        <h4>Gulzig</h4>
        <p class="gf-rest">Nog terug: <b>{{ rest }}</b></p>
        <div class="gf-bak">
          <span v-for="(m, i) in gepakt" :key="i" class="gf-munt" :class="`is-${m}`">{{ m }}</span>
          <span v-if="gepakt.length === 0" class="gf-leeg">nog niets gepakt</span>
        </div>
        <p class="gf-tel">{{ gepakt.length }} {{ gepakt.length === 1 ? 'munt' : 'munten' }}</p>
      </section>
      <section class="gf-kol" :class="{ 'is-uit': !toonBeste }">
        <h4>Beste</h4>
        <p class="gf-rest">Bedrag: <b>{{ bedrag }}</b></p>
        <div class="gf-bak">
          <template v-if="toonBeste">
            <span v-for="(m, i) in beste" :key="i" class="gf-munt is-beste">{{ m }}</span>
          </template>
          <span v-else class="gf-leeg">nog niet bekeken</span>
        </div>
        <p class="gf-tel">{{ toonBeste ? `${beste.length} ${beste.length === 1 ? 'munt' : 'munten'}` : '' }}</p>
      </section>
    </div>
    <p class="gf-oordeel" :class="{ 'is-aan': oordeel }">
      {{ oordeel ? (g > beste.length ? `Gulzig: ${g} munten. Beste: ${beste.length}. Gulzig geeft er meer.` : 'Gulzig en beste zijn gelijk.') : ' ' }}
    </p>
    <p class="gf-tekst">{{ tekst }}</p>
  </div>
</template>

<style scoped>
.gf { width: 100%; max-width: 880px; }
.gf-kolommen { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.gf-kol { background: color-mix(in srgb, var(--c-ink) 5%, transparent); border-radius: 12px; padding: 12px 16px; transition: opacity 300ms ease; }
.gf-kol.is-uit { color: var(--c-muted); outline: 2px dashed var(--c-muted); outline-offset: -2px; }
.gf-kol.is-uit h4, .gf-kol.is-uit .gf-rest, .gf-kol.is-uit .gf-rest b { color: var(--c-muted); }
.gf-kol h4 { margin: 0 0 4px; font-size: 20px; font-weight: 800; }
.gf-rest { margin: 0 0 8px; font-size: 18px; }
.gf-bak { display: flex; flex-wrap: wrap; gap: 8px; min-height: 60px; align-items: center; }
.gf-munt { width: 54px; height: 54px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 22px; font-weight: 800; background: var(--c-sage); color: var(--c-ink); box-shadow: inset 0 0 0 3px color-mix(in srgb, var(--c-ink) 20%, transparent); animation: gf-in 300ms ease; }
.gf-munt.is-4 { background: var(--c-moss); color: var(--c-cream); }
.gf-munt.is-3 { background: var(--c-sunflower); }
.gf-munt.is-beste { background: var(--c-sunflower); box-shadow: 0 0 0 3px var(--c-ink); }
.gf-leeg { font-size: 16px; color: var(--c-body); font-style: italic; }
.gf-tel { margin: 6px 0 0; font-size: 18px; font-weight: 700; min-height: 1.3em; }
.gf-oordeel { margin: 10px 0 0; font-size: 20px; font-weight: 800; color: #d62828; opacity: 0; transition: opacity 300ms ease; }
.gf-oordeel.is-aan { opacity: 1; }
.gf-tekst { margin: 6px 0 0; font-size: 20px; line-height: 1.4; min-height: 4.2em; }
@keyframes gf-in { from { transform: scale(0.5); opacity: 0; } to { transform: scale(1); opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .gf-munt { animation: none; } .gf-kol, .gf-oordeel { transition: none; } }
@media (max-width: 640px) { .gf-kolommen { grid-template-columns: 1fr; } }
</style>
