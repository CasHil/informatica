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
  <div class="vk">
    <div class="vk-rij">
      <div v-for="(e, i) in eigenaar" :key="i" class="vk-vak" :class="[kleur(e), { 'is-geweigerd': stap === 3 && i === 4 }]">
        <span class="vk-naam">{{ e ?? '' }}</span>
        <span class="vk-nr">{{ i + 1 }}</span>
      </div>
    </div>
    <div class="vk-pijl" :class="{ 'is-aan': stap === 3 }">
      <span class="vk-pijl-tekst">Spel wil schrijven in vakje 5</span>
    </div>
    <p class="vk-uitleg">{{ tekst }}</p>
  </div>
</template>

<style>
.vk { margin-top: 14px; max-width: 860px; }
.vk-rij { display: grid; grid-template-columns: repeat(12, 1fr); gap: 5px; }
.vk-vak { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.vk-naam {
  width: 100%; height: 64px; display: flex; align-items: center; justify-content: center;
  border-radius: var(--r-sm); font-size: 15px; font-weight: 700; background: var(--c-sage); opacity: 0.35;
  color: var(--c-ink); transition: background-color 0.3s ease, opacity 0.3s ease; overflow: hidden;
}
.vk-nr { font-size: 15px; color: var(--c-moss); font-variant-numeric: tabular-nums; }
.vk-vak.is-a .vk-naam { background: var(--c-forest); color: var(--c-cream); opacity: 1; }
.vk-vak.is-b .vk-naam { background: var(--c-moss); color: var(--c-cream); opacity: 1; }
.vk-vak.is-c .vk-naam { background: var(--c-sunflower); color: var(--c-ink); opacity: 1; }
.vk-vak.is-d .vk-naam { background: var(--c-ink); color: var(--c-cream); opacity: 1; }
.vk-vak.is-geweigerd .vk-naam { box-shadow: 0 0 0 4px var(--c-sunflower); }
.vk-pijl { height: 38px; margin-top: 8px; opacity: 0; transition: opacity 0.3s ease; }
.vk-pijl.is-aan { opacity: 1; }
.vk-pijl-tekst { font-size: 20px; font-weight: 700; color: var(--c-forest); }
.slidev-layout p.vk-uitleg { font-size: var(--t-body); min-height: 2.6em; margin-top: 8px; }
@container dia (max-width: 700px) {
  .vk { max-width: 100%; }
  .vk-rij { grid-template-columns: repeat(6, 1fr); gap: 8px 5px; }
  .vk-naam, .vk-nr { font-size: 16px; }
  .vk-pijl-tekst { font-size: 18px; }
}
</style>
