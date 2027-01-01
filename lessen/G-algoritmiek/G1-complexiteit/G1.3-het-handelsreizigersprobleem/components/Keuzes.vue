<script setup lang="ts">
/**
 * Rondreizen tellen met keuzes: je begint in stad A (staat vast), kiest dan de volgende stad uit de
 * steden die je nog niet had, enzovoort. Elke klik vult één plek met het aantal keuzes, onderaan staat het
 * lopende product. De laatste klik deelt door 2, want een rondreis en dezelfde rondreis achterstevoren
 * zijn dezelfde ronde. Prop `n` is het aantal steden (standaard 5). Het aantal klikken is n:
 * n - 1 plekken plus de deling. Zet `clicks: n` op de slide (n = 5 geeft 5, n = 7 geeft 7).
 *
 * Rekenwerk: n = 5: 4 . 3 . 2 . 1 = 24, gedeeld door 2 = 12. n = 7: 6! = 720, gedeeld door 2 = 360.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ n?: number; at?: number }>(), { n: 5, at: 1 })
const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(props.n, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const plekken = computed(() => Array.from({ length: props.n - 1 }, (_, i) => props.n - 1 - i))
const getoond = computed(() => Math.min(klik.value, props.n - 1))
const nl = new Intl.NumberFormat('nl-NL')
const sp = (x: number) => nl.format(x).replace(/\./g, ' ')
const product = computed(() => plekken.value.slice(0, getoond.value).reduce((a, b) => a * b, 1))
const gedeeld = computed(() => klik.value === props.n)
</script>

<template>
  <div class="kz">
    <div class="kz-rij">
      <div class="kz-plek kz-start"><b>A</b><span>start</span></div>
      <div v-for="(k, i) in plekken" :key="i" class="kz-plek" :class="{ 'is-zicht': i < getoond, 'is-nu': i === getoond - 1 && !gedeeld }">
        <b>{{ k }}</b>
        <span v-if="i < getoond">{{ k === 1 ? 'keuze' : 'keuzes' }}</span>
      </div>
    </div>
    <p class="kz-product">
      <span v-if="getoond === 0">Begin in A. Hoeveel keuzes heb je voor de eerste stad erna?</span>
      <span v-else>
        {{ plekken.slice(0, getoond).join(' · ') }} = {{ sp(product) }}
        <template v-if="gedeeld"><span class="kz-deel"> ÷ 2 = {{ sp(product / 2) }} rondreizen</span></template>
      </span>
    </p>
    <p v-if="gedeeld" class="kz-uitleg">Heen en terug is dezelfde ronde, dus delen we door 2.</p>
  </div>
</template>

<style>
.kz { margin-top: 12px; }
.kz-rij { display: flex; gap: 12px; }
.kz-plek { width: 100px; height: 110px; border-radius: var(--r-sm); border: 2px dashed var(--c-muted); display: flex; flex-direction: column; align-items: center; justify-content: center; transition: background-color 0.3s ease; }
.kz-plek b { font-size: 52px; font-weight: 900; line-height: 1; color: var(--c-forest); }
.kz-plek span { font-size: 20px; color: var(--c-muted); }
.kz-plek:not(.is-zicht) b { opacity: 0; }
.kz-start { border-style: solid; background: var(--c-forest); border-color: var(--c-forest); }
.kz-start b, .kz-start span { color: var(--c-cream); }
.kz-plek.is-zicht { background: var(--c-sage); border: 2px solid var(--c-sage); }
.kz-plek.is-zicht span { color: var(--c-forest); }
.kz-plek.is-zicht.kz-start span { color: var(--c-cream); }
.kz-plek.is-nu { background: var(--c-sunflower); }
.slidev-layout p.kz-product { font-size: 30px; font-weight: 900; margin: 28px 0 0; color: var(--c-forest); font-variant-numeric: tabular-nums; min-height: 56px; }
.kz-deel { background: var(--c-sunflower); border-radius: var(--r-sm); padding: 0 12px; color: var(--c-ink); }
.slidev-layout p.kz-uitleg { font-size: var(--t-caption); color: var(--c-moss); margin-top: 10px; }
</style>
