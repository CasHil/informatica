<script setup lang="ts">
/**
 * Waar staat wat: opslag onthoudt, werkgeheugen vergeet. Eén klik per stap, het beeld hangt
 * alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 * Stap 1: Word start (een kopie gaat naar het werkgeheugen). Stap 2: het verslag wordt geopend.
 * Stap 3: je typt een nieuwe alinea, nog niet opgeslagen. Stap 4: de stroom valt uit.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const n = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 4))

const tekst = computed(() => [
  'Alles staat in de opslag. Het werkgeheugen is leeg.',
  'Je start Word: een kopie van Word gaat naar het werkgeheugen.',
  'Je opent je verslag: een kopie gaat naar het werkgeheugen.',
  'Je typt een nieuwe alinea. Alleen het werkgeheugen verandert.',
  'De stroom valt uit. Het werkgeheugen is leeg.',
][n.value])

const opslag = ['Word', 'verslag (oude versie)']
const werk = computed(() => {
  if (n.value === 0 || n.value === 4) return []
  const w = ['Word (kopie)']
  if (n.value >= 2) w.push(n.value >= 3 ? 'verslag met nieuwe alinea' : 'verslag (kopie)')
  return w
})
</script>

<template>
  <div class="su">
    <div class="su-doos">
      <b>opslag</b>
      <span class="su-sub">blijft bewaard</span>
      <div v-for="x in opslag" :key="x" class="su-item">{{ x }}</div>
    </div>
    <div class="su-pijl" :class="{ 'is-aan': n >= 1 && n <= 2 }" />
    <div class="su-doos" :class="{ 'is-uit': n === 4 }">
      <b>werkgeheugen</b>
      <span class="su-sub">{{ n === 4 ? 'stroom uit: alles weg' : 'vergeet bij stroom uit' }}</span>
      <div v-for="x in werk" :key="x" class="su-item" :class="{ 'is-nieuw': x.includes('nieuwe') }">{{ x }}</div>
    </div>
    <p class="su-tekst">{{ tekst }}</p>
  </div>
</template>

<style>
.su { display: grid; grid-template-columns: 1fr 60px 1fr; align-items: start; width: 848px; margin-top: 8px; }
.su-doos {
  box-sizing: border-box; min-height: 190px; border-radius: var(--r-sm); background: var(--c-sage);
  padding: 14px 16px; display: flex; flex-direction: column; gap: 8px; transition: background-color 0.4s ease;
}
.su-doos b { font-size: 24px; font-weight: 700; color: var(--c-forest); }
.su-sub { font-size: 18px; color: var(--c-ink); margin-bottom: 4px; }
.su-doos.is-uit { background: var(--c-cream); box-shadow: inset 0 0 0 3px var(--c-sage); }
.su-item { background: var(--c-forest); color: var(--c-cream); border-radius: var(--r-sm); padding: 6px 12px; font-size: 20px; font-weight: 700; }
.su-item.is-nieuw { background: var(--c-sunflower); color: var(--c-ink); }
.su-pijl {
  align-self: center; justify-self: center; width: 0; height: 0; opacity: 0; transition: opacity 0.3s ease;
  border-top: 16px solid transparent; border-bottom: 16px solid transparent; border-left: 28px solid var(--c-moss);
}
.su-pijl.is-aan { opacity: 1; }
.slidev-layout p.su-tekst { grid-column: 1 / 4; font-size: var(--t-body); margin-top: 16px; min-height: 2.7em; }
</style>
