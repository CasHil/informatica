<script setup lang="ts">
/**
 * Nagebootste micro:bit als invoer en uitvoer, voor lessen zonder hardware.
 * De docent bedient hem: links stuur je de sensoren aan (knoppen, schuiven), rechts zie je
 * wat het programma met de lampjes en de pinnen doet. Het programma is een gewone
 * functie die je in de slide schrijft; hij krijgt de invoer en geeft de uitvoer terug.
 * Het beeld hangt alleen af van wat je instelt, niet van het kliknummer.
 *
 *   <script setup>
 *   const programma = (inv) => ({
 *     leds: inv.a ? HART : LEEG,        // 25 getallen 0 tot 9, rij voor rij
 *     pin1: inv.licht < 60 ? 1023 : 0,  // 0 tot 1023
 *     zoemer: inv.b,                    // true of false
 *     tekst: 'licht ' + inv.licht,      // een regel onder het display
 *   })
 *   <\/script>
 *   <MicrobitSim :programma="programma" :invoer="['a', 'licht']" :uitvoer="['display', 'pin1']" />
 *
 * invoer, kies uit: 'a', 'b', 'temperatuur' (0 tot 40), 'licht' (0 tot 255), 'pin0' (0 tot 1023)
 * uitvoer, kies uit: 'display', 'pin1' (balk 0 tot 1023), 'zoemer', 'tekst'
 */
import { computed, reactive } from 'vue'

interface Invoer { a: boolean; b: boolean; temperatuur: number; licht: number; pin0: number }
interface Uitvoer { leds?: number[]; pin1?: number; zoemer?: boolean; tekst?: string }

const props = withDefaults(defineProps<{
  programma: (inv: Invoer) => Uitvoer
  invoer?: string[]
  uitvoer?: string[]
  begin?: Partial<Invoer>
  /** Eigen naam voor de pin0-schuif, bijvoorbeeld 'draaiknop (pin0)'. */
  pin0Naam?: string
}>(), {
  invoer: () => ['a', 'b'],
  uitvoer: () => ['display'],
  pin0Naam: 'pin0',
})

const inv = reactive<Invoer>({ a: false, b: false, temperatuur: 20, licht: 128, pin0: 0, ...props.begin })
const uit = computed<Uitvoer>(() => props.programma({ ...inv }))
const leds = computed(() => uit.value.leds ?? Array(25).fill(0))
const heeft = (naam: string) => props.invoer.includes(naam)
const toont = (naam: string) => props.uitvoer.includes(naam)
const metBord = computed(() => toont('display') || heeft('a') || heeft('b'))
</script>

<template>
  <div class="mb-sim" :class="{ 'is-zonder-bord': !metBord }">
    <div class="mb-kolom mb-in">
      <p class="mb-kop">Invoer</p>
      <div v-if="heeft('a') || heeft('b')" class="mb-knoppen">
        <button v-if="heeft('a')" class="mb-knop" :class="{ 'is-aan': inv.a }" @click.stop="inv.a = !inv.a">A</button>
        <button v-if="heeft('b')" class="mb-knop" :class="{ 'is-aan': inv.b }" @click.stop="inv.b = !inv.b">B</button>
      </div>
      <label v-if="heeft('temperatuur')" class="mb-schuif">
        <span>temperatuur <b>{{ inv.temperatuur }} °C</b></span>
        <input type="range" min="0" max="40" v-model.number="inv.temperatuur" @click.stop />
      </label>
      <label v-if="heeft('licht')" class="mb-schuif">
        <span>licht <b>{{ inv.licht }}</b> van 255</span>
        <input type="range" min="0" max="255" v-model.number="inv.licht" @click.stop />
      </label>
      <label v-if="heeft('pin0')" class="mb-schuif">
        <span>{{ pin0Naam }} <b>{{ inv.pin0 }}</b> van 1023</span>
        <input type="range" min="0" max="1023" v-model.number="inv.pin0" @click.stop />
      </label>
    </div>

    <div v-if="metBord" class="mb-bord">
      <div class="mb-leds" v-if="toont('display')">
        <span v-for="(h, i) in leds" :key="i" class="mb-led" :style="{ opacity: 0.12 + (h / 9) * 0.88 }" />
      </div>
      <div class="mb-ab" v-if="heeft('a') || heeft('b')">
        <span class="mb-bol" :class="{ 'is-aan': inv.a }">A</span>
        <span class="mb-bol" :class="{ 'is-aan': inv.b }">B</span>
      </div>
    </div>

    <div v-if="toont('pin1') || toont('zoemer') || toont('tekst')" class="mb-kolom mb-uit">
      <p class="mb-kop">Uitvoer</p>
      <div v-if="toont('pin1')" class="mb-balk">
        <span>pin1 <b>{{ Math.round(uit.pin1 ?? 0) }}</b> van 1023</span>
        <div class="mb-balk-vak"><div class="mb-balk-vul" :style="{ width: `${((uit.pin1 ?? 0) / 1023) * 100}%` }" /></div>
      </div>
      <p v-if="toont('zoemer')" class="mb-zoemer" :class="{ 'is-aan': uit.zoemer }">zoemer: <b>{{ uit.zoemer ? 'aan' : 'uit' }}</b></p>
      <p v-if="toont('tekst') || uit.tekst" class="mb-tekst">{{ uit.tekst }}</p>
    </div>
  </div>
</template>

<style>
.mb-sim {
  display: grid;
  grid-template-columns: 270px 280px 1fr;
  gap: 32px;
  align-items: start;
  margin-top: 8px;
  font-size: 20px;
}
.mb-sim.is-zonder-bord { grid-template-columns: 340px 1fr; }
.is-zonder-bord .mb-tekst { font-size: 34px !important; }
.mb-kop { font-size: 18px; font-weight: 700; color: var(--c-moss); margin: 0 0 10px; }
.mb-knoppen { display: flex; gap: 12px; margin-bottom: 12px; }
.mb-knop {
  font-family: var(--f-sans);
  font-size: 26px;
  font-weight: 900;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  border: 0;
  cursor: pointer;
  color: var(--c-forest);
  background: var(--c-sage);
}
.mb-knop.is-aan { color: var(--c-cream); background: var(--c-forest); }
.mb-schuif { display: block; margin-bottom: 14px; }
.mb-schuif span { display: block; margin-bottom: 4px; }
.mb-schuif input { width: 100%; accent-color: var(--c-forest); }
.mb-bord {
  background: var(--c-forest);
  border-radius: 22px;
  padding: 22px 22px 16px;
  width: 280px;
  box-sizing: border-box;
}
.mb-leds { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; }
.mb-led {
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--c-sunflower);
  transition: opacity 0.12s;
}
.mb-ab { display: flex; justify-content: space-between; margin-top: 18px; }
.mb-bol {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-weight: 900;
  color: var(--c-forest);
  background: var(--c-sage);
}
.mb-bol.is-aan { background: var(--c-sunflower); }
.mb-balk-vak { height: 22px; background: var(--c-sage); border-radius: 11px; overflow: hidden; margin-top: 4px; }
.mb-balk-vul { height: 100%; background: var(--c-forest); transition: width 0.12s; }
.mb-zoemer { margin: 16px 0 0; }
.mb-zoemer.is-aan b { color: var(--c-moss); }
.slidev-layout p.mb-tekst { font-size: 24px; font-weight: 700; margin-top: 16px; color: var(--c-forest); }
@container dia (max-width: 700px) {
  .mb-sim, .mb-sim.is-zonder-bord { grid-template-columns: minmax(0, 1fr); gap: 20px; }
  .mb-bord { width: 280px; max-width: 100%; margin: 0 auto; }
  .mb-kop { font-size: 18px; }
  .mb-schuif input { min-height: 34px; }
}
@media (prefers-reduced-motion: reduce) {
  .mb-led, .mb-balk-vul { transition: none; }
}
</style>
