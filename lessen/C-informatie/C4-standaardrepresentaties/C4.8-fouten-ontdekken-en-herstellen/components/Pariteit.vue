<script setup lang="ts">
/**
 * Een pariteitsbit bij 7 databits (even pariteit). Het beeld hangt alleen af van het kliknummer (zet `clicks: 5` op de slide):
 *   klik 0: de zeven databits
 *   klik 1: het aantal enen (5, oneven)
 *   klik 2: de pariteitsbit erbij zodat het aantal enen even is (6)
 *   klik 3: onderweg kantelt één bit
 *   klik 4: de ontvanger telt: oneven, dus fout (maar welk bit?)
 *   klik 5: twee bits kantelen: het aantal blijft even en niemand merkt het
 *
 *   <Pariteit />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ bits?: string }>(), { bits: '1101011' })
const { $clicks } = useSlideContext()
const klik = computed(() => Math.min($clicks.value ?? 0, 5))

const enen = (s: string) => [...s].filter(b => b === '1').length
const pariteit = computed(() => (enen(props.bits) % 2 === 0 ? '0' : '1'))
const verzonden = computed(() => props.bits + pariteit.value)
const kantel = (s: string, plekken: number[]) => [...s].map((b, i) => (plekken.includes(i) ? (b === '1' ? '0' : '1') : b)).join('')
const fouten = computed(() => (klik.value === 5 ? [2, 5] : [2]))
const ontvangen = computed(() => kantel(verzonden.value, fouten.value))
const toonOntvangen = computed(() => klik.value >= 3)
const toonTelling = computed(() => klik.value === 4 || klik.value === 5)
const rij = computed(() => (klik.value >= 2 ? verzonden.value : props.bits + '?'))
</script>

<template>
  <div class="pa">
    <p class="pa-etiket">verstuurd</p>
    <div class="pa-rij">
      <span
        v-for="(b, i) in rij"
        :key="'v' + i"
        class="pa-bit"
        :class="{ 'is-een': b === '1', 'is-pariteit': i === 7, 'is-leeg': b === '?', 'is-tel': klik === 1 && b === '1' }"
      >{{ b }}</span>
    </div>
    <p class="pa-tel" :class="{ 'is-uit': klik < 1 }">
      <template v-if="klik < 2">aantal enen: <b>{{ enen(bits) }}</b>, oneven</template>
      <template v-else>aantal enen: <b>{{ enen(verzonden) }}</b>, even. De pariteitsbit maakt het even.</template>
    </p>

    <p class="pa-etiket" :class="{ 'is-uit': !toonOntvangen }">ontvangen</p>
    <div class="pa-rij" :class="{ 'is-uit': !toonOntvangen }">
      <span
        v-for="(b, i) in ontvangen"
        :key="'o' + i"
        class="pa-bit"
        :class="{ 'is-een': b === '1', 'is-pariteit': i === 7, 'is-fout': fouten.includes(i) }"
      >{{ b }}</span>
    </div>
    <p class="pa-tel pa-uitslag" :class="{ 'is-uit': !toonTelling }">
      <template v-if="klik === 4">aantal enen: <b>{{ enen(ontvangen) }}</b>, oneven. Fout! Maar welk bit?</template>
      <template v-else>aantal enen: <b>{{ enen(ontvangen) }}</b>, even. Geen alarm, toch twee fouten.</template>
    </p>
  </div>
</template>

<style>
.pa { margin-top: 6px; }
.pa-etiket { font-size: 20px; color: var(--c-moss); margin: 10px 0 4px; transition: opacity 0.3s ease; }
.pa-rij { display: flex; gap: 8px; transition: opacity 0.3s ease; }
.is-uit { opacity: 0; }
.pa-bit { width: 62px; height: 62px; line-height: 62px; text-align: center; font-family: var(--f-mono); font-size: 36px; font-weight: 900; border-radius: var(--r-sm); background: var(--c-cream); color: var(--c-ink); box-shadow: inset 0 0 0 2px var(--c-sage); transition: background 0.3s ease; }
.pa-bit.is-een { background: var(--c-forest-deep); color: var(--c-cream); box-shadow: none; }
.pa-bit.is-pariteit { margin-left: 22px; box-shadow: inset 0 0 0 4px var(--c-sunflower); }
.pa-bit.is-pariteit.is-een { box-shadow: 0 0 0 4px var(--c-sunflower); }
.pa-bit.is-leeg { color: var(--c-moss); }
.pa-bit.is-tel { background: var(--c-moss); }
.pa-bit.is-fout { outline: 5px solid var(--c-sunflower); outline-offset: 2px; }
.pa-tel { font-size: 26px; margin: 10px 0 0; transition: opacity 0.3s ease; }
.pa-tel b { font-family: var(--f-mono); }
.pa-uitslag b { background: var(--c-sunflower); color: var(--c-ink); border-radius: var(--r-sm); padding: 0 8px; }
</style>
