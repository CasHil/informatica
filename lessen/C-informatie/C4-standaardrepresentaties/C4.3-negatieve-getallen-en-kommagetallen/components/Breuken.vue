<script setup lang="ts">
/**
 * Kaarten met een half, een kwart, een achtste ... (en eventueel hele getallen ervoor) die je open en dicht zet.
 * Interactief (hangt niet aan het kliknummer): de docent klikt de kaarten. Kies een doel en kijk hoe dichtbij je komt.
 *
 *   <Breuken :waarden="[0.5, 0.25, 0.125, 0.0625, 0.03125, 0.015625, 0.0078125, 0.00390625]" :doelen="[0.75, 0.625, 0.3]" />
 *   <Breuken :waarden="[8, 4, 2, 1, 0.5, 0.25, 0.125, 0.0625]" :komma-na="4" :doelen="[6.75, 0.1]" />
 */
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{
  waarden: number[]
  /** Aantal kaarten vóór de komma (0: alleen breuken). */
  kommaNa?: number
  doelen?: number[]
}>(), { kommaNa: 0, doelen: () => [] })

const open = ref<boolean[]>(props.waarden.map(() => false))
const doel = ref<number | null>(null)

const totaal = computed(() => props.waarden.reduce((s, w, i) => s + (open.value[i] ? w : 0), 0))
const nl = (x: number) => String(x).replace('.', ',')
const label = (w: number) => (w >= 1 ? String(w) : `1/${Math.round(1 / w)}`)
const bits = computed(() => open.value.map(o => (o ? '1' : '0')))
const bitreeks = computed(() => bits.value.slice(0, props.kommaNa).join('') + (props.kommaNa === 0 ? '0' : '') + ',' + bits.value.slice(props.kommaNa).join(''))
const verschil = computed(() => (doel.value === null ? null : Math.abs(totaal.value - doel.value)))

function wissel(i: number) { open.value[i] = !open.value[i] }
function alleDicht() { open.value = props.waarden.map(() => false) }
function dichtstbij() {
  if (doel.value === null) return
  const kleinste = props.waarden[props.waarden.length - 1]
  let rest = Math.round(doel.value / kleinste) * kleinste
  open.value = props.waarden.map((w) => {
    if (rest + 1e-12 >= w) { rest -= w; return true }
    return false
  })
}
</script>

<template>
  <div class="bk">
    <div class="bk-rij">
      <template v-for="(w, i) in waarden" :key="i">
        <span v-if="kommaNa > 0 && i === kommaNa" class="bk-komma">,</span>
        <button class="bk-kaart" :class="{ 'is-open': open[i] }" :aria-label="`Draai de kaart met ${label(w)}`" @click.stop="wissel(i)">
          <span v-if="open[i]">{{ label(w) }}</span>
        </button>
      </template>
    </div>
    <p class="bk-bits">{{ bitreeks }}</p>
    <div class="bk-som">
      <p class="bk-totaal">{{ nl(totaal) }}</p>
      <p v-if="doel !== null" class="bk-doel">doel {{ nl(doel) }}, verschil {{ nl(Number(verschil!.toFixed(10))) }}</p>
    </div>
    <div class="bk-knoppen">
      <button v-for="d in doelen" :key="d" class="les-knop" :class="{ 'is-stil': doel !== d }" @click.stop="doel = d">doel {{ nl(d) }}</button>
      <button class="les-knop is-stil" :disabled="doel === null" @click.stop="dichtstbij">Zo dichtbij mogelijk</button>
      <button class="les-knop is-stil" @click.stop="alleDicht">Alles dicht</button>
    </div>
  </div>
</template>

<style>
.bk { margin-top: 8px; }
.bk-rij { display: flex; gap: 8px; align-items: flex-end; }
.bk-kaart {
  box-sizing: border-box;
  width: 88px;
  height: 100px;
  border-radius: 8px;
  border: 0;
  background: var(--c-forest);
  box-shadow: inset 0 0 0 3px var(--c-forest);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--f-mono);
  font-size: 26px;
  font-weight: 900;
  color: var(--c-forest);
  cursor: pointer;
  transition: background-color 0.3s ease;
}
.bk-kaart.is-open { background: var(--c-sage); }
.bk-komma { font-size: 60px; font-weight: 900; color: var(--c-forest); line-height: 0.8; padding: 0 2px; }
.slidev-layout p.bk-bits { font-family: var(--f-mono); font-size: 34px; font-weight: 700; margin: 10px 0 0; }
.bk-som { display: flex; align-items: baseline; gap: 28px; flex-wrap: wrap; margin-top: 4px; }
.slidev-layout p.bk-totaal { font-size: 80px; font-weight: 900; color: var(--c-forest); line-height: 1; margin: 0; font-variant-numeric: tabular-nums; }
.slidev-layout p.bk-doel { font-size: 26px; font-weight: 700; color: var(--c-moss); margin: 0; }
.bk-knoppen { display: flex; gap: 10px; margin-top: 14px; flex-wrap: wrap; }
</style>
