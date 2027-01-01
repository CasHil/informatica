<script setup lang="ts">
/**
 * Waarom een proportionele regeling onder het doel blijft hangen. Bij elke klik hoort een
 * kamertemperatuur; je ziet twee balken: wat de regelaar vraagt (KP maal de fout, tussen 0
 * en 100) en wat de verwarming minimaal nodig heeft om de temperatuur vast te houden
 * (3 maal het verschil met buiten, want de kamer verliest 0,03 graden per graad verschil
 * en de verwarming levert 0,01 graden per procent). Het beeld hangt alleen af van het
 * kliknummer. Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { BUITEN, DOEL, begrens, komma } from './kamer'

const props = withDefaults(defineProps<{ kp?: number; temperaturen?: number[] }>(),
  { kp: 40, temperaturen: () => [18, 19, 19.3, 20] })

const { $clicks } = useSlideContext()
const klik = computed(() => Math.min($clicks.value ?? 0, props.temperaturen.length))
const rijen = computed(() => props.temperaturen.map((t) => {
  const vraagt = begrens(props.kp * (DOEL - t))
  const nodig = 3 * (t - BUITEN)
  const verschil = vraagt - nodig
  const uitkomst = Math.abs(verschil) < 0.5 ? 'blijft gelijk' : verschil > 0 ? 'stijgt' : 'daalt'
  return { t, vraagt, nodig, uitkomst }
}))
const nu = computed(() => (klik.value > 0 ? rijen.value[klik.value - 1] : null))
</script>

<template>
  <div class="ev">
    <div class="ev-tabel">
      <div class="ev-kop"><span>kamer</span><span>regelaar vraagt</span><span>nodig om te blijven</span><span>de temperatuur</span></div>
      <div v-for="(r, i) in rijen" :key="i" class="ev-rij" :class="{ 'is-open': klik > i, 'is-nu': klik === i + 1 }">
        <b class="ev-t">{{ komma(r.t) }}</b>
        <span class="ev-balkvak"><i class="ev-balk is-vraagt" :style="{ width: r.vraagt + '%' }" /><em>{{ Math.round(r.vraagt) }}</em></span>
        <span class="ev-balkvak"><i class="ev-balk is-nodig" :style="{ width: r.nodig + '%' }" /><em>{{ Math.round(r.nodig) }}</em></span>
        <span class="ev-uit" :class="{ 'is-evenwicht': r.uitkomst === 'blijft gelijk' }">{{ r.uitkomst }}</span>
      </div>
    </div>
    <p class="ev-zin" v-if="nu">
      <template v-if="nu.uitkomst === 'blijft gelijk'">Vraag en nodig zijn gelijk: dit is waar de kamer blijft.</template>
      <template v-else-if="nu.t >= DOEL">Op het doel vraagt de regelaar niets, maar de kamer verliest wel warmte.</template>
      <template v-else-if="nu.uitkomst === 'stijgt'">De verwarming levert meer dan er wegloopt: de kamer wordt warmer.</template>
      <template v-else>Er loopt meer warmte weg dan de verwarming levert: de kamer koelt af.</template>
    </p>
  </div>
</template>

<style>
.ev { margin-top: 10px; }
.ev-tabel { display: flex; flex-direction: column; gap: 10px; }
.ev-kop, .ev-rij { display: grid; grid-template-columns: 90px 1fr 1fr 190px; column-gap: 18px; align-items: center; }
.ev-kop { font-size: 17px; color: var(--c-moss); font-weight: 700; }
.ev-rij { opacity: 0; transition: opacity 0.2s; }
.ev-rij.is-open { opacity: 1; }
.ev-rij.is-open:not(.is-nu) .ev-t, .ev-rij.is-open:not(.is-nu) .ev-uit { color: var(--c-muted); font-weight: 400; }
.ev-rij.is-open:not(.is-nu) .ev-balkvak { background: #d0dcde; box-shadow: inset 0 0 0 2px var(--c-muted); }
.ev-rij.is-nu { opacity: 1; }
.ev-t { font-size: 34px; color: var(--c-forest); }
.ev-balkvak { position: relative; height: 34px; background: var(--c-track); border-radius: var(--r-sm); display: block; }
.ev-balk { position: absolute; left: 0; top: 0; bottom: 0; border-radius: var(--r-sm); display: block; }
.ev-balk.is-vraagt { background: var(--c-moss); }
.ev-balk.is-nodig { background: var(--c-sunflower); }
.ev-balkvak em { position: absolute; left: 10px; top: 0; line-height: 34px; font-style: normal; font-weight: 700; font-size: 20px; color: var(--c-ink); background: color-mix(in srgb, var(--c-cream) 85%, transparent); padding: 0 6px; border-radius: 4px; }
.ev-uit { font-size: 26px; font-weight: 700; color: var(--c-forest); }
.ev-rij.is-open .ev-uit.ev-uit.is-evenwicht { color: var(--c-ink); background: var(--c-sunflower); padding: 0 10px; border-radius: var(--r-sm); width: fit-content; }
.ev-zin { font-size: 22px; margin-top: 28px; color: var(--c-forest); }
</style>
