<script setup lang="ts">
/**
 * De feitenlijst als kaarten. Elke klik markeert een groep kaarten (bijvoorbeeld de feiten
 * die je nodig hebt voor een antwoord). Het beeld hangt alleen af van het kliknummer.
 *
 *   <FeitenKaarten :markeer="[[0], [0, 1]]" />
 *
 * `markeer[k - 1]` is de lijst met indexen die bij klik k oplicht. Zonder `markeer` staat het stil.
 * Zet `clicks:` op de slide gelijk aan het aantal groepen in `markeer`.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  /** Standaard: de stamboom van de les (acht feiten). */
  feiten?: string[][]
  markeer?: number[][]
  at?: number
}>(), { markeer: () => [], at: 1, feiten: () => [
    ['ouder', 'sam', 'noor'],
    ['ouder', 'sam', 'yara'],
    ['ouder', 'noor', 'daan'],
    ['ouder', 'noor', 'fenna'],
    ['ouder', 'yara', 'mees'],
    ['vrouw', 'noor'],
    ['vrouw', 'yara'],
    ['vrouw', 'fenna'],
  ] })

const { $clicks } = useSlideContext()
const k = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.markeer.length))
const lichtOp = computed(() => (k.value > 0 ? props.markeer[k.value - 1] : []))
const tekst = (rij: string[]) => `${rij[0]}(${rij.slice(1).join(', ')})`
</script>

<template>
  <div class="fk">
    <div
      v-for="(feit, i) in feiten"
      :key="i"
      class="fk-kaart"
      :class="{ 'is-op': lichtOp.includes(i), 'is-uit': k > 0 && !lichtOp.includes(i) }"
    >{{ tekst(feit) }}</div>
  </div>
</template>

<style>
.fk { display: grid; grid-template-columns: repeat(2, 330px); gap: 10px 16px; margin-top: 14px; }
.fk-kaart {
  font-family: var(--f-mono); font-size: 24px; line-height: 1; padding: 12px 16px;
  border-radius: var(--r-sm); background: #F3EDDD; border-left: 6px solid var(--c-sage);
  transition: background-color 0.3s ease, opacity 0.3s ease;
}
.fk-kaart.is-op { background: var(--c-sunflower); border-left-color: var(--c-forest); font-weight: 700; }
.fk-kaart.is-uit { color: #5f5d84; border-left-style: dashed; border-left-color: #5f5d84; }
@container dia (max-width: 700px) {
  .fk { grid-template-columns: minmax(0, 1fr); gap: 8px; margin-top: 8px; }
  .fk-kaart { font-size: 22px; padding: 10px 12px; overflow-wrap: anywhere; }
}
</style>
