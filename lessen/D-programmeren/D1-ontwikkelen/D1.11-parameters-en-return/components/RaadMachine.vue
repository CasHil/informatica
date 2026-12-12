<script setup lang="ts">
/**
 * Het raadspel met de machine: er gaat een getal in en er komt een getal uit.
 * De klas raadt de regel. Het beeld hangt alleen af van het kliknummer.
 *
 *   <RaadMachine :rijen="[{ in: '3', uit: '6' }, { in: '5', uit: '10' }, { in: '10', uit: '20' }]" />
 *
 * Klik 1 tot en met n-1: telkens één getal erin en eruit. Klik n: het laatste getal gaat erin,
 * de uitkomst is nog een vraagteken (de klas schrijft hem op). Klik n+1: de uitkomst.
 * Met `code` komt er nog een klik bij: de doos gaat open en je ziet de functie.
 * Zet `clicks:` op het aantal rijen plus 1, of plus 2 met `code`.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  rijen: { in: string; uit: string }[]
  code?: string
  at?: number
}>(), { at: 1 })

const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))
const n = computed(() => props.rijen.length)
/** Aantal rijen dat zichtbaar is. */
const zichtbaar = computed(() => Math.min(klik.value, n.value))
/** Is de uitkomst van de laatste rij al onthuld? */
const laatsteBekend = computed(() => klik.value > n.value)
const open = computed(() => !!props.code && klik.value > n.value + 1)
const nu = computed(() => (zichtbaar.value ? props.rijen[zichtbaar.value - 1] : undefined))
function uitkomst(i: number) {
  return i === n.value - 1 && !laatsteBekend.value ? '?' : props.rijen[i].uit
}
const codeRegels = computed(() => (props.code ?? '').split('\n'))
</script>

<template>
  <div class="rm">
    <div class="rm-machine">
      <div class="rm-poort">
        <span class="rm-label">erin</span>
        <span :key="`in-${zichtbaar}`" class="rm-getal" :class="{ 'is-aan': !!nu }">{{ nu?.in ?? '' }}</span>
      </div>
      <span class="rm-pijl">→</span>
      <div class="rm-doos" :class="{ 'is-open': open }">
        <template v-if="open">
          <div v-for="(r, i) in codeRegels" :key="i" class="rm-code">{{ r }}</div>
        </template>
        <span v-else class="rm-vraag">?</span>
      </div>
      <span class="rm-pijl">→</span>
      <div class="rm-poort">
        <span class="rm-label">eruit</span>
        <span
          :key="`uit-${zichtbaar}-${laatsteBekend}`"
          class="rm-getal is-uit"
          :class="{ 'is-aan': !!nu, 'is-vraag': !!nu && uitkomst(zichtbaar - 1) === '?' }"
        >{{ nu ? uitkomst(zichtbaar - 1) : '' }}</span>
      </div>
    </div>
    <table class="rm-tabel">
      <thead><tr><th>erin</th><th>eruit</th></tr></thead>
      <tbody>
        <tr v-for="(r, i) in rijen" :key="i" :class="{ 'is-aan': i < zichtbaar }">
          <td>{{ r.in }}</td>
          <td>{{ i < zichtbaar ? uitkomst(i) : '' }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style>
.rm {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 48px;
  align-items: center;
  margin-top: 26px;
}
.rm-machine { display: flex; align-items: center; gap: 14px; }
.rm-poort { display: flex; flex-direction: column; align-items: center; gap: 6px; }
.rm-label { font-size: 18px; font-weight: 700; color: var(--c-moss); }
.rm-getal {
  font-family: var(--f-mono);
  font-size: 34px;
  font-weight: 700;
  min-width: 84px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--r-sm);
  background: var(--c-sage);
  color: var(--c-ink);
  opacity: 0;
}
.rm-getal.is-aan { opacity: 1; animation: rm-in 0.4s ease; }
.rm-getal.is-uit.is-aan { background: var(--c-sunflower); animation-name: rm-uit; }
.rm-getal.is-uit.is-vraag { background: var(--c-sage); }
@keyframes rm-in { from { opacity: 0; transform: translateX(-30px); } to { opacity: 1; transform: none; } }
@keyframes rm-uit { from { opacity: 0; transform: translateX(-30px); } to { opacity: 1; transform: none; } }
.rm-pijl { font-size: 40px; font-weight: 700; color: var(--c-forest); }
.rm-doos {
  width: 300px;
  height: 190px;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.rm-doos.is-open { align-items: flex-start; padding: 0 22px; }
.rm-vraag { font-size: 110px; font-weight: 900; color: var(--c-sunflower); line-height: 1; }
.rm-code { font-family: var(--f-mono); font-size: 20px; line-height: 1.6; white-space: pre; }
.slidev-layout table.rm-tabel { margin-top: 0; font-size: 26px; }
.rm-tabel td { font-family: var(--f-mono); font-weight: 700; min-width: 70px; height: 34px; }
.rm-tabel tbody tr td { color: transparent; transition: color 0.3s ease; }
.rm-tabel tbody tr.is-aan td { color: var(--c-ink); }

/* Telefoon: machine boven, tabel eronder; de doos wordt smaller. */
@container dia (max-width: 700px) {
  .rm { grid-template-columns: minmax(0, 1fr); gap: 24px; justify-items: center; }
  .rm-machine { gap: 6px; }
  .rm-label { font-size: 16px; }
  .rm-getal { font-size: 28px; min-width: 60px; height: 56px; }
  .rm-pijl { font-size: 28px; }
  .rm-doos { width: 200px; height: 170px; }
  .rm-doos.is-open { padding: 0 12px; }
  .rm-vraag { font-size: 90px; }
  .rm-code { font-size: 16px; }
}
</style>
