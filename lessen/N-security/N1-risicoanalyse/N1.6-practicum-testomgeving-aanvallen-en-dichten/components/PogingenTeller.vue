<script setup lang="ts">
/**
 * Pogingen tellen in het eigen testprogramma van de les (alles verzonnen, niets echts):
 * links het programma zonder grens, rechts met een grens van drie pogingen.
 * Eén klik per stand. Het beeld hangt alleen af van het kliknummer. Zet `clicks: 3`.
 * Met `:grens="false"` staat alleen de linkerkant op de slide (voor de ontdekking).
 * De getallen kloppen met `raad_pin("sam")` in het lesplan: pin 4821, gevonden na 4822 pogingen.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

withDefaults(defineProps<{ grens?: boolean }>(), { grens: true })

const links = [
  { pin: '0000', n: 0, tekst: 'wacht' },
  { pin: '0002', n: 3, tekst: 'fout, fout, fout' },
  { pin: '0999', n: 1000, tekst: 'nog steeds fout' },
  { pin: '4821', n: 4822, tekst: 'Welkom sam', klaar: true },
]
const rechts = [
  { pin: '0000', n: 0, tekst: 'wacht' },
  { pin: '0002', n: 3, tekst: 'fout, fout, fout' },
  { pin: '', n: 3, tekst: 'Geblokkeerd', blok: true },
  { pin: '', n: 3, tekst: 'Geblokkeerd', blok: true },
]
const { $clicks } = useSlideContext()
const nu = computed(() => Math.min(3, $clicks.value ?? 0))
const l = computed(() => links[nu.value])
const r = computed(() => rechts[nu.value])
</script>

<template>
  <div class="pt" :class="{ 'is-een': !grens }">
    <div class="pt-kant">
      <b>Zonder grens</b>
      <div class="pt-scherm" :class="{ 'is-klaar': l.klaar }">
        <span class="pt-pin">{{ l.pin }}</span>
        <span class="pt-tekst">{{ l.tekst }}</span>
      </div>
      <div class="pt-teller">pogingen: <b>{{ l.n.toLocaleString('nl-NL') }}</b></div>
    </div>
    <div v-if="grens" class="pt-kant">
      <b>Na drie pogingen dicht</b>
      <div class="pt-scherm" :class="{ 'is-blok': r.blok }">
        <span class="pt-pin">{{ r.pin || '····' }}</span>
        <span class="pt-tekst">{{ r.tekst }}</span>
      </div>
      <div class="pt-teller">pogingen: <b>{{ r.n }}</b></div>
    </div>
  </div>
</template>

<style>
.pt { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; width: 860px; margin-top: 16px; }
.pt.is-een { grid-template-columns: 1fr; width: 420px; }
.pt-kant { display: flex; flex-direction: column; gap: 10px; }
.pt-kant > b { font-size: 26px; color: var(--c-forest); }
.pt-scherm { height: 130px; background: var(--c-forest); color: var(--c-cream); border-radius: var(--r-sm); padding: 14px 20px;
  display: flex; flex-direction: column; justify-content: center; gap: 6px; transition: background 0.4s ease; }
.pt-scherm.is-klaar { background: var(--c-sunflower); color: var(--c-forest-deep); }
.pt-scherm.is-blok { background: var(--c-moss); }
.pt-pin { font-family: var(--f-mono); font-size: 48px; font-weight: 700; letter-spacing: 0.1em; line-height: 1; }
.pt-tekst { font-size: 22px; }
.pt-teller { font-size: 24px; color: var(--c-ink); }
.pt-teller b { font-size: 32px; color: var(--c-forest); }
@container dia (max-width: 700px) {
  .pt { grid-template-columns: 1fr; gap: 20px; width: 100%; margin-top: 8px; }
  .pt.is-een { width: 100%; max-width: 420px; }
  .pt-scherm { height: auto; min-height: 110px; }
}
</style>
