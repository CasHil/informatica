<script setup lang="ts">
/**
 * Een programma leert woordscores uit voorbeelden. Per klik komt er een voorbeeld bij:
 * elk woord in een spambericht gaat +1, elk woord in een gewoon bericht gaat -1
 * (een woord telt één keer per bericht). De balken laten de scores zien.
 * Het beeld is een zuivere functie van het kliknummer: de scores worden steeds
 * opnieuw uitgerekend uit de eerste k voorbeelden. Zet `clicks:` op het aantal voorbeelden.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  voorbeelden?: { tekst: string; spam: boolean }[]
  woorden?: string[]
}>(), {
  voorbeelden: () => [
    { tekst: 'gratis prijs claim nu', spam: true },
    { tekst: 'win een gratis telefoon nu', spam: true },
    { tekst: 'claim je prijs nu klik hier', spam: true },
    { tekst: 'goedkope pillen klik hier nu', spam: true },
    { tekst: 'je hebt gewonnen klik hier', spam: true },
    { tekst: 'ben je er morgen op school', spam: false },
    { tekst: 'is de koffie gratis vandaag', spam: false },
    { tekst: 'kun je nu even bellen', spam: false },
    { tekst: 'wat is de opdracht voor morgen', spam: false },
    { tekst: 'het huiswerk staat op de site', spam: false },
  ],
  woorden: () => ['nu', 'klik', 'hier', 'claim', 'prijs', 'gratis', 'je', 'morgen', 'is', 'de'],
})

const { $clicks } = useSlideContext()
const k = computed(() => Math.min($clicks.value ?? 0, props.voorbeelden.length))
const scores = computed(() => {
  const s: Record<string, number> = {}
  for (const v of props.voorbeelden.slice(0, k.value)) {
    for (const w of new Set(v.tekst.split(' '))) s[w] = (s[w] ?? 0) + (v.spam ? 1 : -1)
  }
  return s
})
const nu = computed(() => (k.value > 0 ? props.voorbeelden[k.value - 1] : null))
const nuWoorden = computed(() => new Set(nu.value ? nu.value.tekst.split(' ') : []))
// Smal scherm: de balken worden korter, zodat ze in het spoor blijven (bij 960 blijft het 56 per punt).
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const schaal = computed(() => 56 * Math.min(1, (breedte.value - 24 - 140 - 40 - 28) / 2 / 240))
</script>

<template>
  <div class="ws">
    <p class="ws-voorbeeld">
      <template v-if="nu">
        <span class="ws-nr">{{ k }}</span>
        <span>{{ nu.tekst }}</span>
        <b class="ws-chip" :class="{ 'is-spam': nu.spam }">{{ nu.spam ? 'spam' : 'geen spam' }}</b>
      </template>
      <template v-else><span class="ws-leeg">Alle scores beginnen op 0.</span></template>
    </p>
    <div v-for="w in woorden" :key="w" class="ws-rij">
      <span class="ws-woord" :class="{ 'is-nu': nuWoorden.has(w) }">{{ w }}</span>
      <span class="ws-spoor">
        <span class="ws-as" />
        <span
          class="ws-balk"
          :class="{ 'is-neg': (scores[w] ?? 0) < 0 }"
          :style="{ width: Math.abs(scores[w] ?? 0) * schaal + 'px', [(scores[w] ?? 0) < 0 ? 'right' : 'left']: '50%' }"
        />
      </span>
      <b class="ws-getal">{{ scores[w] ?? 0 }}</b>
    </div>
  </div>
</template>

<style>
.ws { margin-top: 10px; }
.slidev-layout p.ws-voorbeeld { display: flex; gap: 14px; align-items: center; font-size: 26px; min-height: 48px; margin: 0 0 8px; }
.ws-nr { font-weight: 900; color: var(--c-moss); }
.ws-chip { font-size: 20px; padding: 2px 12px; border-radius: var(--r-sm); background: var(--c-sage); }
.ws-chip.is-spam { background: var(--c-forest); color: var(--c-cream); }
.ws-leeg { color: var(--c-moss); }
.ws-rij { display: grid; grid-template-columns: 120px 1fr 50px; column-gap: 14px; align-items: center; height: 31px; }
.ws-woord { font-size: 22px; font-weight: 700; border-radius: var(--r-sm); padding: 0 8px; width: fit-content; transition: background-color 0.3s ease; }
.ws-woord.is-nu { background: var(--c-sunflower); }
.ws-spoor { position: relative; height: 22px; max-width: 480px; }
.ws-as { position: absolute; left: 50%; top: -3px; bottom: -3px; width: 2px; background: var(--c-moss); }
.ws-balk { position: absolute; top: 0; height: 22px; background: var(--c-forest); border-radius: 3px; transition: width 0.4s ease; }
.ws-balk.is-neg { background: var(--c-moss); opacity: 0.55; }
.ws-getal { font-size: 22px; font-variant-numeric: tabular-nums; }
@container dia (max-width: 700px) {
  .ws-rij { grid-template-columns: 100px minmax(0, 1fr) 40px; column-gap: 10px; }
}
</style>
