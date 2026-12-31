<script setup lang="ts">
/**
 * De waarom-ladder: dezelfde ontwerpkeuze, driemaal gevraagd "waarom?". Links een zwak antwoord
 * dat na twee keer ophoudt, rechts een sterk antwoord met drie schakels: effect, gebruiker, bewijs.
 * Het beeld hangt alleen af van het kliknummer (zet `clicks:` op 4).
 *
 *   klik 0  de keuze (beide kanten)
 *   klik 1  eerste waarom
 *   klik 2  tweede waarom
 *   klik 3  derde waarom: links stilte, rechts het bewijs
 *   klik 4  de drie schakels krijgen een naam (alleen rechts)
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))
const keuze = 'Andere tijd kiezen is een klein tekstlinkje.'
const zwak = ['Dat ziet er netter uit.', 'Het is gewoon mooier.', '...']
const sterk = [
  'Dan tikt niemand het per ongeluk.',
  'Noor haast zich op dit scherm en wil één ding: bevestigen.',
  'Versie 1: 6 tikken, 3 nodig. Versie 2: 4 tikken.',
]
const naam = ['Effect', 'Gebruiker', 'Bewijs']
</script>

<template>
  <div class="wa">
    <div v-for="(kant, k) in [zwak, sterk]" :key="k" class="wa-kolom">
      <b class="wa-kop">{{ k === 0 ? 'Antwoord A' : 'Antwoord B' }}</b>
      <div class="wa-keuze">{{ keuze }}</div>
      <template v-for="(a, i) in kant" :key="i">
        <div class="wa-vraag" :class="{ 'is-zicht': klik >= i + 1 }">Waarom?</div>
        <div class="wa-antwoord" :class="{ 'is-zicht': klik >= i + 1, 'is-leeg': k === 0 && i === 2 }">
          <span v-if="k === 1 && klik >= 4" class="wa-naam is-zicht">{{ naam[i] }}</span>{{ a }}
        </div>
      </template>
    </div>
  </div>
</template>

<style>
.wa { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; margin-top: 4px; width: 880px; }
.wa-kolom { display: flex; flex-direction: column; gap: 6px; }
.wa-kop { font-size: 20px; color: var(--c-moss); }
.wa-keuze { font-size: 20px; font-weight: 700; padding: 8px 12px; background: var(--c-forest); color: var(--c-cream); border-radius: var(--r-sm); }
.wa-vraag { font-size: 18px; font-weight: 700; color: var(--c-moss); opacity: 0; transition: opacity 0.4s; }
.wa-antwoord { font-size: 20px; line-height: 1.25; padding: 8px 12px; background: var(--c-track); border-left: 6px solid var(--c-forest); border-radius: 0 var(--r-sm) var(--r-sm) 0; opacity: 0; transform: translateY(-6px); transition: opacity 0.4s, transform 0.4s; min-height: 34px; }
.wa-antwoord.is-leeg { border-left-color: var(--c-sunflower); }
.wa-vraag.is-zicht, .wa-antwoord.is-zicht { opacity: 1; transform: none; }
.wa-naam { display: inline-block; font-size: 15px; font-weight: 700; background: var(--c-sunflower); color: var(--c-ink); border-radius: 4px; padding: 0 6px; margin-right: 8px; opacity: 0; transition: opacity 0.4s; }
.wa-naam.is-zicht { opacity: 1; }
@media (prefers-reduced-motion: reduce) { .wa-vraag, .wa-antwoord, .wa-naam { transition: none; } }
@container dia (max-width: 700px) {
.wa { width: 100%; grid-template-columns: 1fr; gap: 18px; }
.wa-naam { font-size: 16px; }
}
</style>
