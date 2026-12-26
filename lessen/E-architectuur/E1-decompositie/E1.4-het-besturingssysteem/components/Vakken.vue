<script setup lang="ts">
/**
 * Het geheugen als rij vakjes, verdeeld over vier programma's (zoals in het rollenspel van ronde 2). Vier klikken:
 * 1 Muziek en Chat krijgen elk drie vakjes, 2 Spel en Tekst ook, 3 Spel schrijft in vakje 5, een vakje van Chat (geweigerd),
 * 4 Spel wordt gestopt en zijn vakjes zijn weer vrij. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useStap } from '../../../../../addon/gedeeld/stap'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })

const stap = useStap(props)

/** Wie bezit welk vakje (0-based) bij welke stap. */
const eigenaar = computed<(string | null)[]>(() => [
  stap.value >= 1 ? 'Muziek' : null,
  stap.value >= 1 ? 'Chat' : null,
  stap.value >= 2 && stap.value < 4 ? 'Spel' : null,
  stap.value >= 2 ? 'Tekst' : null,
].flatMap(e => [e, e, e]))
const kleur = (e: string | null) => (e === 'Muziek' ? 'is-a' : e === 'Chat' ? 'is-b' : e === 'Spel' ? 'is-c' : e === 'Tekst' ? 'is-d' : 'is-vrij')
const tekst = computed(() => [
  'Het geheugen is een rij vakjes. Nog niemand heeft er een.',
  'Muziek en Chat starten. Het besturingssysteem geeft elk drie eigen vakjes.',
  'Spel en Tekst starten. Ook zij krijgen elk drie eigen vakjes.',
  'Spel schrijft in vakje 5, een vakje van Chat. Het besturingssysteem weigert.',
  'Het besturingssysteem stopt Spel. De vakjes van Spel zijn weer vrij. Chat merkt er niets van.',
][Math.min(stap.value, 4)])
</script>

<template>
  <div class="gv">
    <div class="gv-rij">
      <div v-for="(e, i) in eigenaar" :key="i" class="gv-vak" :class="[kleur(e), { 'is-geweigerd': stap === 3 && i === 4 }]">
        <span class="gv-naam">{{ e ?? '' }}</span>
        <span class="gv-nr">{{ i + 1 }}</span>
      </div>
    </div>
    <div class="gv-pijl" :class="{ 'is-aan': stap === 3 }">
      <span class="gv-pijl-tekst">Spel wil schrijven in vakje 5</span>
    </div>
    <p class="gv-uitleg">{{ tekst }}</p>
  </div>
</template>

<style>
.gv { margin-top: 14px; max-width: 860px; }
.gv-rij { display: grid; grid-template-columns: repeat(12, 1fr); gap: 5px; }
.gv-vak { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.gv-naam {
  width: 100%; height: 64px; display: flex; align-items: center; justify-content: center;
  border-radius: var(--r-sm); font-size: 15px; font-weight: 700; background: var(--c-sage); opacity: 0.35;
  color: var(--c-ink); transition: background-color 0.3s ease, opacity 0.3s ease; overflow: hidden;
}
.gv-nr { font-size: 15px; color: var(--c-moss); font-variant-numeric: tabular-nums; }
.gv-vak.is-a .gv-naam { background: var(--c-forest); color: var(--c-cream); opacity: 1; }
.gv-vak.is-b .gv-naam { background: var(--c-moss); color: var(--c-cream); opacity: 1; }
.gv-vak.is-c .gv-naam { background: var(--c-sunflower); color: var(--c-ink); opacity: 1; }
.gv-vak.is-d .gv-naam { background: var(--c-ink); color: var(--c-cream); opacity: 1; }
.gv-vak.is-geweigerd .gv-naam { box-shadow: 0 0 0 4px var(--c-sunflower); }
.gv-pijl { height: 38px; margin-top: 8px; opacity: 0; transition: opacity 0.3s ease; }
.gv-pijl.is-aan { opacity: 1; }
.gv-pijl-tekst { font-size: 20px; font-weight: 700; color: var(--c-forest); }
.slidev-layout p.gv-uitleg { font-size: var(--t-body); min-height: 2.6em; margin-top: 8px; }
@container dia (max-width: 700px) {
  .gv { max-width: 100%; }
  .gv-rij { grid-template-columns: repeat(6, 1fr); gap: 8px 5px; }
  .gv-naam, .gv-nr { font-size: 16px; }
  .gv-pijl-tekst { font-size: 18px; }
}
</style>
