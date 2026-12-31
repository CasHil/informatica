<script setup lang="ts">
/**
 * Zes vormen van gegevens (tupel, record, rij, keten, boom, zoekboom), elk met een plaatje en
 * een zin. Klik 1 toont de naam van de datastructuur die bij de vorm hoort. Eerst voorspellen, dan klikken.
 * Zet `clicks: 1` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const onthuld = computed(() => ($clicks.value ?? 0) >= props.at)

const tegels = [
  { zin: 'Een vast aantal gegevens, op plek te vinden', naam: 'Tupel', plaatje: 'tupel' },
  { zin: 'Eén ding, elk gegeven met een eigen naam', naam: 'Record', plaatje: 'record' },
  { zin: 'Veel dingen op volgorde, op nummer op te vragen', naam: 'Rij', plaatje: 'rij' },
  { zin: 'Veel dingen waar je vaak voorin iets bijzet', naam: 'Keten', plaatje: 'keten' },
  { zin: 'Mappen met mappen erin', naam: 'Boom', plaatje: 'boom' },
  { zin: 'Veel gegevens waarin je snel op waarde zoekt', naam: 'Zoekboom', plaatje: 'zoekboom' },
]
</script>

<template>
  <div class="vm">
    <div v-for="t in tegels" :key="t.naam" class="vm-tegel">
      <svg viewBox="0 0 160 70" class="vm-plaatje">
        <template v-if="t.plaatje === 'tupel'">
          <path d="M16 14 Q6 35 16 56 M144 14 Q154 35 144 56" class="vm-lijn" />
          <rect v-for="i in 3" :key="i" :x="26 + (i - 1) * 38" y="22" width="34" height="26" rx="4" class="vm-vak" />
        </template>
        <template v-else-if="t.plaatje === 'record'">
          <g v-for="i in 3" :key="i">
            <rect :x="14" :y="6 + (i - 1) * 21" width="52" height="16" rx="4" class="vm-vak is-donker" />
            <path :d="`M70 ${14 + (i - 1) * 21} H92`" class="vm-lijn" />
            <rect :x="96" :y="6 + (i - 1) * 21" width="52" height="16" rx="4" class="vm-vak" />
          </g>
        </template>
        <template v-else-if="t.plaatje === 'rij'">
          <rect v-for="i in 5" :key="i" :x="8 + (i - 1) * 30" y="20" width="26" height="30" rx="4" class="vm-vak" />
        </template>
        <template v-else-if="t.plaatje === 'keten'">
          <rect v-for="i in 4" :key="i" :x="8 + (i - 1) * 38" y="22" width="26" height="26" rx="4" class="vm-vak" />
          <path v-for="i in 3" :key="'p' + i" :d="`M${34 + (i - 1) * 38} 35 H${46 + (i - 1) * 38} M${41 + (i - 1) * 38} 30 L${46 + (i - 1) * 38} 35 L${41 + (i - 1) * 38} 40`" class="vm-lijn" />
        </template>
        <template v-else-if="t.plaatje === 'boom'">
          <path d="M80 12 L30 38 M80 12 L80 38 M80 12 L130 38 M30 38 L16 62 M30 38 L44 62 M130 38 L130 62" class="vm-lijn" />
          <circle cx="80" cy="12" r="9" class="vm-knoop" />
          <circle cx="30" cy="38" r="9" class="vm-knoop" />
          <circle cx="80" cy="38" r="9" class="vm-knoop" />
          <circle cx="130" cy="38" r="9" class="vm-knoop" />
          <circle cx="16" cy="62" r="7" class="vm-knoop" />
          <circle cx="44" cy="62" r="7" class="vm-knoop" />
          <circle cx="130" cy="62" r="7" class="vm-knoop" />
        </template>
        <template v-else>
          <path d="M80 12 L40 38 M80 12 L120 38 M40 38 L22 62 M40 38 L58 62 M120 38 L102 62 M120 38 L138 62" class="vm-lijn" />
          <circle cx="80" cy="12" r="9" class="vm-knoop" />
          <circle cx="40" cy="38" r="9" class="vm-knoop" />
          <circle cx="120" cy="38" r="9" class="vm-knoop" />
          <circle cx="22" cy="62" r="7" class="vm-knoop" />
          <circle cx="58" cy="62" r="7" class="vm-knoop" />
          <circle cx="102" cy="62" r="7" class="vm-knoop" />
          <circle cx="138" cy="62" r="7" class="vm-knoop" />
        </template>
      </svg>
      <div class="vm-zin">{{ t.zin }}</div>
      <div class="vm-naam" :class="{ 'is-aan': onthuld }">{{ t.naam }}</div>
    </div>
  </div>
</template>

<style>
.vm { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px 22px; margin-top: 8px; }
.vm-tegel { background: var(--c-track); border-radius: var(--r-sm); padding: 10px 14px 12px; }
.vm-plaatje { width: 100%; height: 78px; display: block; }
.vm-vak { fill: var(--c-sage); }
.vm-vak.is-donker { fill: var(--c-moss); }
.vm-knoop { fill: var(--c-moss); }
.vm-lijn { stroke: var(--c-moss); stroke-width: 3; fill: none; stroke-linecap: round; stroke-linejoin: round; }
.vm-zin { font-size: 20px; margin-top: 6px; min-height: 2.5em; line-height: 1.25; }
.vm-naam {
  font-size: 26px;
  font-weight: 700;
  color: var(--c-forest);
  opacity: 0;
  transition: opacity 0.3s ease;
}
.vm-naam.is-aan { opacity: 1; }
</style>
