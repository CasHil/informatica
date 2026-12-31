<script setup lang="ts">
/**
 * De drie maten van Fitrun met toevalskans en uitslag, één maat per klik, daarna het besluit.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const rijen = [
  { rol: 'Snelle maat', naam: 'Abonnee na dag 8', a: '124', b: '82', kans: 'bijna 0', uit: 'A hoger, aangetoond', zakt: false },
  { rol: 'Hoofdmaat', naam: 'Abonnee na dag 60', a: '54', b: '62', kans: '0,22', uit: 'niet aangetoond', zakt: null },
  { rol: 'Tegenmaat', naam: 'Cijfer na 30 dagen', a: '2,9', b: '3,8', kans: '0,011', uit: 'B hoger, aangetoond', zakt: true },
]

const { $clicks } = useSlideContext()
const c = computed(() => Math.min(4, Math.max(0, $clicks.value ?? 0)))
</script>

<template>
  <div class="bs">
    <div class="bs-rij bs-kop"><span>Maat</span><span>A</span><span>B</span><span>Toevalskans</span><span>Uitslag</span></div>
    <template v-for="(r, i) in rijen" :key="i">
      <div v-if="c >= i + 1" class="bs-rij bs-data" :class="{ 'is-nu': c === i + 1 }">
        <span class="bs-naam"><small>{{ r.rol }}</small>{{ r.naam }}</span>
        <b>{{ r.a }}</b>
        <b>{{ r.b }}</b>
        <span>{{ r.kans }}</span>
        <span class="bs-uit">{{ r.uit }}</span>
      </div>
    </template>
    <div v-if="c >= 4" class="bs-besluit">
      Besluit: kies B. De winst van A blijft niet staan (dag 60), en B is aangetoond prettiger.
    </div>
  </div>
</template>

<style>
.bs { display: flex; flex-direction: column; gap: 10px; margin-top: 6px; }
.bs-rij { display: grid; grid-template-columns: 270px 70px 70px 130px 1fr; gap: 14px; align-items: center; }
.bs-kop { font-size: 16px; font-weight: 900; color: var(--c-moss); }
.bs-data { background: var(--c-track); border-radius: var(--r-sm); padding: 10px 14px; font-size: 20px; animation: bs-in 0.35s ease both; }
.bs-data.is-nu { box-shadow: inset 0 0 0 3px var(--c-sunflower); }
.bs-data b { font-size: 26px; color: var(--c-forest); font-variant-numeric: tabular-nums; }
.bs-naam { display: flex; flex-direction: column; font-weight: 700; color: var(--c-forest); line-height: 1.15; }
.bs-naam small { font-size: 15px; color: var(--c-moss); font-weight: 900; }
.bs-uit { font-weight: 700; line-height: 1.2; }
.bs-besluit { font-size: 24px; font-weight: 700; color: var(--c-forest-deep); background: var(--c-sunflower); border-radius: var(--r-sm); padding: 10px 16px; animation: bs-in 0.35s ease both; }
@keyframes bs-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .bs-data, .bs-besluit { animation: none; } }
@container dia (max-width: 700px) {
.bs-rij { grid-template-columns: 60px 60px 110px 1fr; gap: 6px 10px; }
.bs-kop span:first-child { display: none; }
.bs-data .bs-naam { grid-column: 1 / -1; }
.bs-naam small { font-size: 16px; }
}
</style>
