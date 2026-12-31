<script setup lang="ts">
/**
 * Twee apps die beide 4 sterren geven in de eerste 12 tikken.
 * A (Dagster) geeft een ster bij tik 3, 6, 9 en 12: te voorspellen.
 * B (Verras) geeft een ster bij tik 2, 3, 9 en 11: niet te voorspellen.
 * Na tik 12 stopt het geven in allebei. Elke klik is één tik (klik 1 tot 20).
 * Daaronder staat hoeveel tikken achter elkaar zonder ster, en vanaf tik 13 of de
 * stilte langer is dan ooit eerder: dan weet je dat de sterren gestopt zijn.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 20` op de slide.
 *
 * <Tikken />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()

const TIKKEN = 20
const LAATSTE_STER = 12
const apps = [
  { naam: 'A: Dagster', sterren: [3, 6, 9, 12] },
  { naam: 'B: Verras', sterren: [2, 3, 9, 11] },
]

const stap = computed(() => Math.min(TIKKEN, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

/** Langste stilte (tikken achter elkaar zonder ster) in de eerste 12 tikken. */
function langsteStilte(sterren: number[]) {
  let best = 0
  let nu = 0
  for (let t = 1; t <= LAATSTE_STER; t++) {
    if (sterren.includes(t)) nu = 0
    else { nu++; best = Math.max(best, nu) }
  }
  return best
}

const rijen = computed(() => apps.map((a) => {
  const cellen = Array.from({ length: TIKKEN }, (_, i) => {
    const t = i + 1
    if (t > stap.value) return 'nog'
    return a.sterren.includes(t) ? 'ster' : 'leeg'
  })
  let stilte = 0
  for (let t = stap.value; t >= 1 && !a.sterren.includes(t); t--) stilte++
  const m = langsteStilte(a.sterren)
  const voorbij = stap.value > LAATSTE_STER && stilte > m
  return { naam: a.naam, cellen, stilte, m, voorbij }
}))
const nuTik = computed(() => stap.value)
</script>

<template>
  <div class="tk">
    <div v-for="r in rijen" :key="r.naam" class="tk-app">
      <div class="tk-naam">{{ r.naam }}</div>
      <div class="tk-rij">
        <span v-for="(c, i) in r.cellen" :key="i" class="tk-bol" :class="`is-${c}`" />
      </div>
      <div class="tk-status" :class="{ 'is-voorbij': r.voorbij }">
        <template v-if="nuTik === 0">Nog niet getikt.</template>
        <template v-else-if="r.voorbij">Stilte {{ r.stilte }}: langer dan ooit eerder ({{ r.m }}). De sterren zijn gestopt.</template>
        <template v-else-if="nuTik > 12">Stilte {{ r.stilte }}. Langste stilte eerder: {{ r.m }}. Misschien komt er nog een ster.</template>
        <template v-else>Tikken zonder ster achter elkaar: {{ r.stilte }}</template>
      </div>
    </div>
    <p class="tk-bijschrift">Elk bolletje is een tik. Blauw is een ster. Tik {{ nuTik }} van {{ 20 }}.</p>
  </div>
</template>

<style>
.tk { margin-top: 8px; }
.tk-app { margin-bottom: 18px; }
.tk-naam { font-size: 24px; font-weight: 700; color: var(--c-forest); }
.tk-rij { display: flex; gap: 8px; margin-top: 6px; }
.tk-bol {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 3px solid var(--c-sage);
  box-sizing: border-box;
  transition: background-color 0.25s ease, border-color 0.25s ease, opacity 0.25s ease;
}
.tk-bol.is-nog { opacity: 0.35; }
.tk-bol.is-leeg { border-color: var(--c-moss); }
.tk-bol.is-ster { background: var(--c-sunflower); border-color: var(--c-sunflower); }
.tk-status { font-size: 21px; margin-top: 6px; color: var(--c-ink); min-height: 1.3em; }
.tk-status.is-voorbij { font-weight: 700; color: var(--c-forest); background: color-mix(in srgb, var(--c-sunflower) 30%, transparent); display: inline-block; padding: 0 8px; border-radius: 6px; }
.slidev-layout p.tk-bijschrift { font-size: 20px; color: var(--c-moss); margin-top: 4px; }
</style>
