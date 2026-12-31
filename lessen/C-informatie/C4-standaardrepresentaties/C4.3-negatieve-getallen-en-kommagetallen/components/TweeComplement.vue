<script setup lang="ts">
/**
 * Twee-complement in 8 bits, één klik per denkstap. Het beeld hangt alleen af van het kliknummer.
 *
 * modus "lezen": de plekken zijn -128, 64, 32, 16, 8, 4, 2, 1. Elke klik telt één bit mee.
 *   <TweeComplement modus="lezen" bits="11111101" />      clicks: 8
 * modus "schrijven": het getal -n schrijven. Klik 1 draait alle bits van n om, klik 2 telt er 1 bij,
 * klik 3 leest het resultaat terug.
 *   <TweeComplement modus="schrijven" :getal="5" />       clicks: 3
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  modus: 'lezen' | 'schrijven'
  bits?: string
  getal?: number
  at?: number
}>(), { bits: '11111101', getal: 5, at: 1 })

const PLEKKEN = [-128, 64, 32, 16, 8, 4, 2, 1]
const { $clicks } = useSlideContext()
const max = computed(() => (props.modus === 'lezen' ? 8 : 3))
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), max.value))
const min = (n: number) => (n < 0 ? `-${-n}` : `${n}`)

// lezen
const delen = computed(() => PLEKKEN.map((p, i) => (props.bits[i] === '1' ? p : 0)))
const som = computed(() => delen.value.slice(0, stap.value).reduce((a, b) => a + b, 0))
const termen = computed(() => delen.value.slice(0, stap.value).map((d, i) => (i === 0 ? min(d) : d < 0 ? `- ${-d}` : `+ ${d}`)).join(' '))
const zegLezen = computed(() => {
  const s = stap.value
  if (s === 0) return 'De eerste plek is niet +128 maar -128. De andere plekken zijn zoals bij gewone binaire getallen: 64, 32, 16, 8, 4, 2 en 1.'
  const p = PLEKKEN[s - 1]
  return props.bits[s - 1] === '1' ? `Een 1 bij ${min(p)}: dat telt mee.` : `Een 0 bij ${min(p)}: dat telt niet mee.`
})

// schrijven
const n = computed(() => props.getal)
const bitsN = computed(() => n.value.toString(2).padStart(8, '0'))
const omgedraaid = computed(() => [...bitsN.value].map(b => (b === '1' ? '0' : '1')).join(''))
const plusEen = computed(() => ((256 - n.value) % 256).toString(2).padStart(8, '0'))
const terug = computed(() => {
  const d = [...plusEen.value].map((b, i) => (b === '1' ? PLEKKEN[i] : 0))
  return `${d.filter((_, i) => plusEen.value[i] === '1').map((x, i) => (i === 0 ? min(x) : x < 0 ? `- ${-x}` : `+ ${x}`)).join(' ')} = ${min(d.reduce((a, b) => a + b, 0))}`
})
const regels = computed(() => [
  { naam: `${n.value} gewoon`, bits: bitsN.value, aan: true, verschil: null as string | null },
  { naam: 'alle bits omdraaien', bits: omgedraaid.value, aan: stap.value >= 1, verschil: bitsN.value },
  { naam: 'er 1 bijtellen', bits: plusEen.value, aan: stap.value >= 2, verschil: null },
])
const zegSchrijven = computed(() => [
  `Schrijf ${n.value} gewoon op, met acht bits.`,
  'Draai elke bit om: een 0 wordt een 1 en andersom.',
  'Tel er 1 bij. Dit is -' + n.value + '.',
  'Controle: lees het terug met de plekken -128, 64, 32, ...',
][stap.value])
</script>

<template>
  <div class="tc">
    <template v-if="modus === 'lezen'">
      <div class="tc-rij">
        <div v-for="(p, i) in PLEKKEN" :key="i" class="tc-cel" :class="{ 'is-nu': stap === i + 1, 'is-min': i === 0 }">
          <span class="tc-plek">{{ p }}</span>
          <code class="tc-bit">{{ bits[i] }}</code>
          <span class="tc-bij" :class="{ 'is-aan': stap > i }">{{ bits[i] === '1' ? min(p) : '0' }}</span>
        </div>
      </div>
      <p class="tc-zeg">{{ zegLezen }}</p>
      <p class="tc-som" :class="{ 'is-aan': stap > 0 }"><code>{{ termen }}</code><b v-if="stap === 8" class="tc-uit">= {{ min(som) }}</b></p>
    </template>
    <template v-else>
      <div v-for="(r, i) in regels" :key="i" class="tc-regel" :class="{ 'is-aan': r.aan, 'is-nu': stap === i }">
        <span class="tc-naam">{{ r.naam }}</span>
        <code class="tc-bits">
          <span v-for="(b, j) in r.bits" :key="j" :class="{ 'is-veranderd': r.verschil && r.verschil[j] !== b }">{{ b }}</span>
        </code>
      </div>
      <p class="tc-zeg">{{ zegSchrijven }}</p>
      <p class="tc-som" :class="{ 'is-aan': stap >= 3 }"><code>{{ terug }}</code></p>
    </template>
  </div>
</template>

<style>
.tc { margin-top: 10px; }
.tc-rij { display: flex; gap: 8px; }
.tc-cel { width: 96px; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px 0; border-radius: var(--r-sm); background: var(--c-sage); }
.tc-cel.is-min { box-shadow: inset 0 0 0 3px var(--c-sunflower); }
.tc-cel.is-nu { background: var(--c-sunflower); --c-moss: var(--c-ink); --c-muted: var(--c-ink); }
.tc-plek { font-family: var(--f-mono); font-size: 24px; color: var(--c-forest); font-weight: 700; }
.slidev-layout .tc-bit { font-family: var(--f-mono); font-size: 52px; font-weight: 900; background: none; padding: 0; }
.tc-bij { font-family: var(--f-mono); font-size: 24px; color: var(--c-moss); opacity: 0; min-height: 1.4em; transition: opacity 0.3s ease; }
.tc-bij.is-aan { opacity: 1; }
.slidev-layout p.tc-zeg { font-size: 26px; font-weight: 700; margin: 16px 0 0; min-height: 1.4em; max-width: none; }
.slidev-layout p.tc-som { margin: 10px 0 0; opacity: 0; transition: opacity 0.3s ease; max-width: none; }
.slidev-layout p.tc-som.is-aan { opacity: 1; }
.slidev-layout .tc-som code { font-family: var(--f-mono); font-size: 30px; background: none; padding: 0; }
.tc-uit { font-family: var(--f-mono); font-size: 40px; background: var(--c-sunflower); border-radius: var(--r-sm); padding: 0 14px; margin-left: 14px; }
.tc-regel { display: grid; grid-template-columns: 300px 1fr; align-items: center; height: 70px; opacity: 0; transition: opacity 0.3s ease; }
.tc-regel.is-aan { opacity: 1; }
.tc-naam { font-size: 26px; }
.tc-regel.is-nu .tc-naam { font-weight: 700; }
.slidev-layout .tc-bits { font-family: var(--f-mono); font-size: 48px; font-weight: 900; background: none; padding: 0; letter-spacing: 0.08em; }
.tc-bits span.is-veranderd { background: var(--c-sunflower); border-radius: 4px; }
@container dia (max-width: 700px) {
  .tc-rij { gap: 4px; }
  .tc-cel { width: 50px; flex: none; }
  .tc-plek, .tc-bij { font-size: 16px; }
  .slidev-layout .tc-bit { font-size: 36px; }
  .slidev-layout p.tc-zeg { font-size: 22px; }
  .slidev-layout .tc-som code { font-size: 22px; overflow-wrap: anywhere; }
  .tc-uit { font-size: 28px; padding: 0 8px; margin-left: 8px; }
  .tc-regel { grid-template-columns: 1fr; height: auto; padding: 4px 0; }
  .tc-naam { font-size: 22px; }
  .slidev-layout .tc-bits { font-size: 38px; }
}
</style>
