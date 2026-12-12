<script setup lang="ts">
/**
 * Een actie door de drie lagen: de vraag gaat naar beneden, het antwoord komt terug omhoog.
 * Eén klik per stap. Het beeld hangt alleen af van het kliknummer, dus terug klikken en
 * direct naar de slide springen werkt. Zet `clicks: 6` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })

type Laag = 0 | 1 | 2 // 0 = toepassing (boven), 1 = logisch, 2 = fysiek (onder)
interface Stap {
  /** Laag waar het nu gebeurt. */
  laag: Laag
  /** Pijl tussen twee lagen: 'omlaag' of 'omhoog', en tussen welke (0 = boven/midden, 1 = midden/onder). */
  pijl?: { richting: 'omlaag' | 'omhoog'; rij: 0 | 1 }
  /** Tekst per laag die op dit moment zichtbaar is. */
  tekst: [string | null, string | null, string | null]
}

const stappen: Stap[] = [
  { laag: 0, tekst: ['Jij typt een werkstuk in Word.', null, null] },
  { laag: 0, tekst: ['Jij klikt op Opslaan.', null, null] },
  { laag: 1, pijl: { richting: 'omlaag', rij: 0 }, tekst: ['Word vraagt: bewaar dit bestand.', 'Het besturingssysteem krijgt de vraag.', null] },
  { laag: 2, pijl: { richting: 'omlaag', rij: 1 }, tekst: ['Word vraagt: bewaar dit bestand.', 'Het besturingssysteem stuurt de opslagchip aan.', 'De opslagchip krijgt de bits.'] },
  { laag: 2, tekst: ['Word vraagt: bewaar dit bestand.', 'Het besturingssysteem stuurt de opslagchip aan.', 'De opslagchip schrijft de bits.'] },
  { laag: 1, pijl: { richting: 'omhoog', rij: 1 }, tekst: ['Word vraagt: bewaar dit bestand.', 'Het besturingssysteem meldt: gelukt.', 'De bits staan erin.'] },
  { laag: 0, pijl: { richting: 'omhoog', rij: 0 }, tekst: ['Word laat zien: opgeslagen.', 'Het besturingssysteem meldt: gelukt.', null] },
]

const { $clicks } = useSlideContext()
const n = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), stappen.length - 1))
const nu = computed(() => stappen[n.value])
const LAGEN = ['toepassingslaag', 'logische laag', 'fysieke laag']
</script>

<template>
  <div class="lr">
    <template v-for="l in [0, 1, 2]" :key="l">
      <div class="lr-laag" :class="{ 'is-nu': nu.laag === l, 'is-gevuld': nu.tekst[l] }">
        <b>{{ LAGEN[l] }}</b>
        <span class="lr-tekst">{{ nu.tekst[l] ?? '' }}&nbsp;</span>
      </div>
      <div v-if="l < 2" class="lr-pijlrij">
        <span
          class="lr-pijl"
          :class="[nu.pijl && nu.pijl.rij === l ? `is-${nu.pijl.richting}` : 'is-uit']"
        />
      </div>
    </template>
  </div>
</template>

<style>
.lr { width: 848px; margin-top: 6px; }
.lr-laag {
  box-sizing: border-box;
  height: 76px;
  border-radius: var(--r-sm);
  background: var(--c-sage);
  padding: 8px 16px;
  display: grid;
  grid-template-columns: 200px 1fr;
  align-items: center;
  column-gap: 12px;
  transition: background-color 0.4s ease, color 0.4s ease;
}
.lr-laag b { font-size: 22px; font-weight: 700; color: var(--c-forest); white-space: nowrap; }
.lr-tekst { font-size: 22px; font-weight: 300; color: var(--c-ink); }
.lr-laag.is-nu { background: var(--c-forest); }
.lr-laag.is-nu b, .lr-laag.is-nu .lr-tekst { color: var(--c-cream); }
.lr-pijlrij { height: 34px; display: flex; justify-content: center; align-items: center; }
.lr-pijl {
  width: 0;
  height: 0;
  border-left: 14px solid transparent;
  border-right: 14px solid transparent;
  transition: opacity 0.3s ease;
}
.lr-pijl.is-uit { opacity: 0; border-top: 20px solid var(--c-moss); }
.lr-pijl.is-omlaag { opacity: 1; border-top: 20px solid var(--c-moss); }
.lr-pijl.is-omhoog { opacity: 1; border-bottom: 20px solid var(--c-moss); }
@container dia (max-width: 700px) {
  .lr { width: 100%; }
  .lr-laag { grid-template-columns: 1fr; height: 96px; row-gap: 2px; align-content: center; padding: 6px 14px; }
  .lr-laag b, .lr-tekst { font-size: 20px; }
  .lr-tekst { line-height: 1.15; }
}
</style>
