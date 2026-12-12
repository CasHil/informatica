<script setup lang="ts">
/**
 * Omrekenen tussen hexadecimaal en decimaal voor getallen van twee tekens (0 tot en met 255),
 * één klik per denkstap. Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 *
 * modus "naarDecimaal": het linkse teken telt 16 keer, het rechtse 1 keer.
 *   <Hexrekenen modus="naarDecimaal" hex="3F" />
 * modus "naarHex": `//` 16 geeft het linkse teken, `%` 16 het rechtse (uit D1.4).
 *   <Hexrekenen modus="naarHex" :getal="200" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  modus: 'naarDecimaal' | 'naarHex'
  hex?: string
  getal?: number
  at?: number
}>(), { hex: '3F', getal: 200, at: 1 })

const SYMBOLEN = '0123456789ABCDEF'
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const links = computed(() => (props.modus === 'naarDecimaal' ? SYMBOLEN.indexOf(props.hex[0]) : Math.floor(props.getal / 16)))
const rechts = computed(() => (props.modus === 'naarDecimaal' ? SYMBOLEN.indexOf(props.hex[1]) : props.getal % 16))
const totaal = computed(() => (props.modus === 'naarDecimaal' ? links.value * 16 + rechts.value : props.getal))
const tekens = computed(() => (props.modus === 'naarDecimaal' ? props.hex : SYMBOLEN[links.value] + SYMBOLEN[rechts.value]))

// De getoonde tekens: bij naarHex pas zichtbaar vanaf klik 3.
const toonTekens = computed(() => props.modus === 'naarDecimaal' || stap.value >= 3)

const regels = computed<string[]>(() => {
  if (props.modus === 'naarDecimaal') {
    return [
      'Het linkercijfer telt zestien keer, het rechtercijfer één keer.',
      `${props.hex[0]} is ${links.value} en ${props.hex[1]} is ${rechts.value}.`,
      `${links.value} × 16 = ${links.value * 16} en ${rechts.value} × 1 = ${rechts.value}.`,
      `${links.value * 16} + ${rechts.value} = ${totaal.value}.`,
    ]
  }
  return [
    `${props.getal} // 16 = ${links.value}: zo vaak past 16 erin.`,
    `${props.getal} % 16 = ${rechts.value}: dat blijft over.`,
    `${links.value} wordt ${SYMBOLEN[links.value]} en ${rechts.value} wordt ${SYMBOLEN[rechts.value]}.`,
    `${props.getal} is ${tekens.value} in hex. Terug: ${links.value} × 16 + ${rechts.value} = ${totaal.value}.`,
  ]
})
</script>

<template>
  <div class="hr">
    <div class="hr-rij">
      <div class="hr-doos">
        <span v-if="toonTekens" class="hr-teken">{{ tekens[0] }}</span>
        <span v-else class="hr-teken is-getal">{{ getal }}</span>
        <span class="hr-plek" :class="{ 'is-aan': modus === 'naarDecimaal' && stap >= 1 }">× 16</span>
      </div>
      <div v-if="toonTekens" class="hr-doos">
        <span class="hr-teken">{{ tekens[1] }}</span>
        <span class="hr-plek" :class="{ 'is-aan': modus === 'naarDecimaal' && stap >= 1 }">× 1</span>
      </div>
      <div class="hr-antwoord" :class="{ 'is-aan': stap >= 4 }">{{ modus === 'naarDecimaal' ? totaal : `${tekens}` }}</div>
    </div>
    <ol class="hr-regels">
      <li v-for="(r, i) in regels" :key="i" :class="{ 'is-aan': stap > i, 'is-nu': stap === i + 1 }">{{ r }}</li>
    </ol>
  </div>
</template>

<style>
.hr { margin-top: 14px; }
.hr-rij { display: flex; align-items: flex-start; gap: 20px; }
.hr-doos { display: flex; flex-direction: column; align-items: center; gap: 6px; }
.hr-teken {
  font-family: var(--f-mono);
  font-size: 72px;
  font-weight: 900;
  min-width: 100px;
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--r-sm);
  background: var(--c-forest);
  color: var(--c-cream);
  padding: 0 12px;
}
.hr-teken.is-getal { background: var(--c-sage); color: var(--c-ink); }
.hr-plek { font-size: 26px; font-weight: 700; color: var(--c-moss); opacity: 0; transition: opacity 0.3s ease; min-height: 1.3em; }
.hr-plek.is-aan { opacity: 1; }
.hr-antwoord {
  margin-left: 20px;
  font-family: var(--f-mono);
  font-size: 72px;
  font-weight: 900;
  height: 100px;
  min-width: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sunflower);
  color: var(--c-ink);
  border-radius: var(--r-sm);
  padding: 0 16px;
  opacity: 0;
  transition: opacity 0.3s ease;
}
.hr-antwoord.is-aan { opacity: 1; }
.slidev-layout ol.hr-regels { list-style: none; padding: 0; margin: 20px 0 0; }
.slidev-layout ol.hr-regels > li {
  padding: 0;
  margin: 0.3em 0;
  font-size: 28px;
  opacity: 0;
  transition: opacity 0.3s ease;
  min-height: 1.4em;
}
.slidev-layout ol.hr-regels > li::marker { content: ''; }
.slidev-layout ol.hr-regels > li.is-aan { opacity: 1; color: #625F55; }
.slidev-layout ol.hr-regels > li.is-nu { opacity: 1; color: var(--c-ink); font-weight: 700; }
@container dia (max-width: 700px) {
  .hr-rij { gap: 10px; flex-wrap: wrap; }
  .hr-teken { font-size: 52px; min-width: 76px; height: 80px; padding: 0 8px; }
  .hr-antwoord { font-size: 52px; margin-left: 4px; min-width: 100px; height: 80px; padding: 0 10px; }
  .hr-plek { font-size: 20px; }
  .slidev-layout ol.hr-regels > li { font-size: 24px; }
}
</style>
