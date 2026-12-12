<script setup lang="ts">
/**
 * Wat gebeurt er als je in een app op Opslaan drukt? Drie lagen, een aanvraag naar beneden en een antwoord omhoog.
 * Eén klik per denkstap; onder het plaatje staat de gedachte van de docent. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 5` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 5))

const lagen = [
  { naam: 'Toepassingslaag', wie: 'Foto-app' },
  { naam: 'Logische laag', wie: 'Besturingssysteem' },
  { naam: 'Fysieke laag', wie: 'Opslag' },
]
/** Wat elke laag in stap s zegt (null: stil). */
const zegt: (string | null)[][] = [
  [null, null, null],
  ['Opslaan: foto.jpg', null, null],
  [null, 'Mag dit? Is er plek? Welke map?', null],
  [null, null, 'Schrijf op blok 120'],
  [null, 'Gelukt', null],
  ['Opgeslagen', null, null],
]
const gedachte = [
  'De app wil een foto bewaren. Mag hij zelf bij de schijf? Voorspel.',
  'De app mag niet zelf bij de opslag. Hij vraagt het besturingssysteem.',
  'Het besturingssysteem kijkt: mag dit programma schrijven, is er plek, in welke map?',
  'Pas dan geeft het besturingssysteem de opdracht aan de opslag zelf.',
  'De opslag meldt: klaar. Het besturingssysteem noteert waar de foto staat.',
  'Het besturingssysteem meldt de app dat het gelukt is.',
]
/** Pijl tussen laag 0-1 en 1-2: richting per stap ('neer', 'op' of null). */
const pijl = [
  [null, null], ['neer', null], [null, null], [null, 'neer'], [null, 'op'], ['op', null],
] as ('neer' | 'op' | null)[][]
</script>

<template>
  <div class="kt">
    <template v-for="(l, i) in lagen" :key="i">
      <div class="kt-laag" :class="{ 'is-aan': zegt[stap][i] !== null, 'is-os': i === 1 }">
        <div class="kt-wie">
          <span class="kt-laagnaam">{{ l.naam }}</span>
          <b>{{ l.wie }}</b>
        </div>
        <div class="kt-zegt">{{ zegt[stap][i] ?? '' }}</div>
      </div>
      <div v-if="i < 2" class="kt-pijl" :class="pijl[stap][i] ? `is-${pijl[stap][i]}` : ''">
        <span>{{ pijl[stap][i] === 'neer' ? '↓' : pijl[stap][i] === 'op' ? '↑' : '' }}</span>
      </div>
    </template>
    <p class="kt-gedachte">{{ gedachte[stap] }}</p>
  </div>
</template>

<style>
.kt { margin-top: 6px; max-width: 860px; }
.kt-laag {
  display: grid; grid-template-columns: 330px 1fr; align-items: center; gap: 16px;
  background: var(--c-sage); border-radius: var(--r-sm); padding: 8px 18px; height: 62px;
  transition: background-color 0.3s ease;
}
.kt-laag.is-os { background: var(--c-moss); color: var(--c-cream); }
.kt-laag.is-aan { background: var(--c-sunflower); color: var(--c-ink); }
.kt-wie { display: flex; flex-direction: column; line-height: 1.15; }
.kt-laagnaam { font-size: 15px; }
.kt-wie b { font-size: 24px; }
.kt-zegt { font-size: 22px; font-weight: 700; }
.kt-pijl { height: 28px; text-align: center; font-size: 26px; line-height: 28px; font-weight: 900; color: var(--c-forest); }
.slidev-layout p.kt-gedachte { font-size: var(--t-body); min-height: 2.6em; margin-top: 12px; }
@container dia (max-width: 700px) {
  .kt { max-width: 100%; }
  .kt-laag { grid-template-columns: 1fr; gap: 2px; height: 116px; padding: 8px 14px; align-content: center; }
  .kt-laagnaam { font-size: 16px; }
  .kt-wie b { font-size: 22px; }
  .kt-zegt { font-size: 20px; line-height: 1.2; min-height: 2.4em; }
}
</style>
