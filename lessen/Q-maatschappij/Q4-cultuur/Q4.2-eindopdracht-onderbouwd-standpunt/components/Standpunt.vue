<script setup lang="ts">
/**
 * Twee standpunten over dezelfde stelling (verzonnen: "In de pauze mag je op school niet gamen").
 * Links standpunt A: drie stellige zinnen. Rechts standpunt B: vijf zinnen. Klik 0: beide staan er,
 * zonder labels, en de klas kiest welk standpunt overtuigt. Klik 1 tot en met 5: bij elke zin van B
 * komt het label van het deel waar hij bij hoort. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 5` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))
const delen = [
  { l: 'Standpunt', t: 'Ik vind dat de school gamen in de pauze niet moet verbieden.' },
  { l: 'Argument en feit', t: 'Een verbod treft leerlingen die thuis geen computer hebben. Op het Berkenlaan College is dat 1 op 5 spelers (enquête 2025).' },
  { l: 'Tegenargument', t: 'Sommigen zeggen: het is verslavend. Maar een pauze is begrensd; verslaving gaat over uren thuis.' },
  { l: 'Voorwaarde', t: 'Wel een tijdslimiet en een rustig lokaal, zodat er plek blijft voor wie niet speelt.' },
  { l: 'Conclusie met zekerheid', t: 'Ik ben redelijk zeker, maar ik heb één enquête van één school. Eerst een proef van een maand.' },
]
</script>

<template>
  <div class="sp">
    <div class="sp-a">
      <b>A</b>
      <p>Gamen in de pauze is gewoon slecht. Iedereen weet dat het verslavend is. Het moet verboden worden.</p>
    </div>
    <div class="sp-b">
      <b>B</b>
      <div v-for="(d, i) in delen" :key="i" class="sp-rij">
        <span class="sp-label" :class="{ 'is-zicht': klik > i, 'is-nu': klik === i + 1 }">{{ d.l }}</span>
        <p>{{ d.t }}</p>
      </div>
    </div>
  </div>
</template>

<style>
.sp { display: grid; grid-template-columns: 230px 1fr; gap: 20px; align-items: start; margin-top: 4px; }
.sp-a, .sp-b { background: #EDE5D0; border-radius: var(--r-sm); padding: 12px 16px; }
.sp b { font-size: 22px; color: var(--c-forest); line-height: 1; }
.sp p { font-size: 19px; line-height: 1.2; margin: 2px 0 0; }
.sp-b { display: flex; flex-direction: column; gap: 5px; padding: 8px 16px; }
.sp-rij { display: grid; grid-template-columns: 140px 1fr; gap: 14px; align-items: start; }
.sp-label { font-size: 16px; font-weight: 900; line-height: 1.15; padding: 4px 8px; border-radius: 6px; background: var(--c-sage); color: var(--c-ink); opacity: 0; transition: opacity 0.35s; }
.sp-label.is-zicht { opacity: 1; }
.sp-label.is-nu { background: var(--c-sunflower); }
@media (prefers-reduced-motion: reduce) { .sp-label { transition: none; } }
</style>
