<script setup lang="ts">
/**
 * Waarom selection sort bij twee keer zoveel getallen vier keer zoveel werk doet.
 * Elke rij stippen is één ronde, elke stip één vergelijking. Links n = 8 (7 + 6 + … + 1),
 * rechts n = 16 (15 + 14 + … + 1). In de grote driehoek passen twee kleine driehoeken
 * en een vierkant van 8 × 8, en dat vierkant is ruim twee kleine driehoeken.
 * Klik 1: de grote driehoek. Klik 2 en 3: de twee kleine driehoeken erin.
 * Klik 4: het vierkant. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(4, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const stap = 19
const klein = 8
const groot = 16

/** Stippen van een driehoek voor n: rij r (1 tot n − 1) heeft n − r stippen. */
function stippen(n: number) {
  const uit: { r: number; c: number }[] = []
  for (let r = 1; r < n; r++)
    for (let c = 1; c <= n - r; c++) uit.push({ r, c })
  return uit
}
const kleineStippen = stippen(klein)
const groteStippen = stippen(groot)

function deel(r: number, c: number) {
  if (r > klein) return 'onder'
  if (c > klein) return 'rechts'
  return 'vierkant'
}
function kleur(r: number, c: number) {
  const d = deel(r, c)
  if (d === 'onder' && klik.value >= 2) return 'is-driehoek'
  if (d === 'rechts' && klik.value >= 3) return 'is-driehoek'
  if (d === 'vierkant' && klik.value >= 4) return 'is-vierkant'
  return ''
}

const tekst = computed(() => [
  'n = 8: 7 + 6 + … + 1 = 28 vergelijkingen. Eén stip is één vergelijking, één rij is één ronde.',
  'n = 16: 15 + 14 + … + 1 = 120. Twee keer zo breed en twee keer zo hoog.',
  'Onderin zit precies de driehoek van n = 8: 28 stippen.',
  'Rechtsboven nog een: weer 28.',
  'Het vierkant: 8 × 8 = 64, ruim twee driehoeken. Samen 28 + 28 + 64 = 120: ongeveer vier keer 28.',
][klik.value])
</script>

<template>
  <div class="dh">
    <div class="dh-vakken">
      <div class="dh-vak is-klein">
        <svg :width="(groot - 1) * stap" :height="(groot - 1) * stap" :viewBox="`0 0 ${(groot - 1) * stap} ${(groot - 1) * stap}`">
          <circle
            v-for="(s, k) in kleineStippen" :key="k"
            :cx="(s.c - 0.5) * stap" :cy="(s.r - 0.5) * stap" r="7"
            class="dh-stip is-driehoek"
          />
        </svg>
        <p class="dh-label">n = 8: <strong>28</strong></p>
      </div>
      <div class="dh-vak" :class="{ 'is-uit': klik < 1 }">
        <svg :width="(groot - 1) * stap" :height="(groot - 1) * stap" :viewBox="`0 0 ${(groot - 1) * stap} ${(groot - 1) * stap}`">
          <circle
            v-for="(s, k) in groteStippen" :key="k"
            :cx="(s.c - 0.5) * stap" :cy="(s.r - 0.5) * stap" r="7"
            class="dh-stip" :class="kleur(s.r, s.c)"
          />
        </svg>
        <p class="dh-label">n = 16: <strong>120</strong></p>
      </div>
    </div>
    <p class="dh-tekst">{{ tekst }}</p>
  </div>
</template>

<style>
.dh { margin-top: 2px; }
.dh-vakken { display: flex; gap: 70px; align-items: flex-end; }
.dh-vak { display: flex; flex-direction: column; transition: opacity 0.4s ease; }
.dh-vak.is-uit { opacity: 0; }
.dh-stip { fill: var(--c-sage); transition: fill 0.4s ease; }
.dh-stip.is-driehoek { fill: var(--c-forest); }
.dh-stip.is-vierkant { fill: var(--c-sunflower); }
.slidev-layout p.dh-label { font-size: var(--t-body); margin: 6px 0 0; }
.slidev-layout p.dh-tekst { font-size: var(--t-body); margin: 10px 0 0; min-height: 2.7em; max-width: 848px; }
@container dia (max-width: 700px) {
  .dh-vakken { gap: 20px; }
  .dh-vak { min-width: 0; flex: 15 1 0; }
  .dh-vak.is-klein { flex: 7 1 0; }
  .dh-vak svg { width: 100%; height: auto; }
}
</style>
