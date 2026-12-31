<script setup lang="ts">
/**
 * De trap van prototypes: vier soorten, elk met de vraag die je ermee beantwoordt en wat het kost.
 * Eén klik per trede. Het beeld hangt alleen af van het kliknummer (zet `clicks:` op 4).
 * De balken zijn niet op schaal en de kosten zijn richtgetallen van deze les.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))
const treden = [
  { naam: 'Schets op papier', vraag: 'Snapt iemand wat dit is?', kost: '1 minuut', breed: 6 },
  { naam: 'Papieren prototype', vraag: 'Weet iemand wat hij moet tikken en wat daarna komt?', kost: '15 minuten', breed: 18 },
  { naam: 'Klikbaar op een scherm', vraag: 'Hoe lang duurt de taak? Hoeveel misklikken?', kost: '1 uur', breed: 45 },
  { naam: 'Echt gebouwd', vraag: 'Werkt het met echte gegevens en een trage verbinding?', kost: 'dagen of weken', breed: 100 },
]
</script>

<template>
  <div class="ld">
    <div v-for="(t, i) in treden" :key="i" class="ld-rij" :class="{ 'is-aan': klik > i }">
      <b class="ld-naam">{{ t.naam }}</b>
      <span class="ld-vraag">{{ t.vraag }}</span>
      <span class="ld-kost"><i :style="{ width: t.breed + '%' }" /><em>{{ t.kost }}</em></span>
    </div>
  </div>
</template>

<style>
.ld { display: flex; flex-direction: column; gap: 14px; margin-top: 8px; }
.ld-rij { display: grid; grid-template-columns: 250px 1fr 210px; gap: 18px; align-items: center; padding: 10px 14px; border-left: 6px solid var(--c-forest); background: var(--c-track); border-radius: 0 var(--r-sm) var(--r-sm) 0; opacity: 0; transform: translateY(-6px); transition: opacity 0.4s, transform 0.4s; min-height: 62px; }
.ld-rij.is-aan { opacity: 1; transform: none; }
.ld-naam { font-size: 22px; color: var(--c-forest); }
.ld-vraag { font-size: 20px; line-height: 1.2; }
.ld-kost { display: flex; flex-direction: column; gap: 4px; }
.ld-kost i { display: block; height: 12px; background: var(--c-sunflower); border-radius: 3px; }
.ld-kost em { font-style: normal; font-size: 18px; font-weight: 700; }
@media (prefers-reduced-motion: reduce) { .ld-rij { transition: none; } }
@container dia (max-width: 700px) {
  .ld-rij { grid-template-columns: minmax(0, 1fr); gap: 4px; }
}
</style>
