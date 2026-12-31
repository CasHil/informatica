<script setup lang="ts">
/**
 * De acht onderdelen van de beoordeling met hun weging: eerst wat het tweetal samen doet (50 punten),
 * dan wat je alleen doet (50 punten). Het beeld hangt alleen af van het kliknummer (zet `clicks: 1`).
 * Klik 0 de onderdelen die je samen doet, klik 1 de onderdelen die je alleen doet.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))
const samen = [['Persona en scenario', 5], ['Reis en dalpunt', 10], ['Prototype', 20], ['Test en bijsturen', 15]] as const
const alleen = [['Verantwoording van keuzes', 20], ['Effecten verklaren', 15], ['Terugblik en logboek', 5], ['Uitleg in gesprek', 10]] as const
</script>

<template>
  <div class="bo">
    <div class="bo-kolom">
      <b class="bo-kop">Samen met je partner: 50</b>
      <div v-for="(o, i) in samen" :key="i" class="bo-rij"><span>{{ o[0] }}</span><i>{{ o[1] }}</i></div>
    </div>
    <div class="bo-kolom" :class="{ 'is-zicht': klik >= 1 }">
      <b class="bo-kop">Alleen: 50</b>
      <div v-for="(o, i) in alleen" :key="i" class="bo-rij"><span>{{ o[0] }}</span><i>{{ o[1] }}</i></div>
    </div>
  </div>
</template>

<style>
.bo { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; margin-top: 6px; width: 880px; }
.bo-kolom:nth-child(2) { opacity: 0; transform: translateY(-6px); transition: opacity 0.4s, transform 0.4s; }
.bo-kolom.is-zicht { opacity: 1 !important; transform: none !important; }
.bo-kop { display: block; font-size: 22px; color: var(--c-forest); margin-bottom: 8px; }
.bo-rij { display: flex; justify-content: space-between; font-size: 22px; padding: 9px 14px; margin-bottom: 8px; background: var(--c-track); border-left: 6px solid var(--c-forest); border-radius: 0 var(--r-sm) var(--r-sm) 0; }
.bo-rij i { font-style: normal; font-weight: 900; }
@media (prefers-reduced-motion: reduce) { .bo-kolom:nth-child(2) { transition: none; } }
</style>
