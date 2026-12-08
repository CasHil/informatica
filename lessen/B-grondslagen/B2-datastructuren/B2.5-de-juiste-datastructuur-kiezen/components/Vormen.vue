<script setup lang="ts">
/**
 * Zes vormen van gegevens, elk met een plaatje en een zin. Klik 1 toont de naam van de
 * datastructuur die bij de vorm hoort. Eerst voorspellen, dan klikken.
 * Zet `clicks: 1` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const onthuld = computed(() => ($clicks.value ?? 0) >= props.at)

const tegels = [
  { zin: 'Dingen in een vaste volgorde', naam: 'Lijst', plaatje: 'rij' },
  { zin: 'Een naam met een waarde erbij', naam: 'Dictionary', plaatje: 'paren' },
  { zin: 'Wie als laatste komt, gaat eerst weg', naam: 'Stapel', plaatje: 'stapel' },
  { zin: 'Wie het eerst komt, gaat eerst', naam: 'Wachtrij', plaatje: 'rijtje' },
  { zin: 'Mappen met mappen erin', naam: 'Boom', plaatje: 'boom' },
  { zin: 'Wie is met wie verbonden', naam: 'Graaf', plaatje: 'graaf' },
]
</script>

<template>
  <div class="vm">
    <div v-for="t in tegels" :key="t.naam" class="vm-tegel">
      <svg viewBox="0 0 160 70" class="vm-plaatje">
        <template v-if="t.plaatje === 'rij'">
          <rect v-for="i in 5" :key="i" :x="8 + (i - 1) * 30" y="20" width="26" height="30" rx="4" class="vm-vak" />
        </template>
        <template v-else-if="t.plaatje === 'paren'">
          <g v-for="i in 3" :key="i">
            <rect :x="14" :y="6 + (i - 1) * 21" width="52" height="16" rx="4" class="vm-vak is-donker" />
            <path :d="`M70 ${14 + (i - 1) * 21} H92`" class="vm-lijn" />
            <rect :x="96" :y="6 + (i - 1) * 21" width="52" height="16" rx="4" class="vm-vak" />
          </g>
        </template>
        <template v-else-if="t.plaatje === 'stapel'">
          <rect v-for="i in 4" :key="i" x="40" :y="52 - (i - 1) * 14" width="80" height="12" rx="4" class="vm-vak" />
          <path d="M138 36 V8 M130 16 L138 8 L146 16" class="vm-lijn" />
        </template>
        <template v-else-if="t.plaatje === 'rijtje'">
          <rect v-for="i in 4" :key="i" :x="30 + (i - 1) * 24" y="22" width="20" height="26" rx="4" class="vm-vak" />
          <path d="M6 35 H24 M18 29 L24 35 L18 41" class="vm-lijn" />
          <path d="M136 35 H154 M148 29 L154 35 L148 41" class="vm-lijn" />
        </template>
        <template v-else-if="t.plaatje === 'boom'">
          <path d="M80 12 L40 38 M80 12 L120 38 M40 38 L22 62 M40 38 L58 62 M120 38 L120 62" class="vm-lijn" />
          <circle cx="80" cy="12" r="9" class="vm-knoop" />
          <circle cx="40" cy="38" r="9" class="vm-knoop" />
          <circle cx="120" cy="38" r="9" class="vm-knoop" />
          <circle cx="22" cy="62" r="7" class="vm-knoop" />
          <circle cx="58" cy="62" r="7" class="vm-knoop" />
          <circle cx="120" cy="62" r="7" class="vm-knoop" />
        </template>
        <template v-else>
          <path d="M30 20 L80 12 L130 24 M30 20 L56 56 M80 12 L56 56 M56 56 L110 58 M130 24 L110 58" class="vm-lijn" />
          <circle cx="30" cy="20" r="8" class="vm-knoop" />
          <circle cx="80" cy="12" r="8" class="vm-knoop" />
          <circle cx="130" cy="24" r="8" class="vm-knoop" />
          <circle cx="56" cy="56" r="8" class="vm-knoop" />
          <circle cx="110" cy="58" r="8" class="vm-knoop" />
        </template>
      </svg>
      <div class="vm-zin">{{ t.zin }}</div>
      <div class="vm-naam" :class="{ 'is-aan': onthuld }">{{ t.naam }}</div>
    </div>
  </div>
</template>

<style>
.vm { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px 22px; margin-top: 8px; }
.vm-tegel { background: #EDE5D0; border-radius: var(--r-sm); padding: 10px 14px 12px; }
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
