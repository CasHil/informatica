<script setup lang="ts">
/**
 * Drie balken (geheim, kloppend, bereikbaar) voor één systeem. Elke klik past een
 * maatregel toe: de balken schuiven, en wat omhoog of omlaag gaat kleurt mee.
 * Het beeld hangt alleen af van het kliknummer ($clicks). Zet `clicks:` op de slide
 * gelijk aan het aantal maatregelen. Stand 0 is de begintoestand.
 * De niveaus (0 tot 5) zijn een schatting om de afweging te laten zien, geen meting.
 *
 *   <Afweging :stappen="[{ naam: 'Begin', v: 2, i: 3, b: 5 }, { naam: 'Maatregel', v: 4, i: 3, b: 3 }]" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Stand { naam: string; v: number; i: number; b: number }

const props = withDefaults(defineProps<{ stappen: Stand[]; at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const nu = computed(() => Math.min(props.stappen.length - 1, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const stand = computed(() => props.stappen[nu.value])
const vorig = computed(() => props.stappen[Math.max(0, nu.value - 1)])

const rijen = computed(() => [
  { naam: 'Geheim', sleutel: 'v' as const },
  { naam: 'Kloppend', sleutel: 'i' as const },
  { naam: 'Bereikbaar', sleutel: 'b' as const },
].map((r) => {
  const w = stand.value[r.sleutel]
  const d = nu.value === 0 ? 0 : w - vorig.value[r.sleutel]
  return { ...r, w, d }
}))
</script>

<template>
  <div class="aw">
    <p class="aw-naam">{{ stand.naam }}</p>
    <div v-for="r in rijen" :key="r.sleutel" class="aw-rij">
      <span class="aw-label">{{ r.naam }}</span>
      <span class="aw-spoor">
        <span class="aw-balk" :class="{ 'is-wijzig': r.d !== 0 }" :style="{ width: `${r.w * 20}%` }" />
      </span>
      <span class="aw-pijl">{{ r.d > 0 ? 'omhoog' : r.d < 0 ? 'omlaag' : '' }}</span>
    </div>
  </div>
</template>

<style>
.aw { margin-top: 12px; }
.aw-naam { font-size: 28px; font-weight: 700; min-height: 2.6em; margin-bottom: 14px; }
.aw-rij { display: grid; grid-template-columns: 190px 1fr 130px; align-items: center; gap: 16px; margin: 16px 0; }
.aw-label { font-size: 26px; font-weight: 700; }
.aw-spoor { height: 40px; background: var(--c-sage); border-radius: var(--r-sm); overflow: hidden; display: block; }
.aw-balk { display: block; height: 100%; background: var(--c-forest); transition: width 0.5s ease, background-color 0.4s ease; }
.aw-balk.is-wijzig { background: var(--c-sunflower); }
.aw-pijl { font-size: 24px; font-weight: 700; color: var(--c-moss); }
</style>
