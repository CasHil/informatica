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
const doelLinks = computed(() => 40 + d.value * schaal - doelBreedte.value / 2)
const wandLinks = computed(() => doelLinks.value + doelBreedte.value)
</script>

<template>
  <div class="fit">
    <div class="fit-baan">
      <span class="fit-start" />
      <span class="fit-doel" :style="{ left: doelLinks / 8 + '%', width: doelBreedte / 8 + '%' }" />
      <span v-if="rand" class="fit-wand" :style="{ left: wandLinks / 8 + '%' }">rand van het scherm</span>
    </div>
    <div class="fit-regels">
      <label><span>Afstand D <b>{{ d }} mm</b></span>
        <input v-model.number="d" type="range" min="20" max="220" step="10" @click.stop @keydown.stop />
      </label>
      <label><span>Breedte W <b>{{ rand ? wEff : w }} mm</b><template v-if="rand"> (zo telt de rand)</template></span>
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
.fit-baan { position: relative; width: 800px; height: 64px; background: var(--c-track); border-radius: var(--r-sm); overflow: hidden; }
.fit-start { position: absolute; left: 28px; top: 20px; width: 24px; height: 24px; border-radius: 50%; background: var(--c-moss); }
.fit-doel { position: absolute; top: 0; height: 64px; background: var(--c-sunflower); transition: all 0.25s ease; }
.fit-wand { position: absolute; top: 0; right: 0; height: 64px; box-sizing: border-box; padding: 6px 8px; overflow: hidden; background: var(--c-ink); color: var(--c-cream); font-size: 16px; line-height: 1.2; transition: left 0.25s ease; }
.fit-regels { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; font-size: 22px; }
.fit-regels label { display: flex; flex-direction: column; gap: 4px; }
.fit-regels input[type=range] { width: 100%; accent-color: var(--c-forest); }
.fit-uit { display: flex; gap: 40px; }
.slidev-layout .fit-uit p { margin: 0; display: flex; flex-direction: column; font-size: 20px; }
.fit-uit b { font-size: 40px; color: var(--c-forest); font-variant-numeric: tabular-nums; }
.fit .les-knop { align-self: flex-start; }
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
