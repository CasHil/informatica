<script setup lang="ts">
/**
 * Vier manieren om met een risico om te gaan, als vier vakken. Elke klik toont het volgende vak.
 * Het beeld hangt alleen van het kliknummer af. Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

withDefaults(defineProps<{ vakken?: { naam: string; zin: string; voorbeeld: string }[] }>(), {
  vakken: () => [
    { naam: 'Verkleinen', zin: 'Een maatregel maakt kans of gevolg kleiner.', voorbeeld: 'Een back-up in de cloud' },
    { naam: 'Vermijden', zin: 'Je stopt met wat het risico veroorzaakt.', voorbeeld: 'Geen ledenlijst meer op losse laptops' },
    { naam: 'Overdragen', zin: 'Een ander draagt het risico mee.', voorbeeld: 'Een verzekering, of een dienst die het beheert' },
    { naam: 'Accepteren', zin: 'Je kiest bewust om niets te doen.', voorbeeld: 'Het wedstrijdschema: de schade is klein' },
  ],
})

const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)
</script>

<template>
  <div class="vr">
    <div v-for="(v, i) in vakken" :key="v.naam" class="vr-vak" :class="{ 'is-open': klik > i, 'is-nu': klik === i + 1 }">
      <p class="vr-naam">{{ v.naam }}</p>
      <p class="vr-zin">{{ v.zin }}</p>
      <p class="vr-voorbeeld">{{ v.voorbeeld }}</p>
    </div>
  </div>
</template>

<style>
.vr { display: grid; grid-template-columns: 1fr 1fr; gap: 18px 24px; margin-top: 10px; max-width: 848px; }
.vr-vak { padding: 14px 18px; border-radius: var(--r-sm); box-shadow: inset 0 0 0 2px var(--c-sage); opacity: 0; transition: opacity 0.4s; }
.vr-vak.is-open { opacity: 1; }
.vr-vak.is-nu { box-shadow: inset 0 0 0 3px var(--c-forest); }
.slidev-layout p.vr-naam { font-size: var(--t-heading); font-weight: 900; color: var(--c-forest); margin: 0 0 4px; }
.slidev-layout p.vr-zin { font-size: 22px; margin: 0 0 6px; line-height: 1.2; }
.slidev-layout p.vr-voorbeeld { font-size: 20px; color: var(--c-moss); margin: 0; line-height: 1.2; }
@media (prefers-reduced-motion: reduce) { .vr-vak { transition: none; } }
</style>
