<script setup lang="ts">
/**
 * De persona en het scenario van de verzonnen sport-app Zaalklaar (persona Lars).
 * deel="persona": klik 1 tot en met 3 vult naam, doel en frustratie.
 * deel="scenario": de persona staat er klein boven, klik 1 tot en met 5 laat een zin
 * van het scenario verschijnen met wat die zin doet.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 3` of `clicks: 5`.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

withDefaults(defineProps<{ deel?: 'persona' | 'scenario' }>(), { deel: 'persona' })

const velden = [
  { naam: 'Naam en leeftijd', tekst: 'Lars, 15' },
  { naam: 'Doel', tekst: 'Voor 18:00 laten weten of hij komt trainen' },
  { naam: 'Frustratie', tekst: 'Elke keer inloggen en zijn team zoeken tussen veertien teams' },
]
const zinnen = [
  { wat: 'Aanleiding', tekst: 'Lars fietst naar huis en bedenkt dat hij morgen een toets heeft.' },
  { wat: 'Wens', tekst: 'Hij wil zijn trainer laten weten dat hij niet komt.' },
  { wat: 'Eerste stap', tekst: 'Hij opent Zaalklaar en moet eerst weer inloggen.' },
  { wat: 'Hindernis', tekst: 'Daarna zoekt hij zijn team tussen veertien teams.' },
  { wat: 'Afloop', tekst: 'Het lukt pas thuis, te laat voor de trainer.' },
]
const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))
</script>

<template>
  <div class="pka">
    <template v-if="deel === 'persona'">
      <div v-for="(v, i) in velden" :key="i" class="pka-rij" :class="{ 'is-open': klik > i }">
        <p class="pka-naam">{{ v.naam }}</p>
        <p class="pka-tekst">{{ v.tekst }}</p>
      </div>
    </template>
    <template v-else>
      <p class="pka-klein"><b>Lars, 15.</b> Wil voor 18:00 laten weten of hij komt trainen.</p>
      <div v-for="(z, i) in zinnen" :key="i" class="pka-rij" :class="{ 'is-open': klik > i }">
        <p class="pka-naam">{{ z.wat }}</p>
        <p class="pka-tekst">{{ z.tekst }}</p>
      </div>
    </template>
  </div>
</template>

<style>
.pka { display: flex; flex-direction: column; gap: 18px; margin-top: 14px; }
.pka-rij {
  display: grid; grid-template-columns: 230px 1fr; column-gap: 24px; align-items: baseline;
  opacity: 0; transform: translateY(8px); transition: opacity 0.3s, transform 0.3s;
}
.pka-rij.is-open { opacity: 1; transform: none; }
.slidev-layout .pka p { margin: 0; }
.slidev-layout p.pka-naam { font-size: 26px; font-weight: 900; color: var(--c-forest); }
.slidev-layout p.pka-tekst { font-size: 26px; line-height: 1.25; }
.slidev-layout p.pka-klein { font-size: 22px; color: var(--c-moss); margin-bottom: 4px; }
@media (prefers-reduced-motion: reduce) { .pka-rij { transition: none; } }
</style>
