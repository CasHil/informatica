<script setup lang="ts">
/**
 * Een zwart-wit plaatje van 24 bij 12 pixels, rij voor rij omgezet in stukken (run-length).
 * Het beeld hangt alleen af van het kliknummer (zet `clicks: 4` op de slide):
 *   klik 0: alleen het plaatje en het aantal bits (288)
 *   klik 1: de eerste drie rijen als stukken
 *   klik 2: de eerste acht rijen
 *   klik 3: alle rijen
 *   klik 4: het totaal: aantal getallen maal 5 bits, naast de 288 bits van het plaatje
 *
 *   <RunBeeld />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { BITS_PER_GETAL, BREEDTE, HOOGTE, platen, stukken } from './platen'

const props = withDefaults(defineProps<{ plaat?: string }>(), { plaat: 'huis' })

const { $clicks } = useSlideContext()
const klik = computed(() => Math.min($clicks.value ?? 0, 4))
const rijen = computed(() => platen[props.plaat])
const zichtbaar = computed(() => [0, 3, 8, HOOGTE, HOOGTE][klik.value])
const lijst = computed(() => rijen.value.map(r => stukken(r)))
const getallen = computed(() => lijst.value.slice(0, zichtbaar.value).reduce((s, l) => s + l.length, 0))
const totaal = computed(() => lijst.value.reduce((s, l) => s + l.length, 0))
const pixels = BREEDTE * HOOGTE
</script>

<template>
  <div class="rb">
    <div class="rb-hoofd">
      <div class="rb-plaat" :style="{ gridTemplateColumns: `repeat(${BREEDTE}, var(--rb-px, 22px))` }">
        <template v-for="(rij, r) in rijen" :key="r">
          <span
            v-for="(teken, c) in rij"
            :key="r + '-' + c"
            class="rb-pixel"
            :class="{ 'is-zwart': teken === '#', 'is-rij': r < zichtbaar }"
          />
        </template>
      </div>
      <div class="rb-lijst">
        <div v-for="(l, r) in lijst" :key="r" class="rb-regel" :class="{ 'is-uit': r >= zichtbaar }">
          <span
            v-for="(n, i) in l"
            :key="i"
            class="rb-chip"
            :class="i % 2 === 1 ? 'is-zwart' : 'is-wit'"
          >{{ n }}</span>
        </div>
      </div>
    </div>
    <p class="rb-tel">
      <span>{{ pixels }} pixels, 1 bit per pixel: <b>{{ pixels }} bits</b></span>
      <span v-if="klik >= 1 && klik < 4">getallen tot nu toe: <b>{{ getallen }}</b></span>
      <span v-if="klik >= 4" class="is-nu">{{ totaal }} getallen van 5 bits: <b>{{ totaal * BITS_PER_GETAL }} bits</b></span>
    </p>
    <p v-if="klik >= 1" class="les-bijschrift">Elke rij begint met wit. Het eerste getal mag 0 zijn.</p>
  </div>
</template>

<style>
.rb-hoofd { display: flex; gap: 36px; align-items: flex-start; margin-top: 6px; }
.rb-plaat { display: grid; gap: 1px; background: var(--c-sage); padding: 1px; width: max-content; }
.rb-pixel { width: 22px; height: 22px; background: var(--c-cream); }
.rb-pixel.is-zwart { background: var(--c-forest-deep); }
.rb-lijst { display: flex; flex-direction: column; gap: 1px; }
.rb-regel { height: 22px; display: flex; gap: 3px; align-items: center; transition: opacity 0.3s ease; }
.rb-regel.is-uit { opacity: 0; }
.rb-chip { min-width: 30px; height: 22px; line-height: 22px; text-align: center; font-family: var(--f-mono); font-size: 18px; font-weight: 700; border-radius: 3px; padding: 0 2px; }
.rb-chip.is-wit { background: var(--c-cream); color: var(--c-ink); box-shadow: inset 0 0 0 1.5px var(--c-moss); }
.rb-chip.is-zwart { background: var(--c-forest-deep); color: var(--c-cream); }
.rb-tel { display: flex; gap: 40px; font-size: 24px; margin: 12px 0 0; max-width: 860px; white-space: nowrap; }
.rb-tel b { font-family: var(--f-mono); }
.rb-tel .is-nu { background: var(--c-sunflower); color: var(--c-ink); border-radius: var(--r-sm); padding: 0 10px; }
@container dia (max-width: 700px) {
  .rb-hoofd { flex-direction: column; gap: 12px; }
  .rb-plaat { --rb-px: minmax(0, 1fr); width: 100%; max-width: 440px; }
  .rb-pixel { width: auto; height: auto; aspect-ratio: 1; }
  .rb-tel { flex-direction: column; gap: 6px; white-space: normal; font-size: 22px; }
}
</style>
