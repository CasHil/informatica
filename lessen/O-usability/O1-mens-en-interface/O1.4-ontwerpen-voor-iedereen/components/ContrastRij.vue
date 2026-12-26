<script setup lang="ts">
/**
 * Tekst in verschillende greys op een achtergrond; elke klik toont de contrastverhouding
 * (WCAG, relatieve helderheid) en of de tekst de grens voor gewone tekst haalt.
 * De laatste klik zet de grens zelf erbij. Zet `clicks:` op het aantal rijen plus 1.
 *
 *   <ContrastRij :rijen="[{ kleur: '#999999', achtergrond: '#FFFFFF' }]" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  rijen: { kleur: string; achtergrond: string; tekst?: string }[]
  at?: number
  grens?: number
}>(), { at: 1, grens: 4.5 })

const { $clicks } = useSlideContext()
const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))

function lineair(c: number) {
  const x = c / 255
  return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4
}
function helderheid(hex: string) {
  const h = hex.replace('#', '')
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16))
  return 0.2126 * lineair(r) + 0.7152 * lineair(g) + 0.0722 * lineair(b)
}
function verhouding(a: string, b: string) {
  const [x, y] = [helderheid(a), helderheid(b)].toSorted((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}
const nl = (v: number) => v.toFixed(2).replace('.', ',')
const rijenMetUitkomst = computed(() =>
  props.rijen.map((r, i) => {
    const v = verhouding(r.kleur, r.achtergrond)
    return { ...r, letter: 'ABCDEF'[i], v, tekst: r.tekst ?? 'Je trein vertrekt over vijf minuten', ok: v >= props.grens }
  }),
)
</script>

<template>
  <div class="cr">
    <div v-for="(r, i) in rijenMetUitkomst" :key="i" class="cr-rij">
      <b class="cr-letter">{{ r.letter }}</b>
      <!-- bewust slecht: de proeftekst toont op zichtbare wijze lage contrasten als voorbeeld -->
      <div class="cr-proef" data-bewust-slecht :style="{ color: r.kleur, background: r.achtergrond }">{{ r.tekst }}</div>
      <div class="cr-uit" :class="{ 'is-open': stap > i, 'is-ok': r.ok }">
        <b>{{ nl(r.v) }} : 1</b>
        <span>{{ r.ok ? 'haalt de grens' : 'haalt de grens niet' }}</span>
      </div>
    </div>
    <p class="cr-grens" :class="{ 'is-open': stap > rijen.length }">
      Contrast voor {{ grens === 3 ? 'grote' : 'gewone' }} tekst: minstens {{ String(grens).replace(".", ",") }} : 1 (WCAG)
    </p>
  </div>
</template>

<style>
.cr { display: flex; flex-direction: column; gap: 10px; margin-top: 8px; }
.cr-rij { display: grid; grid-template-columns: 44px 580px 1fr; align-items: center; gap: 18px; }
.cr-letter { font-size: 30px; color: var(--c-forest); }
.cr-proef { font-size: 26px; padding: 10px 20px; border-radius: var(--r-sm); box-shadow: inset 0 0 0 2px var(--c-sage); }
.cr-uit { display: flex; flex-direction: column; font-size: 20px; opacity: 0; transition: opacity 0.3s; }
.cr-uit b { font-size: 28px; color: var(--c-forest); }
.cr-uit span { white-space: nowrap; color: var(--c-moss); font-weight: 700; }
.cr-uit.is-open { opacity: 1; }
.cr-grens { font-size: 26px; font-weight: 700; color: var(--c-forest); margin: 8px 0 0; opacity: 0; transition: opacity 0.3s; }
.cr-grens.is-open { opacity: 1; }
@container dia (max-width: 700px) {
  .cr-rij { grid-template-columns: 36px minmax(0, 1fr); row-gap: 4px; gap: 6px 12px; }
  .cr-proef { font-size: 22px; padding: 8px 14px; }
  .cr-uit { grid-column: 2; flex-direction: row; align-items: baseline; gap: 12px; flex-wrap: wrap; }
  .cr-grens { font-size: 22px; }
}
</style>
