<script setup lang="ts">
/**
 * Het hangslot-idee in vijf stappen: Sam stuurt een open slot, Noor sluit er een kistje mee,
 * alleen Sams sleutel opent het. Eén klik per stap; het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, $clicks.value ?? 0))

const teksten = [
  'Sam maakt een slot en een sleutel. De sleutel blijft bij Sam.',
  'Sam stuurt het open slot naar Noor. De meeluisteraar ziet het ook, en dat is niet erg.',
  'Noor stopt haar bericht in een kistje en klikt het slot dicht.',
  'Het kistje reist. De meeluisteraar ziet alleen een kistje op slot.',
  'Sam opent het kistje met zijn sleutel. Alleen hij kan dat.',
]
const ziet = ['niets', 'een open slot', 'niets nieuws', 'een kistje op slot, dat hij niet open krijgt', 'niets nieuws']

/** Waar het slot of kistje staat: links bij Noor, in het midden onderweg, rechts bij Sam. */
const plek = computed(() => [700, 20, 20, 360, 700][stap.value])
const kistje = computed(() => stap.value >= 2)
const dicht = computed(() => stap.value >= 2 && stap.value <= 3)
const kopie = computed(() => stap.value === 1)
</script>

<template>
  <div class="hs">
    <div class="hs-naam" style="left: 0">Noor</div>
    <div class="hs-naam" style="left: 700px">Sam</div>
    <div class="hs-naam is-mee">meeluisteraar</div>
    <div class="hs-lijn" />

    <div class="hs-sleutel">sleutel van Sam</div>

    <div class="hs-ding" :style="{ left: `${plek}px` }">
      <div v-if="kistje" class="hs-kist">bericht</div>
      <div class="hs-slot" :class="{ 'is-dicht': dicht }">{{ dicht ? 'slot dicht' : 'slot open' }}</div>
    </div>
    <div class="hs-ding is-kopie" :class="{ 'is-aan': kopie }" style="left: 360px">
      <div class="hs-slot">kopie van het slot</div>
    </div>

    <div class="hs-ziet">De meeluisteraar ziet: <b>{{ ziet[stap] }}</b></div>
  </div>
  <p class="hs-zin">{{ teksten[stap] }}</p>
</template>

<style>
.hs { position: relative; width: 880px; height: 270px; margin-top: 8px; }
.hs-naam { position: absolute; top: 0; width: 180px; font-size: 26px; font-weight: 900; color: var(--c-forest); }
.hs-naam.is-mee { top: 190px; left: 300px; width: 280px; font-size: 22px; color: var(--c-moss); text-align: center; }
.hs-lijn { position: absolute; top: 120px; left: 130px; width: 620px; height: 4px; background: var(--c-sage); }
.hs-sleutel {
  position: absolute; left: 700px; top: 40px; padding: 4px 10px; font-size: 18px; font-weight: 700;
  background: var(--c-forest); color: var(--c-cream); border-radius: var(--r-sm);
}
.hs-ding {
  position: absolute; top: 80px; width: 170px; display: flex; flex-direction: column; align-items: stretch; gap: 4px;
  transition: left 0.8s cubic-bezier(0.65, 0, 0.35, 1);
}
.hs-kist { padding: 12px 8px; text-align: center; font-size: 20px; font-weight: 700; background: var(--c-sage); border-radius: var(--r-sm); }
.hs-slot {
  padding: 4px 8px; text-align: center; font-size: 18px; font-weight: 700;
  color: var(--c-ink); box-shadow: inset 0 0 0 2px var(--c-sunflower); border-radius: var(--r-sm);
}
.hs-slot.is-dicht { background: var(--c-sunflower); }
.hs-ding.is-kopie { top: 150px; opacity: 0; transition: opacity 0.4s ease; }
.hs-ding.is-kopie.is-aan { opacity: 1; }
.hs-ziet { position: absolute; top: 225px; left: 0; width: 880px; font-size: 22px; }
.slidev-layout p.hs-zin { font-size: var(--t-body); min-height: 2.6em; max-width: 848px; margin-top: 4px; }
</style>
