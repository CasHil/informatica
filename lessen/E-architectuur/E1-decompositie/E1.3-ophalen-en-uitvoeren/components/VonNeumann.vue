<script setup lang="ts">
/**
 * De Von Neumann-architectuur: een processor (besturing en rekeneenheid), één werkgeheugen
 * met opdrachten én gegevens, invoer en uitvoer, allemaal verbonden door één bus.
 * Stap 0: de onderdelen. 1: programma en gegevens in hetzelfde geheugen. 2: de besturing haalt een
 * opdracht op. 3: de rekeneenheid haalt een getal op. 4: invoer en uitvoer lopen ook via het geheugen.
 * 5: alles gaat over één bus, dat is het knelpunt. Het beeld hangt alleen af van het kliknummer.
 *
 *   <VonNeumann />            zet `clicks: 5` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const STAPPEN = 5
const stap = computed(() => Math.min(STAPPEN, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

/** Zes cellen van het geheugen: de eerste drie zijn opdrachten, de rest gegevens. */
const CELLEN = [
  { tekst: 'LAAD 4', opdracht: true },
  { tekst: 'TEL 5', opdracht: true },
  { tekst: 'STOP', opdracht: true },
  { tekst: '', opdracht: false },
  { tekst: '7', opdracht: false },
  { tekst: '5', opdracht: false },
]

const TEKSTEN = [
  'Bijna elke computer is zo gebouwd: een processor, een werkgeheugen, invoer en uitvoer. Een bus verbindt alles, als één gemeenschappelijke weg.',
  'Het programma (donker) en de gegevens (licht) staan in hetzelfde geheugen. Deze opbouw heet de Von Neumann-architectuur, naar de wiskundige John von Neumann die haar in 1945 beschreef.',
  'De besturing van de processor haalt de volgende opdracht op uit het geheugen, via de bus. Ze bepaalt wat er daarna gebeurt.',
  'De rekeneenheid rekent met een getal dat ook uit het geheugen komt, via dezelfde bus. De uitkomst gaat langs dezelfde weg terug.',
  'Wat je typt (invoer) komt via de bus in het geheugen. Wat het scherm laat zien (uitvoer) wordt uit het geheugen gehaald.',
  'Opdrachten en gegevens gebruiken samen één bus, dus ze moeten om beurten. De processor wacht dan op het geheugen. Dat knelpunt heet de Von Neumann-bottleneck.',
]
const tekst = computed(() => TEKSTEN[stap.value])

const besturingAan = computed(() => stap.value === 2)
const rekenAan = computed(() => stap.value === 3)
const geheugenAan = computed(() => stap.value >= 1 && stap.value <= 4)
const invoerAan = computed(() => stap.value === 4)
const busAan = (plek: 'proc' | 'mem' | 'in' | 'uit') => {
  if (stap.value === 5) return true
  if (stap.value === 2 || stap.value === 3) return plek === 'proc' || plek === 'mem'
  if (stap.value === 4) return plek === 'in' || plek === 'uit' || plek === 'mem'
  return false
}
const celAan = (i: number) => (stap.value === 2 && i === 0) || (stap.value === 3 && i === 4)
</script>

<template>
  <div class="vn">
    <div class="vn-veld">
      <div class="vn-doos vn-proc">
        <div class="vn-naam">Processor</div>
        <div class="vn-deel" :class="{ 'is-aan': besturingAan }">Besturing<span>haalt op, beslist</span></div>
        <div class="vn-deel" :class="{ 'is-aan': rekenAan }">Rekeneenheid<span>rekent</span></div>
      </div>
      <div class="vn-doos vn-mem" :class="{ 'is-aan': geheugenAan }">
        <div class="vn-naam">Werkgeheugen</div>
        <div class="vn-cellen">
          <div v-for="(c, i) in CELLEN" :key="i" class="vn-cel" :class="{ 'is-opdracht': c.opdracht && stap >= 1, 'is-aan': celAan(i) }">{{ c.tekst || '' }}</div>
        </div>
        <div class="vn-leg" :class="{ 'is-zichtbaar': stap >= 1 }"><span>opdrachten</span><span>gegevens</span></div>
      </div>
      <div class="vn-doos vn-in" :class="{ 'is-aan': invoerAan }">Invoer<span>toetsenbord, muis</span></div>
      <div class="vn-doos vn-uit" :class="{ 'is-aan': invoerAan }">Uitvoer<span>scherm, luidspreker</span></div>
      <div class="vn-bus" :class="{ 'is-aan': stap === 5 }"><b>bus</b></div>
      <div class="vn-steel vn-s-proc" :class="{ 'is-aan': busAan('proc') }"></div>
      <div class="vn-steel vn-s-mem" :class="{ 'is-aan': busAan('mem') }"></div>
      <div class="vn-steel vn-s-in" :class="{ 'is-aan': busAan('in') }"></div>
      <div class="vn-steel vn-s-uit" :class="{ 'is-aan': busAan('uit') }"></div>
    </div>
    <p class="vn-tekst">{{ tekst }}</p>
  </div>
</template>

<style>
.vn { width: 880px; margin-top: 4px; }
.vn-veld { position: relative; height: 314px; }
.vn-doos { position: absolute; box-sizing: border-box; border-radius: var(--r-sm); background: var(--c-sage); color: var(--c-ink); transition: box-shadow 300ms ease, background-color 300ms ease; }
.vn-naam { font-size: 20px; font-weight: 800; color: var(--c-forest); margin-bottom: 6px; }
.vn-proc { left: 10px; top: 0; width: 400px; height: 150px; padding: 10px 14px; }
.vn-proc .vn-deel { position: absolute; top: 46px; width: 170px; height: 88px; box-sizing: border-box; border-radius: 10px; background: var(--c-cream); padding: 10px; font-size: 20px; font-weight: 700; display: flex; flex-direction: column; transition: box-shadow 300ms ease, background-color 300ms ease; }
.vn-proc .vn-deel:nth-of-type(2) { left: 14px; }
.vn-proc .vn-deel:nth-of-type(3) { left: 216px; }
.vn-deel span, .vn-doos > span { font-size: 15px; font-weight: 400; margin-top: 4px; }
.vn-mem { left: 480px; top: 0; width: 390px; height: 150px; padding: 10px 14px; }
.vn-cellen { display: grid; grid-template-columns: repeat(6, 1fr); gap: 4px; margin-top: 6px; }
.vn-cel { height: 40px; box-sizing: border-box; border-radius: 6px; background: var(--c-cream); display: flex; align-items: center; justify-content: center; font-size: 15px; font-weight: 700; transition: background-color 400ms ease, color 400ms ease, box-shadow 300ms ease; }
.vn-cel.is-opdracht { background: var(--c-forest); color: var(--c-cream); }
.vn-leg { display: grid; grid-template-columns: 3fr 3fr; gap: 4px; margin-top: 6px; font-size: 15px; opacity: 0; transition: opacity 400ms ease; }
.vn-leg.is-zichtbaar { opacity: 1; }
.vn-leg span { text-align: center; }
.vn-in { left: 90px; top: 248px; width: 220px; height: 54px; padding: 6px 14px; font-size: 20px; font-weight: 800; color: var(--c-forest); display: flex; flex-direction: column; }
.vn-uit { left: 400px; top: 248px; width: 220px; height: 54px; padding: 6px 14px; font-size: 20px; font-weight: 800; color: var(--c-forest); display: flex; flex-direction: column; }
.vn-bus { position: absolute; left: 10px; top: 186px; width: 860px; height: 18px; border-radius: 9px; background: var(--c-moss); transition: background-color 300ms ease; display: flex; align-items: center; justify-content: center; }
.vn-bus b { font-size: 14px; color: var(--c-cream); letter-spacing: 0.1em; }
.vn-bus.is-aan { background: #a4262c; }
.vn-steel { position: absolute; width: 10px; background: var(--c-moss); transition: background-color 300ms ease; }
.vn-s-proc { left: 205px; top: 150px; height: 36px; }
.vn-s-mem { left: 670px; top: 150px; height: 36px; }
.vn-s-in { left: 195px; top: 204px; height: 44px; }
.vn-s-uit { left: 505px; top: 204px; height: 44px; }
.vn-steel.is-aan { background: #d62828; }
.vn-doos.is-aan, .vn-deel.is-aan, .vn-cel.is-aan { box-shadow: 0 0 0 4px #fffdf6, 0 0 0 7px #d62828; }
.slidev-layout p.vn-tekst { margin: 8px 0 0; font-size: 20px; line-height: 1.4; min-height: 3.6em; }
@media (prefers-reduced-motion: reduce) { .vn-doos, .vn-cel, .vn-bus, .vn-steel, .vn-leg { transition: none; } }
@container dia (max-width: 700px) {
  .vn { width: 100%; }
  /* de bus loopt omlaag aan de linkerkant, elk onderdeel hangt er met een stekker aan */
  .vn-veld { height: auto; display: grid; grid-template-columns: 24px 22px 1fr; row-gap: 14px; }
  .vn-bus { position: static; grid-column: 1; grid-row: 1 / 5; width: auto; height: auto; border-radius: 12px; writing-mode: vertical-rl; transform: rotate(180deg); }
  .vn-bus b { font-size: 16px; }
  .vn-steel { position: static; grid-column: 2; width: auto; height: 10px; align-self: center; }
  .vn-s-proc { grid-row: 1; } .vn-s-mem { grid-row: 2; } .vn-s-in { grid-row: 3; } .vn-s-uit { grid-row: 4; }
  .vn-doos { position: static; grid-column: 3; width: auto; height: auto; }
  .vn-proc { grid-row: 1; padding: 10px; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .vn-proc .vn-naam { grid-column: 1 / 3; margin-bottom: 0; }
  .vn-proc .vn-deel { position: static; width: auto; height: auto; min-height: 84px; }
  .vn-mem { grid-row: 2; padding: 10px 8px; }
  .vn-in { grid-row: 3; } .vn-uit { grid-row: 4; }
  .vn-deel span, .vn-doos > span { font-size: 16px; }
  .vn-cellen { gap: 3px; }
  .vn-cel { font-size: 16px; }
  .vn-leg { font-size: 16px; }
}
</style>
