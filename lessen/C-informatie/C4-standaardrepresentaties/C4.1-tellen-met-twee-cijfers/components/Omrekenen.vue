<script setup lang="ts">
/**
 * Omrekenen tussen binair en decimaal met de kaarten, één klik per denkstap.
 * Het beeld hangt alleen af van het kliknummer.
 *
 * modus "lezen": je krijgt een bitreeks (`bits`), elke klik telt één kaart mee van links naar rechts.
 *   <Omrekenen modus="lezen" bits="1011" />            clicks: 4
 * modus "schrijven": je krijgt een getal (`getal`) en `aantal` kaarten; elke klik beslist over één
 * kaart: past die in wat er nog over is? Dan gaat hij open en gaat zijn waarde van de rest af.
 *   <Omrekenen modus="schrijven" :getal="13" :aantal="4" />   clicks: 4
 * Zet `clicks:` op de slide gelijk aan het aantal kaarten.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import KaartRij from './KaartRij.vue'

const props = withDefaults(defineProps<{
  modus: 'lezen' | 'schrijven'
  bits?: string
  getal?: number
  aantal?: number
  at?: number
}>(), { bits: '1011', getal: 13, aantal: 4, at: 1 })

const { $clicks } = useSlideContext()
const n = computed(() => (props.modus === 'lezen' ? props.bits.length : props.aantal))
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), n.value))
const waarden = computed(() => Array.from({ length: n.value }, (_, i) => 2 ** (n.value - 1 - i)))

interface Rij { open: boolean; bit: string | null; onder: string | null; rest: number }

const rijen = computed<Rij[]>(() => {
  const uit: Rij[] = []
  if (props.modus === 'lezen') {
    let som = 0
    waarden.value.forEach((w, i) => {
      const aan = props.bits[i] === '1'
      const klaar = i < stap.value
      if (klaar && aan) som += w
      uit.push({ open: aan, bit: props.bits[i], onder: klaar ? (aan ? `+${w}` : '+0') : null, rest: som })
    })
  }
  else {
    let rest = props.getal
    waarden.value.forEach((w, i) => {
      const klaar = i < stap.value
      const past = rest >= w
      if (klaar && past) rest -= w
      uit.push({ open: klaar && past, bit: klaar ? (past ? '1' : '0') : null, onder: klaar ? (past ? 'ja' : 'nee') : null, rest })
    })
  }
  return uit
})

const markeer = computed(() => (stap.value >= 1 && stap.value <= n.value ? stap.value - 1 : null))
const rest = computed(() => (stap.value === 0 ? props.getal : rijen.value[stap.value - 1].rest))
const som = computed(() => (stap.value === 0 ? 0 : rijen.value[stap.value - 1].rest))

const sommen = computed(() => {
  if (props.modus !== 'lezen') return ''
  const delen = waarden.value.slice(0, stap.value).map((w, i) => (props.bits[i] === '1' ? String(w) : '0'))
  return delen.join(' + ')
})

const zeg = computed(() => {
  const s = stap.value
  if (props.modus === 'lezen') {
    if (s === 0) return `Open kaart is 1, dichte kaart is 0. Welke kaarten tellen mee?`
    const w = waarden.value[s - 1]
    return props.bits[s - 1] === '1' ? `De kaart met ${w} is open: ${w} telt mee.` : `De kaart met ${w} is dicht: die telt niet mee.`
  }
  if (s === 0) return `Zet ${props.getal} om. Alle kaarten liggen dicht. Er moet nog ${props.getal} bij.`
  const w = waarden.value[s - 1]
  const voor = s === 1 ? props.getal : rijen.value[s - 2].rest
  return rijen.value[s - 1].open
    ? `Past ${w} in ${voor}? Ja. Open. ${voor} min ${w} is ${voor - w}.`
    : `Past ${w} in ${voor}? Nee. Dicht. Er moet nog steeds ${voor} bij.`
})
const klaar = computed(() => stap.value === n.value)
const reeks = computed(() => rijen.value.map(r => r.bit ?? '').join(''))
</script>

<template>
  <div class="om">
    <KaartRij
      :waarden="waarden"
      :open="rijen.map(r => r.open)"
      :bits="rijen.map(r => (modus === 'lezen' ? r.bit : r.bit))"
      :onder="rijen.map(r => r.onder)"
      :markeer="markeer"
      :klein="n > 5"
      :stippen="n <= 5"
    />
    <p class="om-zeg">{{ zeg }}</p>
    <div class="om-uit">
      <template v-if="modus === 'lezen'">
        <code class="om-som">{{ sommen || '…' }}</code>
        <span class="om-is" :class="{ 'is-aan': klaar }">= {{ som }}</span>
      </template>
      <template v-else>
        <span class="om-rest">Nog erbij: <b>{{ rest }}</b></span>
        <span class="om-is" :class="{ 'is-aan': klaar }">{{ getal }} = {{ reeks }}</span>
      </template>
    </div>
  </div>
</template>

<style>
.om { margin-top: 10px; }
.slidev-layout p.om-zeg { font-size: 26px; font-weight: 700; margin: 14px 0 0; min-height: 1.5em; max-width: none; }
.om-uit { display: flex; align-items: baseline; gap: 24px; margin-top: 10px; min-height: 56px; }
.slidev-layout .om-som { font-family: var(--f-mono); font-size: 34px; font-weight: 700; background: none; padding: 0; }
.om-rest { font-size: 28px; }
.om-rest b { font-family: var(--f-mono); font-size: 36px; }
.om-is {
  font-family: var(--f-mono);
  font-size: 36px;
  font-weight: 900;
  color: var(--c-forest);
  background: var(--c-sunflower);
  border-radius: var(--r-sm);
  padding: 0 14px;
  opacity: 0;
  transition: opacity 0.3s ease;
}
.om-is.is-aan { opacity: 1; }
@container dia (max-width: 700px) { .om-uit { flex-wrap: wrap; gap: 8px 16px; } .slidev-layout .om-som { font-size: 24px; overflow-wrap: anywhere; } .om-is { font-size: 28px; } }
</style>
