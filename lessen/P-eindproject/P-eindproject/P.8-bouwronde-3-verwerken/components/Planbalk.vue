<script setup lang="ts">
/**
 * Een plan als trap: elke taak begint waar de vorige eindigt, op een tijdlijn van 0 tot 120
 * bouwminuten. De streep op 60 is de capaciteit (3 personen keer 20 minuten).
 * Stand 1 tot en met 7: de volgende taak komt erbij, met de geschatte minuten.
 * Stand 8: schattingen keer 1,5. Stand 9: wat past blijft staan, de rest valt af.
 * `basis` telt stappen die al gezet zijn (een tweede slide kan bij stand 7 beginnen).
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <Planbalk />                 zet `clicks: 9` op de slide
 *   <Planbalk :basis="7" />      zet `clicks: 2` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number; basis?: number }>(), { at: 1, basis: 0 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1) + props.basis)

const CAP = 60
const SCHAAL = 120
const taken = [
  { t: 'Hoofdletters negeren', min: 10 },
  { t: 'Fout bij aantal afvangen', min: 10 },
  { t: 'Menu: gekocht erbij', min: 6 },
  { t: 'Eenheid tonen', min: 8 },
  { t: 'Zoekfunctie', min: 40 },
  { t: 'Menu in kleur', min: 4 },
  { t: 'Bestellijst mailen', min: 60 },
]
const factor = computed(() => (stap.value >= 8 ? 1.5 : 1))
const rijen = computed(() => {
  let begin = 0
  return taken.map((x, i) => {
    const duur = x.min * factor.value
    const r = { t: x.t, min: duur, begin, eind: begin + duur, zicht: stap.value > i }
    begin += duur
    return r
  })
})
const valtAf = (r: { eind: number }) => stap.value >= 9 && r.eind > CAP
const pct = (m: number) => `${(Math.min(m, SCHAAL) / SCHAAL) * 100}%`
const reserve = computed(() => {
  const passend = rijen.value.filter((r) => r.eind <= CAP)
  return CAP - (passend.length ? passend[passend.length - 1].eind : 0)
})
</script>

<template>
  <div class="pb">
    <div class="pb-kop">
      <span class="pb-naam" />
      <span class="pb-as">
        <span class="pb-cap" :style="{ left: pct(CAP) }">60 bouwminuten</span>
      </span>
    </div>
    <div v-for="(r, i) in rijen" :key="i" class="pb-rij" :class="{ 'is-zicht': r.zicht, 'is-af': valtAf(r) }">
      <span class="pb-naam">{{ r.t }}</span>
      <span class="pb-as">
        <span class="pb-lijn" :style="{ left: pct(CAP) }" />
        <span class="pb-staaf" :class="{ 'is-over': stap < 9 && r.eind > CAP }" :style="{ left: pct(r.begin), width: `calc(${pct(r.eind)} - ${pct(r.begin)})` }">
          <span v-if="r.eind <= SCHAAL" class="pb-min">{{ r.min }}</span>
        </span>
      </span>
    </div>
    <p class="pb-zeg">
      <template v-if="stap >= 9">Past: de eerste vier, met {{ reserve }} minuten reserve. De rest valt af.</template>
      <template v-else-if="stap >= 8">Schattingen vallen tegen: elke schatting keer 1,5.</template>
      <template v-else>&nbsp;</template>
    </p>
  </div>
</template>

<style>
.pb { margin-top: 8px; }
.pb-kop, .pb-rij { display: grid; grid-template-columns: 250px 1fr; align-items: center; }
.pb-kop { height: 26px; }
.pb-rij { height: 38px; opacity: 0; transition: opacity 0.35s ease; }
.pb-rij.is-zicht { opacity: 1; }
.pb-rij.is-af .pb-naam { color: var(--c-muted); text-decoration: line-through; }
.pb-naam { font-size: 20px; font-weight: 700; color: var(--c-forest); }
.pb-as { position: relative; height: 100%; display: block; overflow: hidden; }
.pb-kop .pb-as { overflow: visible; }
.pb-cap { position: absolute; transform: translateX(-100%); padding-right: 6px; font-size: 18px; font-weight: 700; color: var(--c-moss); white-space: nowrap; }
.pb-lijn { position: absolute; top: 0; bottom: 0; width: 3px; background: var(--c-forest); z-index: 2; }
.pb-staaf {
  position: absolute; top: 7px; bottom: 7px; background: var(--c-moss); border-radius: 4px;
  transition: left 0.45s ease, width 0.45s ease; color: var(--c-cream);
  display: flex; align-items: center; justify-content: center; overflow: hidden;
}
.pb-staaf.is-over { background: var(--c-sunflower); color: var(--c-ink); }
.pb-min { font-size: 18px; font-weight: 700; }
.pb-rij.is-af .pb-staaf { background: transparent; color: var(--c-muted); outline: 2px dashed var(--c-muted); outline-offset: -2px; }
.slidev-layout p.pb-zeg { font-size: 22px; font-weight: 700; margin: 10px 0 0; min-height: 1.4em; color: var(--c-forest); }
</style>
