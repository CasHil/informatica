<script setup lang="ts">
/**
 * Een werkweek van Noor in een supermarkt (verzonnen), als taken met uren. Klik 0: de week.
 * Klik 1: de zelfscankassa neemt 10 van de 12 uur scannen over. Klik 2: het deel van de week.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 2` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const c = computed(() => Math.min(2, Math.max(0, $clicks.value ?? 0)))

const taken = [
  { naam: 'Producten scannen', uur: 12, scan: true },
  { naam: 'Schappen vullen', uur: 9 },
  { naam: 'Klanten helpen zoeken', uur: 5 },
  { naam: 'Bestellingen doen', uur: 4 },
  { naam: 'Schoonmaken', uur: 3 },
  { naam: 'Klachten en retouren', uur: 3 },
]
const px = 30
const nu = (t: { uur: number; scan?: boolean }) => (t.scan && c.value >= 1 ? 2 : t.uur)
const totaal = taken.reduce((s, t) => s + t.uur, 0)
</script>

<template>
  <div class="tw">
    <div v-for="t in taken" :key="t.naam" class="tw-rij">
      <span class="tw-naam">{{ t.naam }}</span>
      <span class="tw-baan">
        <span class="tw-blok" :class="{ 'is-scan': t.scan && c >= 1 }" :style="{ width: nu(t) * px + 'px' }">{{ nu(t) }} u</span>
        <span v-if="t.scan && c >= 1" class="tw-weg" :style="{ width: (t.uur - nu(t)) * px + 'px' }">10 uur door de kassa</span>
      </span>
    </div>
    <div class="tw-som">
      <template v-if="c === 0">Een week: <b>{{ totaal }}</b> uur</template>
      <template v-else-if="c === 1">Een week: <b>{{ totaal }}</b> uur, waarvan <b>10</b> uur door de kassa</template>
      <template v-else><b>10</b> van <b>36</b> uur is ongeveer <b>28%</b>. De andere <b>26</b> uur blijven over.</template>
    </div>
  </div>
</template>

<style>
.tw { display: flex; flex-direction: column; gap: 8px; }
.tw-rij { display: grid; grid-template-columns: 250px 1fr; align-items: center; gap: 12px; }
.tw-naam { font-size: 22px; font-weight: 700; color: var(--c-forest); }
.tw-baan { display: flex; align-items: center; height: 38px; }
.tw-blok { display: inline-flex; align-items: center; justify-content: flex-end; box-sizing: border-box; height: 100%; padding-right: 8px; background: var(--c-forest); color: var(--c-cream); font-size: 18px; font-weight: 900; border-radius: var(--r-sm); transition: width 0.4s ease; }
.tw-blok.is-scan { background: var(--c-sunflower); color: var(--c-ink); }
.tw-weg { display: inline-flex; align-items: center; box-sizing: border-box; height: 100%; padding-left: 10px; font-size: 18px; font-weight: 700; color: var(--c-moss); border: 2px dashed var(--c-moss); border-radius: var(--r-sm); margin-left: 6px; animation: tw-in 0.35s ease both; white-space: nowrap; }
.tw-som { margin-top: 8px; font-size: 26px; color: var(--c-ink); }
.tw-som b { color: var(--c-forest); }
@keyframes tw-in { from { opacity: 0; } to { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .tw-blok { transition: none; } .tw-weg { animation: none; } }
@container dia (max-width: 700px) {
.tw-rij { grid-template-columns: 1fr; gap: 2px; }
}
</style>
