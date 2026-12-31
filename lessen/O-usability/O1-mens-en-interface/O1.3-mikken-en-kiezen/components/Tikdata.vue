<script setup lang="ts">
/**
 * De docent vult in hoeveel tikken de klas gemiddeld haalde per bord (in tien seconden).
 * De balken groeien mee. "Voorbeeld" laadt voorbeeldwaarden als de klas geen gegevens heeft.
 * Interactief onderdeel; geen kliknummer.
 */
import { computed, ref } from 'vue'

const namen = ['1 breed, dichtbij', '2 smal, dichtbij', '3 breed, ver', '4 smal, ver']
const waarden = ref<(number | null)[]>([null, null, null, null])
const max = computed(() => Math.max(40, ...waarden.value.map(w => w ?? 0)))

function zet(i: number, e: Event) {
  const v = parseFloat((e.target as HTMLInputElement).value)
  waarden.value = waarden.value.map((w, j) => (j === i ? (Number.isFinite(v) ? v : null) : w))
}
function voorbeeld() { waarden.value = [38, 22, 28, 16] }
function wis() { waarden.value = [null, null, null, null] }
</script>

<template>
  <div class="tik">
    <div v-for="(n, i) in namen" :key="i" class="tik-rij">
      <span class="tik-naam">{{ n }}</span>
      <input class="tik-veld" :aria-label="`Tikken per bord: ${n}`" type="number" min="0" max="99" :value="waarden[i] ?? ''" @input="zet(i, $event)" @click.stop @keydown.stop />
      <div class="tik-baan"><div class="tik-balk" :style="{ width: ((waarden[i] ?? 0) / max) * 100 + '%' }" /></div>
    </div>
    <div class="tik-knoppen">
      <button class="les-knop is-stil" @click.stop="voorbeeld()">Voorbeeld</button>
      <button class="les-knop is-stil" @click.stop="wis()">Wis</button>
      <span class="les-bijschrift" style="margin: 0">Tikken in tien seconden, gemiddeld per bord.</span>
    </div>
  </div>
</template>

<style>
.tik { display: flex; flex-direction: column; gap: 14px; }
.tik-rij { display: grid; grid-template-columns: 250px 90px 1fr; gap: 16px; align-items: center; }
.tik-naam { font-size: 24px; font-weight: 700; }
.tik-veld { font: inherit; font-size: 26px; font-weight: 700; width: 90px; padding: 4px 8px; border: 2px solid var(--c-forest); border-radius: 6px; background: #fff; color: var(--c-ink); }
.tik-baan { height: 44px; background: var(--c-track); border-radius: var(--r-sm); }
.tik-balk { height: 44px; background: var(--c-forest); border-radius: var(--r-sm); transition: width 0.5s ease; }
.tik-knoppen { display: flex; gap: 10px; align-items: center; margin-top: 4px; }
@media (prefers-reduced-motion: reduce) { .tik-balk { transition: none; } }
</style>
