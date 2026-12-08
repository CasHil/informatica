<script setup lang="ts">
/**
 * Waarom `encoding="utf-8"`: een bestand bevat alleen bytes. Boven staat het bestand gasten.txt
 * met de bytes van "Zoë" (schrijven met UTF-8). Elke klik laat zien wat er gebeurt als een lezer
 * een andere afspraak gebruikt: dezelfde UTF-8, een westerse tabel (Latin-1), alleen ASCII.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 3` op de slide.
 *
 *   <VerkeerdLezen />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(3, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const bytes = [
  { hex: '5A', nu: 'Z' },
  { hex: '6F', nu: 'o' },
  { hex: 'C3', nu: 'ë' },
  { hex: 'AB', nu: 'ë' },
]
const lezers = [
  { code: 'encoding="utf-8"', uit: 'Zoë', goed: true, bij: 'dezelfde afspraak als de schrijver' },
  { code: 'encoding="latin-1"', uit: 'ZoÃ«', goed: false, bij: 'twee bytes gelezen als twee tekens' },
  { code: 'encoding="ascii"', uit: 'UnicodeDecodeError', goed: false, bij: 'byte C3 bestaat niet in ASCII' },
]
</script>

<template>
  <div class="vl">
    <div class="vl-bestand">
      <span class="vl-naam">gasten.txt</span>
      <code v-for="(b, i) in bytes" :key="i" class="vl-byte">{{ b.hex }}</code>
    </div>
    <div v-for="(l, i) in lezers" :key="i" class="vl-rij" :class="{ 'is-aan': stap > i, 'is-nu': stap === i + 1 }">
      <code class="vl-code">{{ l.code }}</code>
      <span class="vl-pijl">→</span>
      <span class="vl-res">
        <b class="vl-uit" :class="{ 'is-fout': !l.goed }">{{ l.uit }}</b>
        <span class="vl-bij">{{ l.bij }}</span>
      </span>
    </div>
  </div>
</template>

<style>
.vl { margin-top: 4px; }
.vl-bestand { display: flex; align-items: center; gap: 10px; margin-bottom: 18px; }
.vl-naam { font-size: 24px; font-weight: 700; color: var(--c-moss); width: 150px; }
.slidev-layout .vl-byte { font-family: var(--f-mono); font-size: 40px; font-weight: 900; background: var(--c-sage); color: var(--c-forest); padding: 4px 14px; border-radius: var(--r-sm); }
.vl-rij { display: grid; grid-template-columns: 330px 40px 1fr; align-items: center; height: 84px; border-radius: var(--r-sm); padding: 0 12px; margin-left: -12px; opacity: 0.12; transition: opacity 0.3s ease; }
.vl-rij.is-aan { opacity: 1; }
.vl-rij.is-nu { background: var(--c-sage); }
.slidev-layout .vl-code { font-family: var(--f-mono); font-size: 24px; font-weight: 700; background: none; padding: 0; }
.vl-pijl { font-size: 28px; color: var(--c-moss); }
.vl-res { display: flex; flex-direction: column; gap: 4px; }
.vl-uit { font-family: var(--f-mono); font-size: 32px; font-weight: 900; color: var(--c-forest); line-height: 1.1; }
.vl-uit.is-fout { color: var(--c-ink); text-decoration: underline wavy var(--c-sunflower); text-underline-offset: 6px; }
.vl-bij { font-size: 20px; color: var(--c-moss); }
</style>
