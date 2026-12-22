<script setup lang="ts">
/**
 * Het scherpe plekje van je oog. Beweeg de muis over de pagina: alleen een kleine
 * cirkel is scherp, de rest is wazig. "Speel blik af" laat zien hoe een blik echt
 * beweegt: een paar sprongen, steeds even stil. Teacher-operated.
 */
import { computed, onBeforeUnmount, ref, inject, type Ref } from 'vue'
import Webwinkel from './Webwinkel.vue'
// Speed of the explorer on /vis/ pages (always 1 in the deck).
const snelheid = inject<Ref<number>>(Symbol.for('vis-snelheid'), ref(1))

const stageB = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960)) // 960 in the deck
const smal = computed(() => stageB.value < 700)
const W = computed(() => (smal.value ? Math.max(300, stageB.value - 40) : 800))

const x = ref(520)
const y = ref(240)
const alles = ref(false)
const speelt = ref(false)
const sprongen = ref(0)
const wrap = ref<HTMLElement | null>(null)
let id: ReturnType<typeof setInterval> | undefined

// Een voorspelde blik over de pagina (plaatsen in pixels van de pagina).
const padBreed = [[470, 241], [500, 80], [425, 134], [190, 180], [470, 199], [470, 241]]
const padSmal = [[217, 251], [150, 63], [220, 115], [92, 152], [270, 199], [217, 251]]
const xs = computed(() => Math.min(x.value, W.value - 34))
const pad = computed(() => (smal.value ? padSmal : padBreed))

function beweeg(e: PointerEvent) {
  if (speelt.value || !wrap.value) return
  const r = wrap.value.getBoundingClientRect()
  const f = wrap.value.offsetWidth / r.width
  x.value = (e.clientX - r.left) * f
  y.value = (e.clientY - r.top) * f
}

function speel() {
  if (speelt.value) return
  speelt.value = true
  sprongen.value = 0
  let i = 0
  const stap = () => {
    ;[x.value, y.value] = pad.value[i]
    sprongen.value = i
    i++
    if (i >= pad.value.length) {
      clearInterval(id)
      speelt.value = false
    }
  }
  stap()
  id = setInterval(stap, 600 / snelheid.value)
}
onBeforeUnmount(() => clearInterval(id))
</script>

<template>
  <div class="blik">
    <div ref="wrap" class="blik-wrap" @pointermove="beweeg" @pointerdown="beweeg">
      <Webwinkel beter class="blik-onder" :class="{ 'is-scherp': alles }" />
      <Webwinkel beter class="blik-boven" :style="{ clipPath: alles ? 'none' : `circle(34px at ${xs}px ${y}px)` }" />
      <div v-if="!alles" class="blik-rand" :style="{ left: xs - 34 + 'px', top: y - 34 + 'px' }" />
    </div>
    <div class="blik-rij">
      <button class="les-knop" @click.stop="speel()">Speel blik af</button>
      <button class="les-knop" :class="{ 'is-stil': !alles }" @click.stop="alles = !alles">{{ alles ? 'Maak weer wazig' : 'Alles scherp' }}</button>
      <span class="les-bijschrift" style="margin: 0">De cirkel is je scherpe plekje, op schaal.</span>
    </div>
  </div>
</template>

<style>
.blik-wrap { position: relative; width: 800px; height: 340px; cursor: none; }
.blik-onder { filter: blur(7px) grayscale(0.6); transition: filter 0.4s; }
.blik-onder.is-scherp { filter: none; }
.blik-boven { position: absolute !important; left: 0; top: 0; }
.blik-rand { position: absolute; width: 68px; height: 68px; border-radius: 50%; box-shadow: 0 0 0 3px var(--c-ink); pointer-events: none; }
.blik-rij { display: flex; gap: 10px; align-items: center; margin-top: 8px; }
@container dia (max-width: 700px) {
  .blik-wrap { width: 100%; height: 345px; touch-action: none; }
  .blik-rij { flex-wrap: wrap; }
  .blik-rij .les-knop { padding: 10px 16px; }
}
</style>
