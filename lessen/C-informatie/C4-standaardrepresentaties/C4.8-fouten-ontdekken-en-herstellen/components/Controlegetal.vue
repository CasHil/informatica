<script setup lang="ts">
/**
 * Het controlegetal van een EAN-13 uitrekenen. Het beeld hangt alleen af van het kliknummer (zet `clicks: 5` op de slide):
 *   klik 0: de twaalf cijfers
 *   klik 1: de gewichten 1, 3, 1, 3 ... eronder
 *   klik 2: elk cijfer maal zijn gewicht
 *   klik 3: de som
 *   klik 4: tot het volgende tiental: dat is het controlegetal
 *   klik 5: het controlegetal achteraan: een nummer van dertien cijfers
 *
 *   <Controlegetal getal="200581374692" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ getal?: string }>(), { getal: '200581374692' })
const { $clicks } = useSlideContext()
const klik = computed(() => Math.min($clicks.value ?? 0, 5))

const cijfers = computed(() => [...props.getal].map(Number))
const gewichten = computed(() => cijfers.value.map((_, i) => (i % 2 === 0 ? 1 : 3)))
const producten = computed(() => cijfers.value.map((c, i) => c * gewichten.value[i]))
const som = computed(() => producten.value.reduce((s, p) => s + p, 0))
const controle = computed(() => (10 - (som.value % 10)) % 10)
const tiental = computed(() => som.value + controle.value)
</script>

<template>
  <div class="cg">
    <div class="cg-rij">
      <span class="cg-etiket">cijfers</span>
      <span v-for="(c, i) in cijfers" :key="'c' + i" class="cg-cel">{{ c }}</span>
      <span class="cg-cel cg-controle" :class="{ 'is-uit': klik < 5 }">{{ controle }}</span>
    </div>
    <div class="cg-rij" :class="{ 'is-uit': klik < 1 }">
      <span class="cg-etiket">maal</span>
      <span v-for="(w, i) in gewichten" :key="'w' + i" class="cg-cel cg-gewicht" :class="{ 'is-drie': w === 3 }">{{ w }}</span>
    </div>
    <div class="cg-rij" :class="{ 'is-uit': klik < 2 }">
      <span class="cg-etiket">is</span>
      <span v-for="(p, i) in producten" :key="'p' + i" class="cg-cel cg-product">{{ p }}</span>
    </div>
    <p class="cg-regel" :class="{ 'is-uit': klik < 3 }">som: <b>{{ som }}</b></p>
    <p class="cg-regel" :class="{ 'is-uit': klik < 4 }">
      {{ som }} tot {{ tiental }} is <b class="cg-uit">{{ controle }}</b> erbij: dat is het controlegetal
    </p>
  </div>
</template>

<style>
.cg { margin-top: 6px; }
.cg-rij { display: flex; gap: 6px; align-items: center; margin-bottom: 8px; transition: opacity 0.3s ease; }
.is-uit { opacity: 0; }
.cg-etiket { width: 78px; font-size: 20px; color: var(--c-moss); }
.cg-cel { width: 52px; height: 48px; line-height: 48px; text-align: center; font-family: var(--f-mono); font-size: 28px; font-weight: 900; border-radius: var(--r-sm); background: var(--c-cream); box-shadow: inset 0 0 0 2px var(--c-sage); }
.cg-controle { background: var(--c-sunflower); box-shadow: none; margin-left: 10px; transition: opacity 0.3s ease; }
.cg-gewicht { background: none; box-shadow: none; color: var(--c-moss); }
.cg-gewicht.is-drie { color: var(--c-forest); background: var(--c-sage); }
.cg-product { background: none; box-shadow: none; font-size: 26px; font-weight: 700; }
.cg-regel { font-size: 28px; margin: 10px 0 0; transition: opacity 0.3s ease; }
.cg-regel b { font-family: var(--f-mono); }
.cg-uit { background: var(--c-sunflower); color: var(--c-ink); border-radius: var(--r-sm); padding: 0 8px; }
</style>
