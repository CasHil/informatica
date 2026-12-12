<script setup lang="ts">
/**
 * Van pijlen naar een dictionary: links de automaat, rechts de overgangstabel als
 * Python-code. Elke klik zet één toestand erbij: de pijlen die uit die toestand
 * vertrekken lichten op en de bijbehorende regel van de dictionary verschijnt.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <TabelCode :automaat="eindigtOpAbKlein" :tabel="tabelEindigtOpAb" />
 *
 * Zet `clicks:` op het aantal toestanden. De volgorde van de toestanden in de
 * tabel is de volgorde van `automaat.toestanden`. Met `rest` komen na de laatste
 * toestand ook de regels `begin = ...` en `eind = [...]` erbij (één klik extra).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import AutomaatTekening from './AutomaatTekening.vue'

interface Toestand { naam: string; x: number; y: number; eind?: boolean }
interface Overgang { van: string; naar: string; symbolen: string; buig?: number; lus?: 'boven' | 'onder' }
interface Automaat { begin: string; toestanden: Toestand[]; overgangen: Overgang[]; breed?: number; hoog?: number }

const props = withDefaults(defineProps<{
  automaat: Automaat
  tabel: Record<string, Record<string, string>>
  at?: number
  rest?: boolean
  eind?: string[]
}>(), { at: 1, rest: false, eind: () => [] })

const { $clicks } = useSlideContext()
const aantal = computed(() => props.automaat.toestanden.length)
const k = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), aantal.value + (props.rest ? 1 : 0)))
const namen = computed(() => props.automaat.toestanden.map(t => t.naam))
const huidig = computed(() => (k.value > 0 && k.value <= aantal.value ? namen.value[k.value - 1] : null))
const actief = computed(() => props.automaat.overgangen
  .map((o, i) => (o.van === huidig.value ? i : -1)).filter(i => i >= 0))
const regel = (n: string) => Object.entries(props.tabel[n] ?? {})
  .map(([s, t]) => `"${s}": "${t}"`).join(', ')
</script>

<template>
  <div class="tc">
    <AutomaatTekening
      :toestanden="automaat.toestanden"
      :overgangen="automaat.overgangen"
      :begin="automaat.begin"
      :markeer="huidig ? [huidig] : []"
      :actief="actief"
      :breed="automaat.breed ?? 430"
      :hoog="automaat.hoog ?? 235"
    />
    <div class="tc-code" tabindex="0">
      <div class="tc-regel">tabel = &#123;</div>
      <div v-for="(n, i) in namen" :key="n" class="tc-regel tc-rij" :class="{ 'is-aan': k > i, 'is-nu': k === i + 1 }">
        &nbsp;&nbsp;"{{ n }}": &#123;{{ regel(n) }}&#125;,
      </div>
      <div class="tc-regel">&#125;</div>
      <template v-if="rest">
        <div class="tc-regel tc-rij" :class="{ 'is-aan': k > aantal, 'is-nu': k === aantal + 1 }">begin = "{{ automaat.begin }}"</div>
        <div class="tc-regel tc-rij" :class="{ 'is-aan': k > aantal, 'is-nu': k === aantal + 1 }">eind = [{{ eind.map(e => `"${e}"`).join(', ') }}]</div>
      </template>
    </div>
  </div>
</template>

<style>
.tc { display: grid; grid-template-columns: 430px 1fr; column-gap: 28px; align-items: center; margin-top: 10px; }
.tc-code { background: #EDE5D0; border-radius: var(--r-sm); padding: 14px 14px; }
.tc-regel {
  font-family: var(--f-mono);
  font-size: 19px;
  line-height: 33px;
  white-space: pre;
  border-radius: 4px;
}
.tc-rij { color: #625F55; transition: color 0.3s ease, background-color 0.3s ease; }
.tc-rij.is-aan { color: inherit; }
.tc-rij.is-nu { background: var(--c-sunflower); }
@container dia (max-width: 700px) {
  .tc { grid-template-columns: minmax(0, 1fr); row-gap: 12px; }
  .tc-code { overflow-x: auto; }
  .tc-regel { font-size: 16px; line-height: 28px; }
}
</style>
