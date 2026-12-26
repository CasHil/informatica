<script setup lang="ts">
/**
 * Een firewall met drie regels beoordeelt acht pakketjes, één per klik.
 * Per pakketje licht de eerste regel op die past; die wint. Onder de regels staat het
 * lijstje met uitslagen tot nu toe. Het beeld hangt alleen aan het kliknummer.
 * Zet `clicks: 8` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const n = computed(() => Math.min(8, $clicks.value ?? 0))

interface Regel { actie: 'toelaten' | 'blokkeren'; van: string; poort: string }
const regels: Regel[] = [
  { actie: 'toelaten', van: 'elk', poort: '443' },
  { actie: 'toelaten', van: '10.0.0.5', poort: '22' },
  { actie: 'blokkeren', van: 'elk', poort: 'elk' },
]
const pakketten = [
  { van: '203.0.113.7', poort: '443' },
  { van: '203.0.113.7', poort: '22' },
  { van: '10.0.0.5', poort: '22' },
  { van: '198.51.100.4', poort: '80' },
  { van: '198.51.100.4', poort: '443' },
  { van: '192.0.2.50', poort: '3389' },
  { van: '10.0.0.5', poort: '443' },
  { van: '192.0.2.50', poort: '22' },
]
function welke(p: { van: string; poort: string }) {
  return regels.findIndex(r => (r.van === 'elk' || r.van === p.van) && (r.poort === 'elk' || r.poort === p.poort))
}
const nu = computed(() => (n.value === 0 ? null : pakketten[n.value - 1]))
const nuRegel = computed(() => (nu.value ? welke(nu.value) : -1))
const klaar = computed(() => pakketten.slice(0, n.value).map(p => ({ ...p, actie: regels[welke(p)].actie })))
</script>

<template>
  <div class="fw">
    <table class="fw-regels">
      <thead><tr><th>#</th><th>doe dit</th><th>als Van</th><th>en poort</th></tr></thead>
      <tbody>
        <tr v-for="(r, i) in regels" :key="i" :class="{ 'is-nu': i === nuRegel }">
          <td>{{ i + 1 }}</td><td>{{ r.actie }}</td><td>{{ r.van }}</td><td>{{ r.poort }}</td>
        </tr>
      </tbody>
    </table>
    <div class="fw-rechts">
      <p class="fw-nu">
        <template v-if="nu">Pakketje {{ n }}: Van <strong>{{ nu.van }}</strong>, poort <strong>{{ nu.poort }}</strong></template>
        <template v-else>Toelaten of blokkeren? En door welke regel?</template>
      </p>
      <p v-if="nu" class="fw-uit" :class="{ 'is-nee': regels[nuRegel].actie === 'blokkeren' }">
        Regel {{ nuRegel + 1 }} past: {{ regels[nuRegel].actie }}
      </p>
      <ol class="fw-lijst">
        <li v-for="(k, i) in klaar" :key="i" :class="{ 'is-nee': k.actie === 'blokkeren' }">
          {{ k.van }} : {{ k.poort }} &rarr; {{ k.actie }}
        </li>
      </ol>
    </div>
  </div>
</template>

<style>
.fw { display: grid; grid-template-columns: 400px 1fr; gap: 36px; align-items: start; margin-top: 4px; }
.fw-regels { font-size: 21px; }
.slidev-layout .fw-regels tr.is-nu td { background: var(--c-sunflower); font-weight: 900; }
.slidev-layout p.fw-nu { font-size: 22px; margin: 0 0 6px; min-height: 30px; }
.slidev-layout p.fw-uit { font-size: 26px; font-weight: 900; color: var(--c-forest); margin: 0 0 8px; min-height: 36px; }
.slidev-layout p.fw-uit.is-nee { color: var(--c-ink); }
.slidev-layout ol.fw-lijst { list-style: none; padding: 0; margin: 0; columns: 1; font-size: 19px; }
.slidev-layout ol.fw-lijst > li { margin: 0 0 3px; padding: 0; color: var(--c-forest); font-variant-numeric: tabular-nums; }
.slidev-layout ol.fw-lijst > li.is-nee { color: var(--c-ink); font-weight: 700; }
@container dia (max-width: 700px) {
  .fw { grid-template-columns: 1fr; gap: 12px; }
  .fw-regels { width: 100%; font-size: 20px; }
}
</style>
