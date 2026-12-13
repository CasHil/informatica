<script setup lang="ts">
/**
 * Hoe Yara de zin weer in elkaar zet. Pakketjes komen aan in de volgorde 4, 2, 1 (stuk 3 mist).
 * 0 aangekomen, 1 op nummer gelegd, 2 het gat gezien, 3 opnieuw gevraagd, 4 stuk 3 is er, 5 de zin gelezen.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 5` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 5))

const stukken: Record<number, string> = { 1: 'Yara, kom vanavond', 2: 'om zeven uur', 3: 'eten bij mij', 4: 'ik kook pasta' }
const aangekomen = [4, 2, 1]
const tekst = [
  'Ze kwamen aan als 4, 2, 1. Wat nu?',
  'Stap 1: leg ze op nummer.',
  'Stap 2: welk nummer mist? Stuk 3.',
  'Stap 3: vraag stuk 3 opnieuw.',
  'Stuk 3 is er. Nu pas lezen.',
  'Stap 4: lees de zin.',
]
const sloten = [1, 2, 3, 4]
const inSlot = (n: number) => (n === 3 ? stap.value >= 4 : stap.value >= 1)
</script>

<template>
  <div class="ov">
    <div class="ov-rij">
      <span class="ov-kop">Aangekomen</span>
      <span v-for="n in aangekomen" :key="n" class="ov-stuk" :class="{ 'is-weg': stap >= 1 }"><b>{{ n }}</b> {{ stukken[n] }}</span>
    </div>
    <div class="ov-rij">
      <span class="ov-kop">Op nummer</span>
      <span v-for="n in sloten" :key="n" class="ov-slot" :class="{ 'is-gat': n === 3 && stap >= 2 && stap < 4, 'is-vol': inSlot(n) }">
        <b>{{ n }}</b> {{ inSlot(n) ? stukken[n] : '' }}
      </span>
    </div>
    <p class="ov-tekst">{{ tekst[stap] }}</p>
    <p v-if="stap === 3" class="ov-vraag">Aan Sam: stuur stuk 3 opnieuw.</p>
    <p v-if="stap === 5" class="ov-zin">{{ sloten.map((n) => stukken[n]).join(' ').replace('mij ik', 'mij, ik') }}</p>
  </div>
</template>

<style>
.ov { margin-top: 14px; }
.ov-rij { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-bottom: 16px; min-height: 58px; flex-wrap: nowrap; }
.ov-kop { width: 136px; flex-shrink: 0; font-size: 19px; font-weight: 900; color: var(--c-moss); }
.ov-stuk { font-size: 20px; background: var(--c-sage); padding: 6px 12px; border-radius: var(--r-sm); transition: opacity 0.3s ease; }
.ov-stuk.is-weg { background: transparent; color: #5F5D84; text-decoration: line-through; outline: 2px dashed #5F5D84; outline-offset: -2px; }
.ov-stuk b, .ov-slot b { margin-right: 6px; }
.ov-slot { font-size: 19px; width: 166px; min-height: 54px; padding: 6px 12px; border: 3px dashed var(--c-sage); border-radius: var(--r-sm); box-sizing: border-box; }
.ov-slot.is-vol { background: var(--c-sage); border-style: solid; border-color: var(--c-sage); }
.ov-slot.is-gat { background: var(--c-sunflower); border: 3px solid var(--c-sunflower); }
.slidev-layout .ov-tekst { font-size: 26px; font-weight: 700; margin: 6px 0; }
.slidev-layout .ov-vraag { font-size: 22px; margin: 4px 0; }
.slidev-layout .ov-zin { font-size: 28px; font-weight: 900; color: var(--c-forest); margin: 8px 0; }
@container dia (max-width: 700px) {
  .ov-rij { flex-wrap: wrap; }
  .ov-kop { width: 100%; }
  .ov-slot { width: calc(50% - 4px); }
}
</style>
