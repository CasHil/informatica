<script setup lang="ts">
/**
 * Dezelfde som, drie niveaus: Python, machinetaal en Turingmachine. Per klik komt een niveau erbij,
 * de laatste klik zegt wat ze delen. Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 *
 *   <Niveaus />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const k = computed(() => Math.min(4, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const rijen = [
  { niveau: 'Python', tekst: 'print(3 + 2)', stappen: '1 opdracht', kent: 'getallen en optellen' },
  { niveau: 'Machinetaal', tekst: 'LAAD 7, TEL 8, BEWAAR 9, STOP', stappen: '4 opdrachten', kent: 'het geheugen en optellen' },
  { niveau: 'Turingmachine', tekst: '111+11 wordt 11111', stappen: '8 stappen', kent: 'lezen, schrijven, één vakje opschuiven' },
]
</script>

<template>
  <div class="nv">
    <table class="nv-tabel">
      <thead><tr><th>niveau</th><th>wat je opschrijft</th><th>werk voor 3 + 2</th><th>de uitvoerder moet kennen</th></tr></thead>
      <tbody>
        <tr v-for="(r, i) in rijen" :key="r.niveau" :class="{ 'is-nu': k === i + 1 }">
          <template v-if="k > i">
            <td>{{ r.niveau }}</td><td class="nv-mono">{{ r.tekst }}</td><td>{{ r.stappen }}</td><td>{{ r.kent }}</td>
          </template>
          <template v-else><td>&nbsp;</td><td /><td /><td /></template>
        </tr>
      </tbody>
    </table>
    <p class="nv-zin">{{ k === 4 ? 'Alle drie geven 5. Hoe lager het niveau, hoe meer en hoe kleinere stappen.' : k === 0 ? 'Eén som, drie manieren om hem op te schrijven.' : '' }}</p>
  </div>
</template>

<style>
.nv { margin-top: 10px; }
.slidev-layout table.nv-tabel { font-size: 22px; }
.nv-tabel th { font-size: 17px; font-weight: 700; color: var(--c-moss); padding: 2px 16px 6px 6px; }
.nv-tabel td { padding: 12px 16px 12px 6px; border-bottom: 1px solid var(--c-sage); }
.nv-tabel tr.is-nu td { background: var(--c-sunflower); }
.nv-mono { font-family: var(--f-mono); }
.slidev-layout p.nv-zin { font-size: 28px; margin-top: 22px; min-height: 2.4em; }
@container dia (max-width: 700px) {
  .slidev-layout table.nv-tabel { font-size: 18px; }
  .nv-tabel th { font-size: 16px; padding-right: 8px; }
  .nv-tabel td { padding: 8px 8px 8px 4px; }
  .slidev-layout p.nv-zin { font-size: 22px; margin-top: 12px; }
}
</style>
