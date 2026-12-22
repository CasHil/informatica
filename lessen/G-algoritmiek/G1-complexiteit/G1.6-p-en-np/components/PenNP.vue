<script setup lang="ts">
/**
 * G1.6: de twee verzamelingen P en NP als cirkels. Het beeld hangt alleen af van het kliknummer.
 *   klik 0  alleen het kader
 *   klik 1  NP: alles waarvan je een voorstel snel kunt controleren
 *   klik 2  P erbinnen: alles wat je ook snel kunt vinden
 *   klik 3  de vraag: is er iets in NP dat niet in P zit?
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => breedte.value < 700)
const k = computed(() => Math.min(3, $clicks.value ?? 0))
</script>

<template>
  <div class="pnp">
    <svg v-if="smal" viewBox="0 0 435 520" class="pnp-svg" role="img" aria-label="P ligt binnen NP">
      <rect x="2" y="2" width="431" height="516" rx="10" class="pnp-kader" />
      <text x="14" y="32" class="pnp-kop">Vragen met ja of nee als antwoord</text>
      <g class="pnp-laag" :class="{ 'is-aan': k >= 1 }">
        <ellipse cx="217" cy="280" rx="205" ry="215" class="pnp-np" />
        <text x="217" y="120" class="pnp-naam" text-anchor="middle">NP: een voorstel is</text>
        <text x="217" y="146" class="pnp-naam" text-anchor="middle">snel te controleren</text>
      </g>
      <g class="pnp-laag" :class="{ 'is-aan': k >= 2 }">
        <ellipse cx="140" cy="235" rx="120" ry="75" class="pnp-p" />
        <text x="140" y="205" class="pnp-naam is-p" text-anchor="middle">P: ook snel te vinden</text>
        <text x="140" y="240" class="pnp-chip" text-anchor="middle">sorteren</text>
        <text x="140" y="268" class="pnp-chip" text-anchor="middle">kortste route</text>
      </g>
      <g class="pnp-laag" :class="{ 'is-aan': k >= 1 }">
        <text x="217" y="376" class="pnp-chip" text-anchor="middle">handelsreiziger</text>
        <text x="217" y="406" class="pnp-chip" text-anchor="middle">rugzak</text>
        <text x="217" y="436" class="pnp-chip" text-anchor="middle">kleuren</text>
      </g>
      <g class="pnp-laag" :class="{ 'is-aan': k >= 3 }">
        <ellipse cx="217" cy="400" rx="150" ry="80" class="pnp-vraag" />
        <text x="335" y="268" class="pnp-vraagtekst" text-anchor="middle">Echt buiten P?</text>
        <text x="335" y="290" class="pnp-vraagtekst" text-anchor="middle">Niemand weet het.</text>
      </g>
    </svg>
    <svg v-else viewBox="0 0 880 350" class="pnp-svg" role="img" aria-label="P ligt binnen NP">
      <rect x="2" y="2" width="876" height="346" rx="10" class="pnp-kader" />
      <text x="20" y="34" class="pnp-kop">Vragen met ja of nee als antwoord</text>
      <g class="pnp-laag" :class="{ 'is-aan': k >= 1 }">
        <ellipse cx="440" cy="200" rx="400" ry="135" class="pnp-np" />
        <text x="440" y="112" class="pnp-naam" text-anchor="middle">NP: een voorstel is snel te controleren</text>
        <text x="650" y="222" class="pnp-chip" text-anchor="middle">handelsreiziger</text>
        <text x="720" y="250" class="pnp-chip" text-anchor="middle">rugzak</text>
        <text x="610" y="278" class="pnp-chip" text-anchor="middle">kleuren</text>
      </g>
      <g class="pnp-laag" :class="{ 'is-aan': k >= 2 }">
        <ellipse cx="230" cy="218" rx="170" ry="85" class="pnp-p" />
        <text x="230" y="186" class="pnp-naam is-p" text-anchor="middle">P: ook snel te vinden</text>
        <text x="230" y="222" class="pnp-chip" text-anchor="middle">sorteren</text>
        <text x="230" y="254" class="pnp-chip" text-anchor="middle">kortste route</text>
      </g>
      <g class="pnp-laag" :class="{ 'is-aan': k >= 3 }">
        <ellipse cx="660" cy="236" rx="135" ry="62" class="pnp-vraag" />
        <text x="600" y="160" class="pnp-vraagtekst" text-anchor="middle">Liggen deze echt buiten P? Niemand weet het.</text>
      </g>
    </svg>
  </div>
</template>

<style>
.pnp-svg { width: 100%; max-width: 860px; display: block; }
.pnp-kader { fill: none; stroke: var(--c-sage); stroke-width: 3; }
.pnp-kop { font-size: 18px; fill: var(--c-moss); font-family: var(--f-sans); }
.pnp-laag { opacity: 0; transition: opacity 0.45s ease; }
.pnp-laag.is-aan { opacity: 1; }
.pnp-np { fill: var(--c-sage); fill-opacity: 0.45; stroke: var(--c-forest); stroke-width: 3; }
.pnp-p { fill: var(--c-forest); fill-opacity: 0.18; stroke: var(--c-forest); stroke-width: 4; }
.pnp-naam { font-size: 24px; font-weight: 700; fill: var(--c-forest); font-family: var(--f-sans); }
.pnp-naam.is-p { font-size: 21px; }
.pnp-chip { font-size: 22px; font-weight: 700; fill: var(--c-ink); font-family: var(--f-sans); }
.pnp-vraag { fill: none; stroke: var(--c-sunflower); stroke-width: 5; stroke-dasharray: 10 8; }
.pnp-vraagtekst { font-size: 20px; font-weight: 700; fill: var(--c-ink); font-family: var(--f-sans); }
@container dia (max-width: 700px) {
  .pnp-kop { font-size: 17px; }
  .pnp-naam { font-size: 20px; }
  .pnp-naam.is-p { font-size: 18px; }
  .pnp-chip { font-size: 19px; }
  .pnp-vraagtekst { font-size: 18px; }
}
</style>
