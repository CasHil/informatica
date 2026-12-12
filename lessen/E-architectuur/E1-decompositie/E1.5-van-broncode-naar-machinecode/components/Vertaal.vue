<script setup lang="ts">
/**
 * Twee vertalers naast elkaar op één tijdlijn: de tolk (interpreter) vertaalt en voert regel voor regel uit,
 * de vertaler vooraf (compiler) vertaalt eerst alles. Eén klik is één tijdstap; in elke baan komt per klik één blok bij.
 * Het beeld hangt alleen af van het kliknummer, dus terugstappen en springen werkt.
 *
 * `variant="fout"`: een vergeten haakje in regel 3. Zet `clicks: 5` op de slide.
 * `variant="tweemaal"`: een programma van drie regels dat twee keer draait. Zet `clicks: 12` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Soort = 'vertaal' | 'voer' | 'fout'
interface Blok { soort: Soort; regel: number }

const props = withDefaults(defineProps<{ variant?: 'fout' | 'tweemaal'; at?: number; namen?: boolean }>(), { variant: 'fout', at: 1, namen: false })

const v = (regel: number): Blok => ({ soort: 'vertaal', regel })
const u = (regel: number): Blok => ({ soort: 'voer', regel })
const f = (regel: number): Blok => ({ soort: 'fout', regel })

const banen = computed(() => {
  if (props.variant === 'fout') {
    return {
      tolk: [v(1), u(1), v(2), u(2), f(3)],
      vooraf: [v(1), v(2), f(3)],
    }
  }
  return {
    tolk: [v(1), u(1), v(2), u(2), v(3), u(3), v(1), u(1), v(2), u(2), v(3), u(3)],
    vooraf: [v(1), v(2), v(3), u(1), u(2), u(3), u(1), u(2), u(3)],
  }
})
const kolommen = computed(() => (props.variant === 'fout' ? 5 : 12))

const { $clicks } = useSlideContext()
const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))
const zichtbaar = (baan: Blok[]) => baan.slice(0, stap.value)
const aantal = (baan: Blok[], soort: Soort) => zichtbaar(baan).filter(b => b.soort === soort).length
const klaar = (baan: Blok[]) => stap.value >= baan.length

const meldingTolk = computed(() => {
  if (!klaar(banen.value.tolk)) return ''
  return props.variant === 'fout'
    ? 'Fout in regel 3. Regel 1 en 2 waren al uitgevoerd.'
    : 'Klaar na 12 tijdstappen. 6 keer vertaald.'
})
const meldingVooraf = computed(() => {
  if (!klaar(banen.value.vooraf)) return ''
  return props.variant === 'fout'
    ? 'Fout in regel 3. Er is nog niets uitgevoerd.'
    : 'Klaar na 9 tijdstappen. 3 keer vertaald.'
})
const label = (b: Blok) => (b.soort === 'fout' ? '✗ 3' : String(b.regel))
</script>

<template>
  <div class="vt">
    <div class="vt-legenda">
      <span class="vt-blok is-vertaal">1</span> vertalen van regel 1
      <span class="vt-blok is-voer">1</span> uitvoeren van regel 1
    </div>
    <div v-for="(naam, k) in [['tolk', props.namen ? 'Interpreter' : 'Ronde 1: per regel vertalen en uitvoeren'], ['vooraf', props.namen ? 'Compiler' : 'Ronde 2: eerst alles vertalen']]" :key="k" class="vt-baan">
      <div class="vt-naam">{{ naam[1] }}</div>
      <div class="vt-rij" :style="{ gridTemplateColumns: `repeat(${kolommen}, 66px)`, '--kol': kolommen }">
        <span
          v-for="(b, i) in banen[naam[0] as 'tolk' | 'vooraf']"
          :key="i"
          class="vt-blok"
          :class="[`is-${b.soort}`, { 'is-aan': i < stap }]"
        >{{ label(b) }}</span>
      </div>
      <p class="vt-melding">{{ naam[0] === 'tolk' ? meldingTolk : meldingVooraf }}</p>
    </div>
    <p class="les-bijschrift vt-teller">
      Vertaald: {{ props.namen ? 'interpreter' : 'ronde 1' }} {{ aantal(banen.tolk, 'vertaal') + aantal(banen.tolk, 'fout') }}, {{ props.namen ? 'compiler' : 'ronde 2' }} {{ aantal(banen.vooraf, 'vertaal') + aantal(banen.vooraf, 'fout') }}.
      Uitgevoerd: {{ props.namen ? 'interpreter' : 'ronde 1' }} {{ aantal(banen.tolk, 'voer') }}, {{ props.namen ? 'compiler' : 'ronde 2' }} {{ aantal(banen.vooraf, 'voer') }}.
    </p>
  </div>
</template>

<style>
.vt { margin-top: 8px; max-width: 880px; }
.vt-legenda { font-size: 18px; color: var(--c-moss); display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
.vt-legenda .vt-blok { opacity: 1; width: 34px; height: 30px; font-size: 16px; margin-left: 10px; }
.vt-baan { margin-bottom: 8px; }
.vt-naam { font-size: 22px; font-weight: 900; color: var(--c-forest); margin-bottom: 4px; }
.vt-rij { display: grid; gap: 4px; min-height: 48px; }
.vt-blok {
  display: flex; align-items: center; justify-content: center; height: 48px; border-radius: var(--r-sm);
  font-size: 22px; font-weight: 700; opacity: 0.12; transition: opacity 0.3s ease;
  font-variant-numeric: tabular-nums;
}
.vt-blok.is-aan { opacity: 1; }
.vt-blok.is-vertaal { background: var(--c-sage); color: var(--c-ink); }
.vt-blok.is-voer { background: var(--c-forest); color: var(--c-cream); }
.vt-blok.is-fout { background: var(--c-sunflower); color: var(--c-ink); }
.vt-baan .vt-blok:not(.is-aan) { background: var(--c-sage); color: transparent; }
.slidev-layout p.vt-melding { font-size: 22px; font-weight: 700; color: var(--c-forest); min-height: 1.5em; margin: 6px 0 0; }
.slidev-layout p.vt-teller { margin-top: 10px; }
@container dia (max-width: 700px) {
  .vt { max-width: 100%; }
  .vt-legenda { flex-wrap: wrap; row-gap: 6px; }
  .vt-rij { grid-template-columns: repeat(var(--kol), minmax(0, 1fr)) !important; gap: 3px; }
  .vt-blok { font-size: 16px; }
  .vt-legenda .vt-blok { margin-left: 0; }
  .vt-naam { font-size: 20px; }
  .slidev-layout p.vt-melding { font-size: 20px; }
}
</style>
