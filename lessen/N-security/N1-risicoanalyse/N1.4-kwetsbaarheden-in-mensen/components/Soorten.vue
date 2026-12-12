<script setup lang="ts">
/**
 * Drie soorten menselijke fouten naast elkaar. De kopjes staan er altijd; elke klik
 * toont de volgende rij (bijvoorbeeld voorbeeld, daarna oorzaak, daarna maatregel).
 * Het beeld hangt alleen van het kliknummer af. Zet `clicks:` op het aantal rijen.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Soort { naam: string; [rij: string]: string }

const props = withDefaults(defineProps<{
  soorten?: Soort[]
  /** Welke rijen, in volgorde, met hun label. */
  rijen?: { sleutel: string; label: string }[]
}>(), {
  soorten: () => [
    { naam: 'Misleiding', voorbeeld: 'Een nepbericht van "de rector"', oorzaak: 'Iemand zet je met opzet onder druk', maatregel: 'Stop, controleer, meld. Beperk wat één account kan.' },
    { naam: 'Vergissing', voorbeeld: 'De lijst gaat naar de verkeerde ontvanger', oorzaak: 'Haast, vermoeidheid, een lastig scherm', maatregel: 'Het systeem vangt de fout op: waarschuwing, uitstel, vier ogen.' },
    { naam: 'Omweg', voorbeeld: 'Het wachtwoord op een geeltje', oorzaak: 'De veilige weg kost te veel moeite', maatregel: 'Maak de veilige weg de makkelijkste.' },
  ],
  rijen: () => [
    { sleutel: 'voorbeeld', label: 'Voorbeeld' },
    { sleutel: 'oorzaak', label: 'Oorzaak' },
  ],
})

const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)
</script>

<template>
  <div class="so">
    <div class="so-kop">
      <span class="so-label" />
      <span v-for="s in soorten" :key="s.naam" class="so-naam">{{ s.naam }}</span>
    </div>
    <div v-for="(r, i) in rijen" :key="r.sleutel" class="so-rij" :class="{ 'is-open': klik > i }">
      <span class="so-label">{{ r.label }}</span>
      <span v-for="s in soorten" :key="s.naam" class="so-cel"><b class="so-snaam">{{ s.naam }}</b>{{ s[r.sleutel] }}</span>
    </div>
  </div>
</template>

<style>
.so { margin-top: 10px; }
.so-kop, .so-rij { display: grid; grid-template-columns: 110px repeat(3, 1fr); gap: 18px; align-items: start; }
.so-kop { margin-bottom: 14px; }
.so-naam { font-size: var(--t-heading); font-weight: 900; background: var(--c-forest); color: var(--c-cream); border-radius: var(--r-sm); padding: 8px 14px; text-align: center; }
.so-rij { margin: 12px 0; opacity: 0; transition: opacity 0.35s; }
.so-rij.is-open { opacity: 1; }
.so-label { font-size: var(--t-caption); font-weight: 700; color: var(--c-moss); padding-top: 6px; }
.so-cel { font-size: 22px; line-height: 1.25; box-shadow: inset 0 0 0 2px var(--c-sage); border-radius: var(--r-sm); padding: 10px 14px; }
@media (prefers-reduced-motion: reduce) { .so-rij { transition: none; } }
.so-snaam { display: none; }
@container dia (max-width: 700px) {
  .so-kop { display: none; }
  .so-rij { grid-template-columns: 1fr; gap: 8px; }
  .so-label { padding-top: 0; }
  .so-cel { font-size: 20px; padding: 8px 12px; }
  .so-snaam { display: block; font-size: 16px; color: var(--c-forest); }
}
</style>
