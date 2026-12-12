<script setup lang="ts">
/**
 * Creative Commons-licenties als een tabel die per klik een rij langer wordt.
 * Klik 0: alleen "geen licentie". Klik 1 tot en met 5: CC BY, CC BY-SA, CC BY-NC, CC BY-NC-ND, CC0.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 5` op de slide.
 * Bron van de betekenis: creativecommons.org (licenties versie 4.0).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const kop = ['Licentie', 'Delen', 'Aanpassen', 'Verkopen', 'Naam noemen']
const rijen = [
  { naam: 'Geen licentie', cel: ['nee', 'nee', 'nee', 'nvt'], uitleg: 'alle rechten voorbehouden' },
  { naam: 'CC BY', cel: ['ja', 'ja', 'ja', 'ja'], uitleg: 'BY: de maker noemen' },
  { naam: 'CC BY-SA', cel: ['ja', 'ja', 'ja', 'ja'], uitleg: 'SA: jouw versie onder dezelfde licentie' },
  { naam: 'CC BY-NC', cel: ['ja', 'ja', 'nee', 'ja'], uitleg: 'NC: niet voor geld' },
  { naam: 'CC BY-NC-ND', cel: ['ja', 'nee', 'nee', 'ja'], uitleg: 'ND: niet aanpassen' },
  { naam: 'CC0', cel: ['ja', 'ja', 'ja', 'hoeft niet'], uitleg: 'de maker laat alles los' },
]
const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)
</script>

<template>
  <div class="lt">
    <div class="lt-rij lt-kop">
      <div v-for="k in kop" :key="k">{{ k }}</div>
    </div>
    <div
      v-for="(r, i) in rijen"
      :key="i"
      class="lt-rij"
      :class="{ 'is-zichtbaar': klik >= i, 'is-nieuw': klik === i && i > 0 }"
    >
      <div class="lt-naam">{{ r.naam }}<span class="lt-uitleg">{{ r.uitleg }}</span></div>
      <div v-for="(c, j) in r.cel" :key="j" class="lt-c" :class="{ 'is-ja': c === 'ja' || c === 'hoeft niet', 'is-nee': c === 'nee' }">{{ c }}</div>
    </div>
  </div>
</template>

<style>
.lt { display: flex; flex-direction: column; gap: 8px; margin-top: 8px; }
.lt-rij { display: grid; grid-template-columns: 330px repeat(4, 1fr); gap: 8px; align-items: stretch; }
.lt-rij:not(.lt-kop) { opacity: 0; transition: opacity 0.35s ease; }
.lt-rij.is-zichtbaar { opacity: 1; }
.lt-kop { font-size: 16px; font-weight: 700; color: var(--c-moss); text-transform: uppercase; letter-spacing: 0.03em; }
.lt-naam { font-size: 22px; font-weight: 800; display: flex; flex-direction: column; justify-content: center; line-height: 1.1; }
.lt-uitleg { font-size: 15px; font-weight: 400; color: var(--c-moss); }
.lt-c { font-size: 20px; font-weight: 700; display: flex; align-items: center; justify-content: center; border-radius: var(--r-sm); background: var(--c-sage); min-height: 48px; text-align: center; }
.lt-c.is-ja { background: var(--c-forest); color: var(--c-cream); }
.lt-c.is-nee { background: var(--c-sunflower); color: var(--c-ink); }
.lt-rij.is-nieuw .lt-naam { text-decoration: underline; text-decoration-color: var(--c-sunflower); text-decoration-thickness: 4px; }
@media (prefers-reduced-motion: reduce) { .lt-rij:not(.lt-kop) { transition: none; } }
@container dia (max-width: 700px) {
.lt-rij { grid-template-columns: repeat(4, 1fr); }
.lt-kop > div:first-child { display: none; }
.lt-kop { text-transform: none; letter-spacing: 0; }
.lt-naam { grid-column: 1 / -1; }
.lt-uitleg { font-size: 16px; }
.lt-c { font-size: 16px; }
}
</style>
