<script setup lang="ts">
/**
 * Drie soorten rekening als drie klassen, schematisch: per klasse een rij per methode.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <Kopieen />    clicks: 3
 *
 * Klik 0: drie klassen met dezelfde drie methoden. Klik 1: alleen opnemen is anders (geel).
 * Klik 2: een verbetering in storten moet op drie plekken. Klik 3: de subklassen houden alleen
 * opnemen en erven de rest.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const k = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 3))

const klassen = ['Rekening', 'Betaalrekening', 'Spaarrekening']
const methoden = ['__init__', 'storten', 'opnemen']
function staat(i: number, m: string): string {
  if (k.value >= 3 && i > 0 && m !== 'opnemen') return 'erft'
  if (k.value >= 1 && i > 0 && m === 'opnemen') return 'anders'
  if (k.value === 2 && m === 'storten') return 'let'
  return 'zelfde'
}
const tekst = computed(() => [
  'Bijna dezelfde code, drie keer.',
  'Alleen opnemen is anders.',
  'Een verbetering in storten: drie plekken aanpassen.',
  'De subklassen bevatten alleen wat anders is.',
][k.value])
</script>

<template>
  <div class="kp">
    <div class="kp-rij">
      <div v-for="(c, i) in klassen" :key="c" class="kp-klasse">
        <p class="kp-naam">{{ c }}</p>
        <p v-for="m in methoden" :key="m" class="kp-methode" :class="`is-${staat(i, m)}`">
          {{ staat(i, m) === 'erft' ? 'geërfd' : m }}
        </p>
      </div>
    </div>
    <p class="kp-tekst">{{ tekst }}</p>
  </div>
</template>

<style>
.kp { margin-top: 20px; }
.kp-rij { display: flex; gap: 24px; }
.kp-klasse { width: 260px; }
.kp-naam { margin: 0 0 8px; font-size: 22px; font-weight: 700; color: var(--c-forest); }
.kp-methode { margin: 0 0 8px; padding: 10px 14px; font-family: var(--f-mono); font-size: 22px; background: var(--c-sage); border-radius: var(--r-sm); color: var(--c-ink); transition: background-color 0.3s ease, box-shadow 0.3s ease; }
.kp-methode.is-anders { background: var(--c-sunflower); font-weight: 700; }
.kp-methode.is-let { box-shadow: 0 0 0 4px var(--c-sunflower); }
.kp-methode.is-erft { background: transparent; box-shadow: inset 0 0 0 2px var(--c-sage); color: var(--c-moss); font-family: var(--f-sans); font-size: 18px; }
.kp-tekst { margin: 14px 0 0; font-size: 26px; font-weight: 700; color: var(--c-forest); }
@container dia (max-width: 700px) {
  .kp { margin-top: 8px; }
  .kp-rij { gap: 10px; }
  .kp-klasse { flex: 1 1 0; min-width: 0; width: auto; }
  .kp-naam { font-size: 20px; }
  .kp-methode { font-size: 17px; padding: 8px 8px; overflow-wrap: anywhere; }
  .kp-methode.is-erft { font-size: 16px; }
  .kp-tekst { font-size: 22px; }
}
</style>
