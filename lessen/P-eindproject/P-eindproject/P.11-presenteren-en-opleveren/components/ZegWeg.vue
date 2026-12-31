<script setup lang="ts">
/**
 * Voordoen: wat zeg je in je pitch en wat laat je weg? Zes feiten over Kluslijst; per klik krijgt één feit
 * zijn besluit (Zeg of Laat weg) met een reden. De vraag erboven is steeds: helpt dit Ria beslissen?
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 6` op de slide.
 *
 *   <ZegWeg />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const k = computed(() => Math.max(0, $clicks.value ?? 0))
const feiten = [
  { t: 'Het programma is 84 regels Python', zeg: false, reden: 'Ria vraagt er niet naar' },
  { t: 'Drie testers kozen de dag zonder hulp', zeg: true, reden: 'Dit is het bewijs' },
  { t: 'Wij gebruiken een lijst met dictionaries', zeg: false, reden: 'Helpt haar niet beslissen' },
  { t: 'Ria vergat steeds wie de was ophing', zeg: true, reden: 'Het probleem, in haar woorden' },
  { t: 'Alleen de letter werkt, niet het woord', zeg: true, reden: 'Eerlijk, geen teleurstelling later' },
  { t: 'Er zijn vijf functies en een testbestand', zeg: false, reden: 'Staat in de README' },
]
</script>

<template>
  <div class="zw">
    <div v-for="(f, i) in feiten" :key="i" class="zw-rij" :class="{ 'is-open': k > i, 'is-nu': k === i + 1 }">
      <span class="zw-feit">{{ f.t }}</span>
      <b class="zw-besluit" :class="f.zeg ? 'is-zeg' : 'is-weg'">{{ k > i ? (f.zeg ? 'Zeg' : 'Laat weg') : '?' }}</b>
      <span class="zw-reden">{{ k > i ? f.reden : '' }}</span>
    </div>
  </div>
</template>

<style>
.zw { display: flex; flex-direction: column; gap: 6px; margin-top: 0; }
.zw-rij { display: grid; grid-template-columns: 1fr 140px 330px; gap: 14px; align-items: center; background: var(--c-track); border-radius: 6px; padding: 6px 16px; font-size: 20px; line-height: 1.1; }
.zw-rij.is-nu { box-shadow: inset 0 0 0 3px var(--c-sunflower); }
.zw-besluit { font-size: 22px; text-align: center; border-radius: 6px; padding: 2px 0; background: var(--c-sage); color: var(--c-moss); }
.zw-rij.is-open .zw-besluit.is-zeg { background: var(--c-forest); color: var(--c-cream); }
.zw-rij.is-open .zw-besluit.is-weg { background: var(--c-sage); color: var(--c-ink); }
.zw-reden { font-size: 19px; color: var(--c-moss); }
</style>
