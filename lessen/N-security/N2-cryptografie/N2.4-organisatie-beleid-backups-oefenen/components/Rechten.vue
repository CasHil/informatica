<script setup lang="ts">
/**
 * Wie mag welke map zien? Eerst mag iedereen alles; het account van de stagiair wordt gehackt en de
 * aanvaller ziet 6 van 6 mappen. Dan krijgt iedereen alleen wat nodig is (minste rechten): 1 van 6.
 * Klik 1: stagiair gehackt. Klik 2: minste rechten. Klik 3: dezelfde hack, nu 1 van 6. Klik 4: het beleid.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(4, $clicks.value ?? 0))

const mappen = ['Facturen', 'Klantfoto’s', 'Boekhouding', 'Planning', 'Website', 'Back-ups']
const personen = ['Eigenaar', 'Assistent', 'Stagiair']
const alles = [[1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1]]
const minste = [[1, 1, 1, 1, 1, 1], [0, 1, 0, 1, 1, 0], [0, 0, 0, 1, 0, 0]]
const rechten = computed(() => (klik.value >= 2 ? minste : alles))
const gehackt = computed(() => klik.value === 1 || klik.value === 3)
const gezien = computed(() => rechten.value[2].reduce((a, b) => a + b, 0))
</script>

<template>
  <div class="rc">
    <div class="rc-titel">{{ klik >= 2 ? 'Alleen wat je nodig hebt' : 'Iedereen mag alles' }}</div>
    <div class="rc-rij rc-kop">
      <span />
      <span v-for="m in mappen" :key="m">{{ m }}</span>
    </div>
    <div v-for="(p, i) in personen" :key="p" class="rc-rij" :class="{ 'is-gehackt': gehackt && i === 2 }">
      <span class="rc-naam">{{ p }}</span>
      <span v-for="(m, j) in mappen" :key="m" class="rc-cel" :class="{ 'is-aan': rechten[i][j] === 1 }">{{ rechten[i][j] === 1 ? 'ja' : '' }}</span>
    </div>
    <p class="rc-uitslag" :class="{ 'is-uit': !gehackt }">Het account van de stagiair is gehackt. De aanvaller ziet <b>{{ gezien }} van 6</b> mappen.</p>
    <p class="rc-beleid" :class="{ 'is-uit': klik < 4 }">
      <b>Beleid:</b> een nieuw account krijgt alleen de map Planning. De eigenaar geeft na akkoord meer rechten. Elk kwartaal kijkt de eigenaar wie nog rechten heeft.
    </p>
  </div>
</template>

<style>
.rc { width: 880px; margin-top: 0; }
.rc-titel { font-size: 24px; font-weight: 900; color: var(--c-forest); margin-bottom: 6px; }
.rc-rij { display: grid; grid-template-columns: 130px repeat(6, 1fr); gap: 5px; margin-bottom: 5px; }
.rc-kop { font-size: 16px; color: var(--c-moss); font-weight: 700; }
.rc-naam { font-size: 22px; font-weight: 700; display: flex; align-items: center; }
.rc-cel { min-height: 36px; border-radius: var(--r-sm); box-shadow: inset 0 0 0 2px var(--c-sage); display: flex; align-items: center; justify-content: center; font-weight: 900; transition: background 0.4s ease; }
.rc-cel.is-aan { background: var(--c-sage); }
.rc-rij.is-gehackt .rc-cel.is-aan { background: var(--c-sunflower); }
.rc-uitslag, .rc-beleid { font-size: 22px; margin-top: 10px; transition: opacity 0.4s ease; }
.rc-uitslag.is-uit, .rc-beleid.is-uit { opacity: 0; }
@container dia (max-width: 700px) {
  .rc { width: 100%; }
  .rc-rij { grid-template-columns: 110px repeat(6, 1fr); gap: 3px; }
  .rc-kop span { writing-mode: vertical-rl; transform: rotate(180deg); white-space: nowrap; justify-self: center; }
  .rc-naam { font-size: 18px; }
}
</style>
