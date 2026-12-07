<script setup lang="ts">
/**
 * Twee keer dezelfde taak in de voorraadhulp (de taak: drie pakken melk invoeren).
 * Klik 1: de maker bedient het programma, alles gaat goed. Klik 2 tot en met 5: Dewi, de
 * gebruiker, doet dezelfde taak, één stap per klik; waar ze blijft haken is geel.
 * Klik 6: de optelling. Het beeld hangt alleen af van het kliknummer.
 *
 *   <DemoLogboek />       zet `clicks: 6` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))

const maker = [
  'Kiest 2: levering',
  'Typt melk',
  'Typt 3',
  'Ziet: melk 15',
]
const gebruiker = [
  { wat: 'Zoekt in het menu. Zegt: waar zet ik gekochte melk neer?', haakt: true },
  { wat: 'Typt Melk. De maker zegt: kleine letters', haakt: true },
  { wat: 'Typt 3 pakken. Foutmelding, het programma stopt', haakt: true },
  { wat: 'Ziet: melk 15. Zegt: 15 wat?', haakt: true },
]
const nuGebruiker = computed(() => Math.min(Math.max(0, stap.value - 1), gebruiker.length))
</script>

<template>
  <div class="dl">
    <div class="dl-kol">
      <div class="dl-kop">De maker bedient</div>
      <div
        v-for="(s, i) in maker" :key="i" class="dl-stap"
        :class="{ 'is-zicht': stap >= 1 }"
      >{{ s }}</div>
      <div class="dl-som" :class="{ 'is-zicht': stap >= 1 }">0 haakmomenten</div>
    </div>
    <div class="dl-kol">
      <div class="dl-kop">Dewi bedient</div>
      <div
        v-for="(s, i) in gebruiker" :key="i" class="dl-stap"
        :class="{ 'is-zicht': nuGebruiker > i, 'is-haakt': s.haakt }"
      >{{ s.wat }}</div>
      <div class="dl-som is-veel" :class="{ 'is-zicht': stap >= 6 }">4 haakmomenten, 1 keer hulp</div>
    </div>
  </div>
</template>

<style>
.dl { display: grid; grid-template-columns: 1fr 1.25fr; gap: 36px; margin-top: 18px; }
.dl-kop { font-size: 24px; font-weight: 700; color: var(--c-forest); margin-bottom: 10px; }
.dl-stap {
  font-size: 21px; line-height: 1.25; padding: 7px 12px; margin-bottom: 8px;
  border-radius: var(--r-sm); background: #EDE5D0;
  opacity: 0; transform: translateY(6px);
  transition: opacity 0.35s ease, transform 0.35s ease;
}
.dl-stap.is-zicht { opacity: 1; transform: none; }
.dl-stap.is-zicht.is-haakt { background: var(--c-sunflower); font-weight: 700; }
.dl-som {
  font-size: 26px; font-weight: 900; color: var(--c-moss); margin-top: 12px;
  opacity: 0; transition: opacity 0.35s ease;
}
.dl-som.is-zicht { opacity: 1; }
.dl-som.is-veel { color: var(--c-forest); }
</style>
