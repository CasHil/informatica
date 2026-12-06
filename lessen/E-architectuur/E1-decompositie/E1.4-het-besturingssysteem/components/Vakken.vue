<script setup lang="ts">
/**
 * Het geheugen als rij vakjes, verdeeld over programma's. Vier klikken:
 * 1 Muziek krijgt vakjes, 2 Chat en Spel ook, 3 Spel schrijft in een vakje van Chat (geweigerd),
 * 4 Spel wordt gestopt en zijn vakjes zijn weer vrij. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })

const { $clicks } = useSlideContext()
const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))

const N = 12
/** Wie bezit welk vakje (0-based) bij welke stap. */
const eigenaar = computed<(string | null)[]>(() => {
  const v: (string | null)[] = Array(N).fill(null)
  if (stap.value >= 1) for (let i = 0; i < 4; i++) v[i] = 'Muziek'
  if (stap.value >= 2) {
    for (let i = 4; i < 8; i++) v[i] = 'Chat'
    if (stap.value < 4) for (let i = 8; i < 12; i++) v[i] = 'Spel'
  }
  return v
})
const kleur = (e: string | null) => (e === 'Muziek' ? 'is-a' : e === 'Chat' ? 'is-b' : e === 'Spel' ? 'is-c' : 'is-vrij')
const tekst = computed(() => [
  'Het geheugen is een rij vakjes. Nog niemand heeft er een.',
  'Muziek start. Het besturingssysteem geeft het vier vakjes.',
  'Chat en Spel starten. Ze krijgen elk hun eigen vier vakjes.',
  'Spel schrijft in vakje 6, een vakje van Chat. Het besturingssysteem weigert.',
  'Het besturingssysteem stopt Spel. De vakjes van Spel zijn weer vrij. Chat is ongedeerd.',
][Math.min(stap.value, 4)])
</script>

<template>
  <div class="vk">
    <div class="vk-rij">
      <div v-for="(e, i) in eigenaar" :key="i" class="vk-vak" :class="[kleur(e), { 'is-geweigerd': stap === 3 && i === 5 }]">
        <span class="vk-naam">{{ e ?? '' }}</span>
        <span class="vk-nr">{{ i + 1 }}</span>
      </div>
    </div>
    <div class="vk-pijl" :class="{ 'is-aan': stap === 3 }">
      <span class="vk-pijl-tekst">Spel wil schrijven in vakje 6</span>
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
.vk-vak.is-geweigerd .vk-naam { box-shadow: 0 0 0 4px var(--c-sunflower); }
.vk-pijl { height: 38px; margin-top: 8px; opacity: 0; transition: opacity 0.3s ease; }
.vk-pijl.is-aan { opacity: 1; }
.vk-pijl-tekst { font-size: 20px; font-weight: 700; color: var(--c-forest); }
.slidev-layout p.vk-uitleg { font-size: var(--t-body); min-height: 2.6em; margin-top: 8px; }
</style>
