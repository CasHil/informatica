<script setup lang="ts">
/**
 * Acht rijen uit de kantine en vier mensen met een vraag. Elke klik onthult het antwoord van
 * één persoon en kleurt de rijen die daarvoor nodig zijn. Het beeld hangt alleen af van het
 * kliknummer. Met `toonDoel` komt achter elk antwoord het doel van de verwerking te staan.
 * Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ toonDoel?: boolean }>(), { toonDoel: false })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, Math.max(0, $clicks.value ?? 0)))

const rijen = [
  ['10:05', 'kaas', '2,50'],
  ['10:07', 'appel', '0,80'],
  ['10:12', 'kaas', '2,50'],
  ['10:15', 'thee', '1,20'],
  ['10:21', 'ham', '2,80'],
  ['10:24', 'kaas', '2,50'],
  ['10:31', 'appel', '0,80'],
  ['10:40', 'thee', '1,20'],
]
const mensen = [
  { wie: 'Noor', vraag: 'Ik kocht iets om 10:15. Wat was dat?', antwoord: 'Thee, 1,20', doel: 'terugvinden', rijen: [3] },
  { wie: 'De beheerder', vraag: 'Wat verkoop ik het meest?', antwoord: 'Kaas: 3 keer', doel: 'samenvatten', rijen: [0, 1, 2, 3, 4, 5, 6, 7] },
  { wie: 'De boekhouder', vraag: 'Dit moet ik na een jaar nog kunnen nakijken.', antwoord: 'Alle rijen blijven bewaard', doel: 'bewaren', rijen: [0, 1, 2, 3, 4, 5, 6, 7] },
  { wie: 'De kassa', vraag: 'Ik heb 3 kaasbroodjes. Wat doe ik als ze op zijn?', antwoord: 'Na 10:24 toont de kassa: uitverkocht', doel: 'besturen', rijen: [0, 2, 5] },
]
const aan = computed(() => (stap.value > 0 ? mensen[stap.value - 1].rijen : []))
</script>

<template>
  <div class="kd">
    <table class="kd-tabel">
      <tbody>
        <tr v-for="(r, i) in rijen" :key="i" :class="{ 'is-aan': aan.includes(i) }">
          <td>{{ r[0] }}</td><td>{{ r[1] }}</td><td>{{ r[2] }}</td>
        </tr>
      </tbody>
    </table>
    <div class="kd-mensen">
      <div v-for="(m, i) in mensen" :key="i" class="kd-mens" :class="{ 'is-nu': stap === i + 1 }">
        <div class="kd-wie">{{ m.wie }}</div>
        <div class="kd-vraag">{{ m.vraag }}</div>
        <div v-if="stap > i" class="kd-antw">
          {{ m.antwoord }}<span v-if="toonDoel" class="kd-doel"> ({{ m.doel }})</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.kd { display: grid; grid-template-columns: 300px 1fr; gap: 36px; margin-top: 8px; align-items: start; }
.slidev-layout .kd-tabel { margin-top: 0; font-size: 22px; font-variant-numeric: tabular-nums; }
.slidev-layout .kd-tabel td { padding: 4px 18px 4px 8px; border-bottom: 1px solid var(--c-sage); }
.slidev-layout .kd-tabel tr.is-aan td { background: var(--c-sunflower); color: var(--c-ink); }
.kd-mensen { display: flex; flex-direction: column; gap: 10px; }
.kd-mens { padding-left: 14px; border-left: 4px solid var(--c-sage); }
.kd-mens.is-nu { border-left-color: var(--c-forest); }
.kd-wie { font-weight: 700; font-size: 20px; color: var(--c-forest); }
.kd-vraag { font-size: 22px; line-height: 1.25; }
.kd-antw { font-size: 22px; font-weight: 700; color: var(--c-moss); animation: kd-in 0.3s ease both; }
.kd-doel { color: var(--c-forest); }
@keyframes kd-in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .kd-antw { animation: none; } }
@container dia (max-width: 700px) { .kd { grid-template-columns: 1fr; gap: 16px; } .kd-mensen { min-width: 0; } }
</style>
