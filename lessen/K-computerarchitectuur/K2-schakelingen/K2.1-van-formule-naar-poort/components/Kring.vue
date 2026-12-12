<script setup lang="ts">
/**
 * K2.1: een stroomkring met batterij, twee schakelaars en een lamp. Klik op een schakelaar
 * om hem om te zetten. Interactief; hangt niet aan het kliknummer.
 *
 *   <Kring soort="serie" />   (soort: serie of parallel)
 */
import { computed, ref } from 'vue'

const props = defineProps<{ soort: 'serie' | 'parallel' }>()
const a = ref(false)
const b = ref(false)
const gedaan = ref<Record<string, boolean>>({})
const lamp = computed(() => (props.soort === 'serie' ? a.value && b.value : a.value || b.value))
const sleutel = () => `${a.value ? 1 : 0}${b.value ? 1 : 0}`
function zet(w: 'a' | 'b') {
  if (w === 'a') a.value = !a.value
  else b.value = !b.value
  gedaan.value = { ...gedaan.value, [sleutel()]: lamp.value }
}
function begin() { gedaan.value = { '00': lamp.value } }
begin()
function wis() { a.value = false; b.value = false; begin() }
const aan = computed(() => lamp.value)
// Schakelaar tekenen: gesloten of open (opgetild)
const arm = (x1: number, x2: number, y: number, dicht: boolean) => (dicht ? `M${x1},${y} L${x2},${y}` : `M${x1},${y} L${x2 - 8},${y - 34}`)
const rijen = ['00', '01', '10', '11']
</script>

<template>
  <div class="kr">
    <svg viewBox="0 0 520 230" width="620">
      <!-- vaste draden -->
      <g class="kr-d" :class="{ 'is-aan': aan }">
        <template v-if="soort === 'serie'">
          <path d="M40,40 H150 M210,40 H270 M330,40 H480 V89 M480,141 V190 H265 M235,190 H40 V40" />
        </template>
        <template v-else>
          <path d="M110,40 H215 M315,40 H410 M110,110 H215 M315,110 H410 M110,40 V110 M410,40 V110" />
          <path d="M110,75 H40 V190 H235 M265,190 H480 V141 M480,89 V75 H410" />
        </template>
      </g>
      <!-- batterij -->
      <g>
        <line x1="235" y1="170" x2="235" y2="210" class="kr-plaat" />
        <line x1="265" y1="180" x2="265" y2="200" class="kr-plaat dik" />
      </g>
      <!-- lamp -->
      <circle cx="480" cy="115" r="26" class="kr-lamp" :class="{ 'is-aan': aan }" />
      <text x="480" y="123" class="kr-lampw">{{ aan ? 1 : 0 }}</text>
      <!-- schakelaars -->
      <template v-if="soort === 'serie'">
        <g class="kr-s" @click="zet('a')">
          <path :d="arm(150, 210, 40, a)" class="kr-arm" />
          <circle cx="150" cy="40" r="6" class="kr-punt" /><circle cx="210" cy="40" r="6" class="kr-punt" />
          <rect x="140" y="0" width="80" height="70" fill="transparent" />
          <text x="180" y="82" class="kr-let">A = {{ a ? 1 : 0 }}</text>
        </g>
        <g class="kr-s" @click="zet('b')">
          <path :d="arm(270, 330, 40, b)" class="kr-arm" />
          <circle cx="270" cy="40" r="6" class="kr-punt" /><circle cx="330" cy="40" r="6" class="kr-punt" />
          <rect x="260" y="0" width="80" height="70" fill="transparent" />
          <text x="300" y="82" class="kr-let">B = {{ b ? 1 : 0 }}</text>
        </g>
      </template>
      <template v-else>
        <g class="kr-s" @click="zet('a')">
          <path :d="arm(215, 315, 40, a)" class="kr-arm" />
          <circle cx="215" cy="40" r="6" class="kr-punt" /><circle cx="315" cy="40" r="6" class="kr-punt" />
          <rect x="205" y="0" width="120" height="60" fill="transparent" />
          <text x="160" y="32" class="kr-let">A = {{ a ? 1 : 0 }}</text>
        </g>
        <g class="kr-s" @click="zet('b')">
          <path :d="arm(215, 315, 110, b)" class="kr-arm" />
          <circle cx="215" cy="110" r="6" class="kr-punt" /><circle cx="315" cy="110" r="6" class="kr-punt" />
          <rect x="205" y="70" width="120" height="60" fill="transparent" />
          <text x="160" y="136" class="kr-let">B = {{ b ? 1 : 0 }}</text>
        </g>
      </template>
    </svg>
    <div class="kr-log">
      <table>
        <thead><tr><th>A</th><th>B</th><th>lamp</th></tr></thead>
        <tbody>
          <tr v-for="r in rijen" :key="r">
            <td>{{ r[0] }}</td><td>{{ r[1] }}</td>
            <td class="kr-uit">{{ r in gedaan ? (gedaan[r] ? 1 : 0) : '?' }}</td>
          </tr>
        </tbody>
      </table>
      <button class="les-knop is-stil" @click="wis">Wis</button>
    </div>
  </div>
</template>

<style>
.kr { display: flex; align-items: center; gap: 30px; }
.kr-d path { fill: none; stroke: var(--c-sage); stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
.kr-d.is-aan path { stroke: var(--c-sunflower); stroke-width: 7; }
.kr-plaat { stroke: var(--c-forest); stroke-width: 4; }
.kr-plaat.dik { stroke-width: 8; }
.kr-arm { stroke: var(--c-forest); stroke-width: 6; fill: none; stroke-linecap: round; }
.kr-punt { fill: var(--c-forest); }
.kr-s { cursor: pointer; }
.kr-let { font-size: 22px; font-weight: 700; fill: var(--c-forest); text-anchor: middle; font-family: var(--f-sans); }
.kr-lamp { fill: var(--c-forest-deep); stroke: var(--c-moss); stroke-width: 3; }
.kr-lamp.is-aan { fill: var(--c-sunflower); stroke: var(--c-forest); }
.kr-lampw { font-size: 22px; font-weight: 700; text-anchor: middle; fill: var(--c-sage); font-family: var(--f-sans); }
.kr-lamp.is-aan + .kr-lampw { fill: var(--c-ink); }
.kr-log table { font-size: 22px; }
.kr-log th, .kr-log td { text-align: center !important; padding: 2px 14px !important; }
.kr-uit { font-weight: 700; color: var(--c-forest); }
@container dia (max-width: 700px) {
  .kr { flex-direction: column; gap: 12px; align-items: flex-start; }
  .kr svg { width: 100%; height: auto; }
  .kr-log .les-knop { min-height: 36px; }
}
</style>
