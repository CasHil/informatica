<script setup lang="ts">
/**
 * Verken de wet van Fitts. Twee schuifjes: afstand D en breedte W (in mm). Het doel verschijnt
 * op schaal; de moeilijkheid ID = log2(D/W + 1) en een voorbeeldtijd MT = a + b * ID staan erbij.
 * Met `metRand` komt er een knop "Doel aan de rand" bij: de cursor stopt aan de rand van het
 * scherm, dus je kunt niet te ver schieten; dat rekenen we als een heel breed doel.
 * a = 0,1 s en b = 0,12 s per bit zijn voorbeeldwaarden; echte waarden hangen van het apparaat af.
 */
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{ metRand?: boolean }>(), { metRand: false })
const d = ref(120)
const w = ref(20)
const rand = ref(false)
const A = 0.1
const B = 0.12

const wEff = computed(() => (rand.value ? 200 : w.value))
const verhouding = computed(() => d.value / wEff.value)
const id = computed(() => Math.log2(verhouding.value + 1))
const tijd = computed(() => A + B * id.value)
const fmt = (x: number, n = 2) => x.toFixed(n).replace('.', ',')
const schaal = 2.8 // pixels per mm
const doelBreedte = computed(() => (rand.value ? 60 : w.value * schaal))
const doelLinks = computed(() => 40 + d.value * schaal - (rand.value ? 0 : w.value * schaal / 2))
</script>

<template>
  <div class="fit">
    <div class="fit-baan">
      <span class="fit-start" />
      <span class="fit-doel" :class="{ 'is-rand': rand }" :style="rand ? { right: '0px', width: '7.5%' } : { left: doelLinks / 8 + '%', width: doelBreedte / 8 + '%' }" />
    </div>
    <div class="fit-regels">
      <label>Afstand D <b>{{ d }} mm</b>
        <input v-model.number="d" type="range" min="20" max="220" step="10" @click.stop @keydown.stop />
      </label>
      <label>Breedte W <b>{{ w }} mm</b>
        <input v-model.number="w" type="range" min="4" max="60" step="2" :disabled="rand" @click.stop @keydown.stop />
      </label>
    </div>
    <div class="fit-uit">
      <p><span>D : W</span><b>{{ fmt(verhouding, 1) }}</b></p>
      <p><span>moeilijkheid (bits)</span><b>{{ fmt(id) }}</b></p>
      <p><span>voorbeeldtijd</span><b>{{ fmt(tijd) }} s</b></p>
    </div>
    <button v-if="props.metRand" class="les-knop" :class="{ 'is-stil': !rand }" @click.stop="rand = !rand">
      {{ rand ? 'Doel aan de rand: aan' : 'Doel aan de rand: uit' }}
    </button>
  </div>
</template>

<style>
.fit { display: flex; flex-direction: column; gap: 14px; width: 800px; }
.fit-baan { position: relative; width: 800px; height: 64px; background: #F3EDDD; border-radius: var(--r-sm); overflow: hidden; }
.fit-start { position: absolute; left: 28px; top: 20px; width: 24px; height: 24px; border-radius: 50%; background: var(--c-moss); }
.fit-doel { position: absolute; top: 0; height: 64px; background: var(--c-sunflower); transition: all 0.25s ease; }
.fit-regels { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; font-size: 22px; }
.fit-regels label { display: flex; flex-direction: column; gap: 4px; }
.fit-regels input[type=range] { width: 100%; accent-color: var(--c-forest); }
.fit-uit { display: flex; gap: 40px; }
.slidev-layout .fit-uit p { margin: 0; display: flex; flex-direction: column; font-size: 20px; }
.fit-uit b { font-size: 40px; color: var(--c-forest); font-variant-numeric: tabular-nums; }
@media (prefers-reduced-motion: reduce) { .fit-doel { transition: none; } }
@container dia (max-width: 700px) {
  .fit { width: 100%; }
  .fit-baan { width: 100%; }
  .fit-regels { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .fit-regels input[type=range] { height: 34px; }
  .fit-uit { flex-wrap: wrap; gap: 8px 24px; }
  .fit .les-knop { padding: 10px 14px; }
}
</style>
