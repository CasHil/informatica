<script setup lang="ts">
/**
 * Een zwart-witplaatje als rij bits. Klik 0: alleen de rij van 64 bits, geen breedte.
 * Klik 1: de bits in rijen van 8. Klik 2: 1 is donker, 0 is licht (het plaatje verschijnt).
 * Klik 3: dezelfde bits met breedte 7. Klik 4: breedte 9. Het plaatje klopt alleen bij de goede breedte.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 *
 *   <Pixelraster />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ bits?: string; at?: number }>(), {
  bits: '0011110001000010101001011000000110100101100110010100001000111100',
  at: 1,
})
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const breedte = computed(() => [0, 8, 8, 7, 9][stap.value])
const kleurt = computed(() => stap.value >= 2)
const cellen = computed(() => [...props.bits])
const rijen = computed(() => (breedte.value ? Math.ceil(cellen.value.length / breedte.value) : 0))
const oordeel = computed(() => (stap.value === 2 ? 'klopt' : stap.value >= 3 ? 'klopt niet' : ''))
</script>

<template>
  <div class="pr">
    <p v-if="stap === 0" class="pr-strook">{{ bits }}</p>
    <div v-else class="pr-rij">
      <div class="pr-raster" :style="{ gridTemplateColumns: `repeat(${breedte}, var(--pr-cel, 34px))` }">
        <span
          v-for="(b, i) in cellen"
          :key="i"
          class="pr-cel"
          :class="{ 'is-donker': kleurt && b === '1', 'is-licht': kleurt && b === '0' }"
        >{{ kleurt ? '' : b }}</span>
      </div>
      <div class="pr-uitleg">
        <p class="pr-groot">breedte {{ breedte }}</p>
        <p class="les-bijschrift">{{ cellen.length }} bits, {{ rijen }} rijen</p>
        <p v-if="oordeel" class="pr-oordeel" :class="{ 'is-fout': stap >= 3 }">{{ oordeel }}</p>
      </div>
    </div>
  </div>
</template>

<style>
.pr { margin-top: 4px; }
.slidev-layout p.pr-strook { font-family: var(--f-mono); font-size: 25px; font-weight: 700; line-height: 1.3; word-break: break-all; margin: 30px 0 0; color: var(--c-forest); letter-spacing: 0.02em; }
.pr-rij { display: flex; gap: 48px; align-items: flex-start; }
.pr-raster { display: grid; gap: 2px; }
.pr-cel { display: flex; align-items: center; justify-content: center; width: 34px; height: 30px; font-family: var(--f-mono); font-size: 22px; font-weight: 700; color: var(--c-forest); border-radius: 3px; box-sizing: border-box; transition: background-color 0.3s ease; }
.pr-cel.is-donker { background: var(--c-forest); }
.pr-cel.is-licht { background: #D3DEC6; }
.pr-uitleg { min-width: 300px; }
.slidev-layout p.pr-groot { font-size: 56px; font-weight: 900; line-height: 1; margin: 0 0 8px; color: var(--c-forest); }
.slidev-layout p.pr-oordeel { display: inline-block; font-size: 32px; font-weight: 900; margin: 14px 0 0; padding: 2px 14px; border-radius: var(--r-sm); background: var(--c-sunflower); color: var(--c-ink); }
.slidev-layout p.pr-oordeel.is-fout { background: transparent; text-decoration: underline wavy var(--c-sunflower); text-underline-offset: 8px; }
@container dia (max-width: 700px) {
  .pr-rij { flex-direction: column; gap: 14px; }
  .pr-raster { --pr-cel: minmax(0, 1fr); width: 100%; max-width: 440px; }
  .pr-cel { width: auto; }
  .pr-uitleg { min-width: 0; }
  .slidev-layout p.pr-groot { font-size: 44px; }
  .slidev-layout p.pr-strook { font-size: 22px; }
}
</style>
