<script setup lang="ts">
/**
 * Eerst een sleutelpaar om een sleutel af te spreken, daarna een gedeelde sleutel voor de rest.
 * Een bestand van 1000 stukjes. Rekeneenheden per stukje: sleutelpaar 100, gedeelde sleutel 1 (een
 * voorbeeld van de orde van grootte, zie het lesplan). Eén klik per rij; het beeld hangt alleen af van
 * het kliknummer. Zet `clicks: 3` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(3, $clicks.value ?? 0))
const STUKJES = 1000
const rijen = [
  { naam: 'Alles met een sleutelpaar', som: `${STUKJES} × 100`, werk: STUKJES * 100, noot: 'Veilig, maar veel te traag' },
  { naam: 'Alles met een gedeelde sleutel', som: `${STUKJES} × 1`, werk: STUKJES, noot: 'Snel, maar hoe spreek je de sleutel af?' },
  { naam: 'Samen: hybride', som: `100 + ${STUKJES} × 1`, werk: 100 + STUKJES, noot: 'Een sleutelpaar voor de sleutel, de gedeelde sleutel voor de rest' },
]
const breedte = (w: number) => `${Math.max(1.5, (w / 100000) * 62)}%`
const tekst = (x: number) => (x >= 10000 ? x.toLocaleString('nl-NL').replace(/\./g, '\u00a0') : String(x))
</script>

<template>
  <div class="hy">
    <div class="hy-kop">Een bestand van {{ tekst(STUKJES) }} stukjes. Rekenwerk in eenheden.</div>
    <div v-for="(r, i) in rijen" :key="i" class="hy-rij" :class="{ 'is-uit': klik <= i, 'is-goed': i === 2 }">
      <div class="hy-naam">{{ r.naam }}</div>
      <div class="hy-baan">
        <span class="hy-balk" :style="{ width: breedte(r.werk) }" />
        <span class="hy-getal">{{ tekst(r.werk) }}</span>
        <span class="hy-som">{{ r.som }}</span>
      </div>
      <div class="hy-noot">{{ r.noot }}</div>
    </div>
  </div>
</template>

<style>
.hy { width: 860px; margin-top: 4px; }
.hy-kop { font-size: 20px; color: var(--c-moss); margin-bottom: 8px; }
.hy-rij { margin-bottom: 14px; transition: opacity 0.4s ease; }
.hy-rij.is-uit { opacity: 0; }
.hy-naam { font-size: 24px; font-weight: 700; }
.hy-baan { display: flex; align-items: center; gap: 12px; height: 36px; }
.hy-balk { display: inline-block; height: 26px; background: var(--c-sage); border-radius: 4px; transition: width 0.6s ease; }
.hy-rij.is-goed .hy-balk { background: var(--c-forest); }
.hy-getal { font-size: 28px; font-weight: 900; color: var(--c-forest); }
.hy-som { font-size: 20px; color: var(--c-moss); white-space: nowrap; }
.hy-noot { font-size: 20px; }
@container dia (max-width: 700px) {
  .hy { width: 100%; }
  .hy-baan { flex-wrap: wrap; height: auto; gap: 4px 12px; }
  .hy-balk { flex: none; }
  .hy-som { white-space: normal; }
}
</style>
