<script setup lang="ts">
/**
 * De drie soorten misleidend ontwerp, een rij per klik: een voorbeeldregel uit een
 * verzonnen app, de soort en het effect dat het gebruikt (doen, voelen of denken).
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 3` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const rijen = [
  { voorbeeld: 'Aanmelden: 1 tik. Opzeggen: 8 schermen.', soort: 'Moeite', effect: 'doen: je geeft op' },
  { voorbeeld: 'Nog 1 kamer! Boek binnen 04:59', soort: 'Druk', effect: 'voelen: haast of schaamte' },
  { voorbeeld: '[x] Ja, stuur mij reclame (al aangevinkt)', soort: 'Verstopt', effect: 'denken: je ziet het niet' },
]
const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))
</script>

<template>
  <div class="pt">
    <div v-for="(r, i) in rijen" :key="i" class="pt-rij" :class="{ 'is-open': klik > i, 'is-nu': klik === i + 1 }">
      <p class="pt-soort">{{ r.soort }}</p>
      <p class="pt-voorbeeld">{{ r.voorbeeld }}</p>
      <p class="pt-effect">{{ r.effect }}</p>
    </div>
  </div>
</template>

<style>
.pt { display: flex; flex-direction: column; gap: 18px; margin-top: 14px; }
.pt-rij {
  display: grid;
  grid-template-columns: 170px 1fr;
  grid-template-rows: auto auto;
  column-gap: 24px;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.3s, transform 0.3s;
}
.pt-rij.is-open { opacity: 1; transform: none; }
.slidev-layout .pt-rij p { margin: 0; }
.slidev-layout p.pt-soort { grid-row: 1 / 3; font-size: 36px; font-weight: 900; color: var(--c-forest); }
.slidev-layout p.pt-voorbeeld { font-size: 24px; font-weight: 700; }
.slidev-layout p.pt-effect { font-size: 22px; color: var(--c-moss); }
@media (prefers-reduced-motion: reduce) { .pt-rij { transition: none; } }
</style>
