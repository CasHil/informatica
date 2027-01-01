<script setup lang="ts">
/**
 * Twee pitches over hetzelfde product (Kluslijst) naast elkaar. Per klik één zin erbij. Onder de pitches
 * staan de vier vragen die een gebruiker heeft; een vinkje verschijnt als een zin de vraag beantwoordt.
 * Klik 1 tot 3: pitch 1 (over de techniek). Klik 4 tot 7: pitch 2 (over de gebruiker).
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 7` op de slide.
 *
 *   <Pitch />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const k = computed(() => Math.max(0, $clicks.value ?? 0))
const een = ['Wij maakten Kluslijst in Python.', 'Het heeft een while-lus en een lijst met dictionaries.', 'Het is 84 regels en heeft vijf functies.']
const twee = ['Ria vergat steeds wie de was ophing.', 'Kijk: ze zet de klus op donderdag en vinkt hem af.', 'Drie testers deden dit zonder hulp. De dag kies je nu met ma tot zo.', 'Wat nog niet kan: het hele woord typen. Alleen de letter werkt.']
const vragen = ['Voor wie, welk probleem?', 'Wat kan ik ermee?', 'Hoe weet ik dat het werkt?', 'Wat kan het nog niet?']
const klaar1 = computed(() => k.value >= 3)
</script>

<template>
  <div class="pi">
    <div class="pi-kolommen">
      <div class="pi-kol">
        <b>Pitch 1</b>
        <p v-for="(z, i) in een" :key="i" class="pi-zin" :class="{ 'is-zichtbaar': k > i }">{{ z }}</p>
      </div>
      <div class="pi-kol">
        <b>Pitch 2</b>
        <p v-for="(z, i) in twee" :key="i" class="pi-zin" :class="{ 'is-zichtbaar': k > i + 3 }">{{ z }}</p>
      </div>
    </div>
    <div class="pi-tabel">
      <div class="pi-rij pi-kop"><span>Wat Ria wil weten</span><span>Pitch 1</span><span>Pitch 2</span></div>
      <div v-for="(v, i) in vragen" :key="i" class="pi-rij">
        <span>{{ v }}</span>
        <span class="pi-merk is-nee" :class="{ 'is-zichtbaar': klaar1 }">nee</span>
        <span class="pi-merk is-ja" :class="{ 'is-zichtbaar': k >= i + 4 }">ja</span>
      </div>
    </div>
  </div>
</template>

<style>
.pi { display: flex; flex-direction: column; gap: 12px; margin-top: 0; }
.pi-kolommen { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
.pi-kol { background: var(--c-track); border-radius: var(--r-sm); padding: 10px 16px; min-height: 130px; }
.pi-kol b { font-size: 16px; color: var(--c-forest); }
.slidev-layout p.pi-zin { font-size: 18px; line-height: 1.2; margin: 3px 0; opacity: 0; transform: translateY(-4px); transition: opacity 0.3s, transform 0.3s; }
.slidev-layout p.pi-zin.is-zichtbaar { opacity: 1; transform: none; }
.pi-rij { display: grid; grid-template-columns: 1fr 120px 120px; gap: 12px; font-size: 20px; padding: 3px 14px; border-bottom: 1px solid var(--c-sage); }
.pi-kop { font-size: 15px; font-weight: 900; color: var(--c-moss); }
.pi-merk { opacity: 0; font-weight: 900; transition: opacity 0.3s; }
.pi-merk.is-zichtbaar { opacity: 1; }
.pi-merk.is-ja { color: var(--c-forest); }
.pi-merk.is-nee { color: var(--c-moss); }
</style>
