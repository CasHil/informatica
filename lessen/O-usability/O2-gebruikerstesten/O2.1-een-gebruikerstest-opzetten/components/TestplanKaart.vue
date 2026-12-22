<script setup lang="ts">
/**
 * Het testplan op één blad, vak voor vak ingevuld. Het beeld hangt alleen af van het kliknummer
 * (0 tot en met 5): elke klik vult één vak. Zet `clicks: 5` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(5, Math.max(0, $clicks.value ?? 0)))

const vakken = [
  { kop: '1 Vraag', tekst: 'Kunnen leden vanaf 60 jaar zonder hulp binnen 2 minuten een boek laten vasthouden? Gelukt bij 4 van de 5 testers.' },
  { kop: '2 Testers', tekst: 'Vijf leden van 60 jaar of ouder die de app niet kennen.' },
  { kop: '3 Taak', tekst: 'Je wilt het boek De reis van Noor volgende week ophalen. Regel dat.' },
  { kop: '4 Draaiboek', tekst: 'Ik test de app, niet jou. Denk hardop. Wil je meedoen? Je mag altijd stoppen. Je naam komt niet in het verslag.' },
  { kop: '5 Proefronde', tekst: 'Eerst één klasgenoot: klopt de taak, klopt de tijd, begrijpt hij de zinnen?' },
]
</script>

<template>
  <div class="tk">
    <div v-for="(v, i) in vakken" :key="i" class="tk-vak" :class="{ 'is-open': stap > i, 'is-nu': stap === i + 1 }">
      <b>{{ v.kop }}</b>
      <span>{{ v.tekst }}</span>
    </div>
  </div>
</template>

<style>
.tk { display: flex; flex-direction: column; gap: 10px; margin-top: 12px; }
.tk-vak { display: grid; grid-template-columns: 190px 1fr; gap: 16px; align-items: baseline; padding: 10px 16px; border-radius: var(--r-sm); font-size: 22px; line-height: 1.25; box-shadow: inset 0 0 0 2px var(--c-sage); min-height: 66px; }
.tk-vak b { color: var(--c-forest); font-size: 24px; }
.tk-vak span { opacity: 0; transition: opacity 0.3s; }
.tk-vak.is-open span { opacity: 1; }
.tk-vak.is-nu { box-shadow: inset 0 0 0 4px var(--c-sunflower); }
</style>
