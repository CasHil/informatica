<script setup lang="ts">
/**
 * Een grammatica en een automaat naast elkaar: elke regel hoort bij een pijl of bij een
 * eindtoestand. Elke klik licht één regel op, met de bijbehorende pijl (of eindtoestand)
 * in de tekening. Het beeld hangt alleen af van het kliknummer.
 *
 *   <GrammaticaAutomaat :regels="[{ tekst: 'S → aA', pijl: 0 }, { tekst: 'A → ε', eind: 'A' }]"
 *                       :automaat="a" />
 *
 * - `pijl`: nummer (vanaf 0) van de overgang in `automaat.overgangen`.
 * - `eind`: naam van de toestand die door een regel met ε een eindtoestand is.
 * - `onthul`: de regels staan er pas vanaf hun klik (voor schrijven en laten zien);
 *   de tekening staat er altijd helemaal. Standaard staan alle regels er meteen en licht
 *   alleen de gekozen regel op.
 * Zet `clicks:` op het aantal regels.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import AutomaatTekening from '../../../../../addon/components/AutomaatTekening.vue'

interface Toestand { naam: string; x: number; y: number; eind?: boolean }
interface Overgang { van: string; naar: string; symbolen: string; buig?: number; lus?: 'boven' | 'onder' }
interface Automaat { begin: string; toestanden: Toestand[]; overgangen: Overgang[]; breed?: number; hoog?: number }
interface Regel { tekst: string; pijl?: number; eind?: string }

const props = withDefaults(defineProps<{
  regels: Regel[]
  automaat: Automaat
  at?: number
  onthul?: boolean
}>(), { at: 1, onthul: false })

const { $clicks } = useSlideContext()
const k = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.regels.length))
const nu = computed(() => (k.value > 0 ? props.regels[k.value - 1] : null))
const actief = computed(() => (nu.value && nu.value.pijl !== undefined ? [nu.value.pijl] : []))
const markeer = computed(() => (nu.value && nu.value.eind ? [nu.value.eind] : []))
</script>

<template>
  <div class="ga">
    <div class="ga-regels">
      <div
        v-for="(r, i) in regels"
        :key="i"
        class="ga-regel"
        :class="{ 'is-nu': k === i + 1, 'is-weg': onthul && k < i + 1 }"
      >{{ r.tekst }}</div>
    </div>
    <AutomaatTekening
      :toestanden="automaat.toestanden"
      :overgangen="automaat.overgangen"
      :begin="automaat.begin"
      :actief="actief"
      :markeer="markeer"
      :breed="automaat.breed ?? 470"
      :hoog="automaat.hoog ?? 215"
    />
  </div>
</template>

<style>
.ga { display: grid; grid-template-columns: 300px 1fr; column-gap: 36px; align-items: center; margin-top: 8px; }
.ga-regels { background: var(--c-track); border-radius: var(--r-sm); padding: 14px 20px; }
.ga-regel {
  font-family: var(--f-mono);
  font-size: 28px;
  line-height: 50px;
  border-radius: 4px;
  padding: 0 8px;
  transition: opacity 0.3s ease, background-color 0.3s ease;
}
.ga-regel.is-nu { background: var(--c-sunflower); }
.ga-regel.is-weg { visibility: hidden; }
@container dia (max-width: 700px) {
  .ga { grid-template-columns: 1fr; row-gap: 12px; }
}
</style>
