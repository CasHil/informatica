<script setup lang="ts">
/**
 * Tien punten per systeem verdelen over geheim, kloppend en bereikbaar.
 * De docent voert met + en - de verdeling in die de klas het vaakst koos.
 * Interactief (niet aan het kliknummer gebonden): bedien hem in het venster dat de klas ziet.
 */
import { reactive } from 'vue'

const systemen = [
  'Dossier op de spoedeisende hulp',
  'Weer-app',
  'Saldo in een bank-app',
  'Rooster op de schoolsite',
]
const eig = ['Geheim', 'Kloppend', 'Bereikbaar']
const w = reactive(systemen.map(() => [0, 0, 0]))

const som = (i: number) => w[i].reduce((a, b) => a + b, 0)
function stap(i: number, j: number, d: number) {
  const nieuw = w[i][j] + d
  if (nieuw < 0 || som(i) + d > 10) return
  w[i][j] = nieuw
}
</script>

<template>
  <div class="pt">
    <div class="pt-kop">
      <span />
      <span v-for="e in eig" :key="e">{{ e }}</span>
      <span class="pt-som">Samen</span>
    </div>
    <div v-for="(s, i) in systemen" :key="s" class="pt-rij">
      <span class="pt-naam">{{ s }}</span>
      <span v-for="(e, j) in eig" :key="e" class="pt-cel">
        <span class="pt-enaam">{{ e }}</span>
        <button class="les-knop is-stil" @click.stop="stap(i, j, -1)">-</button>
        <span class="pt-spoor"><span class="pt-balk" :style="{ width: `${w[i][j] * 10}%` }" /></span>
        <b>{{ w[i][j] }}</b>
        <button class="les-knop is-stil" @click.stop="stap(i, j, 1)">+</button>
      </span>
      <span class="pt-som" :class="{ 'is-vol': som(i) === 10 }">{{ som(i) }} van 10</span>
    </div>
  </div>
</template>

<style>
.pt { margin-top: 10px; font-size: 20px; }
.pt-kop, .pt-rij { display: grid; grid-template-columns: 200px repeat(3, 1fr) 90px; gap: 10px; align-items: center; }
.pt-kop { font-weight: 700; color: var(--c-moss); margin-bottom: 6px; }
.pt-rij { margin: 12px 0; }
.pt-naam { font-weight: 700; font-size: 20px; line-height: 1.2; }
.pt-cel { display: grid; grid-template-columns: 30px 1fr 22px 30px; gap: 4px; align-items: center; }
.pt-cel .les-knop { padding: 0; min-width: 0; width: 30px; font-size: 18px; height: 30px; }
.pt-spoor { height: 24px; background: var(--c-sage); border-radius: 4px; overflow: hidden; display: block; }
.pt-balk { display: block; height: 100%; background: var(--c-forest); transition: width 0.25s ease; }
.pt-som { font-size: 18px; color: var(--c-moss); }
.pt-som.is-vol { font-weight: 700; color: var(--c-forest); }
.pt-enaam { display: none; }
@container dia (max-width: 700px) {
  .pt-kop { display: none; }
  .pt-rij { grid-template-columns: 1fr auto; gap: 6px 10px; margin: 16px 0; }
  .pt-cel { grid-column: 1 / -1; grid-template-columns: 110px 36px 1fr 24px 36px; }
  .pt-enaam { display: block; font-size: 18px; font-weight: 700; color: var(--c-moss); }
  .pt-cel .les-knop { width: 36px; height: 36px; }
  .pt-som { font-size: 18px; }
}
</style>
