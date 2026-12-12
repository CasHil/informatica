<script setup lang="ts">
/**
 * Een tijdlijn van 10:00 tot 11:10 voor één resolver met een TTL van 1 uur.
 * Elke klik voegt één gebeurtenis toe. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 5` op de slide.
 *
 *   <TtlLijn />
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })

// Breedte van het podium: 960 in de dia's. Op een smalle telefoon krijgt de tekening de breedte van het podium.
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => breedte.value < 700)
const W = computed(() => (smal.value ? breedte.value - 40 : 848))
const L = computed(() => (smal.value ? 26 : 40))
const B = computed(() => (smal.value ? W.value - 52 : 780))
const min = (t: number) => L.value + (t / 70) * B.value   // t = minuten na 10:00
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 5))
const zinnen = [
  'Een resolver zoekt het adres van www.fietsclub.example op. Hij onthoudt het.',
  'Om 10:00 leert hij 203.0.113.50 en onthoudt het een uur: de TTL is 3600 seconden.',
  'Om 10:20 krijgt de fietsclub een nieuw adres: 203.0.113.60.',
  'Om 10:30 vraagt Noor het adres. De resolver kijkt in zijn geheugen en geeft het oude adres.',
  'Om 11:00 is de tijd op. De resolver vergeet het adres.',
  'Om 11:05 vraagt Daan het adres. De resolver vraagt het opnieuw en krijgt het nieuwe adres.',
]
const ticks = [0, 10, 20, 30, 40, 50, 60, 70]
const label = (t: number) => `${10 + Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`
</script>

<template>
  <div class="ttl">
    <svg :viewBox="`0 0 ${W} 250`" :width="W" height="250" role="img" aria-label="Tijdlijn met de geldigheidsduur (TTL) van een DNS-antwoord">
      <line :x1="min(0)" :x2="min(70)" y1="170" y2="170" stroke="var(--c-forest)" stroke-width="3" />
      <g v-for="t in ticks" :key="t">
        <line :x1="min(t)" :x2="min(t)" y1="164" y2="176" stroke="var(--c-forest)" stroke-width="3" />
        <text :x="min(t)" y="198" text-anchor="middle" class="ttl-t is-klein">{{ label(t) }}</text>
      </g>
      <!-- geheugen -->
      <rect v-if="stap >= 1" :x="min(0)" y="118" :width="min(60) - min(0)" :height="smal ? 40 : 30" rx="4" fill="var(--c-sage)" />
      <text v-if="stap >= 1 && !smal" :x="min(0) + 10" y="139" class="ttl-t">geheugen van de resolver: .50 (TTL 1 uur)</text>
      <text v-if="stap >= 1 && smal" :x="min(0) + 6" y="130" class="ttl-t">geheugen van de resolver:<tspan :x="min(0) + 6" dy="18">.50 (TTL 1 uur)</tspan></text>
      <!-- nieuw adres -->
      <g v-if="stap >= 2">
        <line :x1="min(20)" :x2="min(20)" y1="58" y2="118" stroke="var(--c-ink)" stroke-width="2" stroke-dasharray="6 5" />
        <line :x1="min(20)" :x2="min(20)" y1="150" y2="164" stroke="var(--c-ink)" stroke-width="2" />
        <rect :x="min(20) - (smal ? 100 : 118)" y="30" :width="smal ? 200 : 236" height="28" rx="4" fill="var(--c-sunflower)" />
        <text :x="min(20)" y="50" text-anchor="middle" class="ttl-t">10:20 nieuw adres .60</text>
      </g>
      <g v-if="stap >= 3">
        <circle :cx="min(30)" cy="170" r="9" fill="var(--c-forest)" />
        <text :x="min(30)" y="226" text-anchor="middle" class="ttl-t">Noor: .50 (oud)</text>
      </g>
      <g v-if="stap >= 4">
        <line :x1="min(60)" :x2="min(60)" y1="110" y2="164" stroke="var(--c-moss)" stroke-width="3" />
        <text :x="min(60)" y="104" text-anchor="middle" class="ttl-t">geheugen leeg</text>
      </g>
      <g v-if="stap >= 5">
        <circle :cx="min(65)" cy="170" r="9" fill="var(--c-sunflower)" />
        <text :x="min(65) + 24" y="226" text-anchor="end" class="ttl-t">Daan: .60 (nieuw)</text>
      </g>
    </svg>
    <p class="ttl-zin">{{ zinnen[stap] }}</p>
  </div>
</template>

<style>
.ttl { margin-top: 4px; }
.ttl-t { font-size: 17px; font-weight: 700; fill: var(--c-ink); font-family: var(--f-sans); }
.ttl-t.is-klein { fill: var(--c-moss); font-size: 15px; }
.slidev-layout p.ttl-zin { font-size: 22px; min-height: 2.6em; margin-top: 6px; max-width: 848px; }
@container dia (max-width: 700px) {
  .ttl-t, .ttl-t.is-klein { font-size: 16px; }
  .slidev-layout p.ttl-zin { max-width: 100%; }
}
</style>
