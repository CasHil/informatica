<script setup lang="ts">
/**
 * Dezelfde byte, drie oude codetabellen. Elke klik leest de byte E9 met een andere tabel:
 * een westerse, een Cyrillische en een Griekse. Zonder afspraak weet je niet welk teken er staat.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 3` op de slide.
 *
 *   <Codetabellen />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(3, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const tabellen = [
  { naam: 'Westerse tabel', teken: 'é', waar: 'Nederland, Frankrijk' },
  { naam: 'Cyrillische tabel', teken: 'щ', waar: 'Rusland, Bulgarije' },
  { naam: 'Griekse tabel', teken: 'ι', waar: 'Griekenland' },
]
</script>

<template>
  <div class="ct">
    <div class="ct-byte">
      <code>11101001</code>
      <span>= E9 = 233</span>
    </div>
    <div v-for="(t, i) in tabellen" :key="i" class="ct-rij" :class="{ 'is-aan': stap > i, 'is-nu': stap === i + 1 }">
      <span class="ct-naam">{{ t.naam }}</span>
      <span class="ct-pijl">→</span>
      <b class="ct-teken">{{ t.teken }}</b>
      <span class="ct-waar">{{ t.waar }}</span>
    </div>
  </div>
</template>

<style>
.ct { margin-top: 6px; }
.ct-byte { display: flex; align-items: baseline; gap: 20px; margin-bottom: 16px; }
.slidev-layout .ct-byte code { font-family: var(--f-mono); font-size: 56px; font-weight: 900; background: none; padding: 0; color: var(--c-forest); letter-spacing: 0.04em; }
.ct-byte span { font-size: 28px; color: var(--c-moss); font-family: var(--f-mono); }
.ct-rij { display: grid; grid-template-columns: 300px 50px 90px 1fr; align-items: center; height: 68px; border-radius: var(--r-sm); padding: 0 12px; margin-left: -12px; opacity: 0.12; transition: opacity 0.3s ease; }
.ct-rij.is-aan { opacity: 1; }
.ct-rij.is-nu { background: var(--c-sage); }
.ct-naam { font-size: 26px; font-weight: 700; }
.ct-pijl { font-size: 30px; color: var(--c-moss); }
.ct-teken { font-size: 56px; font-weight: 900; color: var(--c-forest); line-height: 1; }
.ct-waar { font-size: 22px; color: var(--c-moss); }
</style>
