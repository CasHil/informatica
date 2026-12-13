<script setup lang="ts">
/**
 * Opmerkingen ordenen op twee vragen: hoeveel last heeft de gebruiker ervan (omhoog) en
 * hoeveel werk is het voor ons (naar rechts). Elke klik zet de volgende opmerking op het
 * bord. Het beeld hangt alleen af van het kliknummer.
 *
 *   <Prioriteer />        zet `clicks: 6` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))

// x: werk voor ons (0 weinig, 1 veel). y: last voor de gebruiker (0 weinig, 1 veel).
const items = [
  { t: 'Melk met hoofdletter is onbekend', x: 0.08, y: 0.92 },
  { t: '3 pakken laat het programma stoppen', x: 0.14, y: 0.77 },
  { t: 'Menu zegt levering, niet gekocht', x: 0.02, y: 0.6 },
  { t: 'Zoekfunctie voor 80 producten', x: 0.62, y: 0.82 },
  { t: 'Menu in kleur', x: 0.1, y: 0.1 },
  { t: 'Bestellijst automatisch mailen', x: 0.62, y: 0.2 },
]
</script>

<template>
  <div class="pr">
    <div class="pr-as-y">Last voor Dewi</div>
    <div class="pr-bord">
      <div class="pr-vak pr-doen">Doen</div>
      <div class="pr-vak pr-plan">Plannen</div>
      <div class="pr-vak pr-tijd">Als er tijd is</div>
      <div class="pr-vak pr-laat">Laten</div>
      <div
        v-for="(it, i) in items" :key="i" class="pr-item"
        :class="{ 'is-zicht': stap > i, 'is-nu': stap === i + 1 }"
        :style="{ left: `${it.x * 100}%`, top: `${(1 - it.y) * 100}%` }"
      >{{ it.t }}</div>
    </div>
    <div class="pr-as-x">Werk voor ons</div>
  </div>
</template>

<style>
.pr { position: relative; margin-top: 8px; padding-left: 34px; }
.pr-bord {
  position: relative; height: 360px;
  display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr;
  gap: 4px;
}
.pr-vak {
  background: #F3EDDD; border-radius: var(--r-sm);
  font-size: 19px; font-weight: 700; color: var(--c-moss);
  padding: 6px 10px;
}
.pr-doen { background: var(--c-sage); color: var(--c-forest); }
.pr-item {
  position: absolute; max-width: 250px; transform: translate(0, -50%) scale(0.9);
  font-size: 18px; line-height: 1.2; font-weight: 700;
  background: var(--c-cream); color: var(--c-ink);
  border: 2px solid var(--c-forest); border-radius: var(--r-sm); padding: 4px 8px;
  opacity: 0; transition: opacity 0.35s ease, transform 0.35s ease, background-color 0.35s ease;
}
.pr-item.is-zicht { opacity: 1; transform: translate(0, -50%); }
.pr-item.is-nu { background: var(--c-sunflower); }
.pr-as-y {
  position: absolute; left: -2px; top: 180px; width: 360px; text-align: center;
  transform: translateY(-50%) rotate(-90deg); transform-origin: center;
  margin-left: -163px; font-size: 19px; font-weight: 700; color: var(--c-forest);
}
.pr-as-x { text-align: center; font-size: 19px; font-weight: 700; color: var(--c-forest); margin-top: 6px; }
</style>
