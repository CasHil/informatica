<script setup lang="ts">
/**
 * Zout in drie stappen. Stap 0: Sam en Daan hebben hetzelfde wachtwoord en dus dezelfde hash.
 * Stap 1: elke gebruiker krijgt een eigen zout. Stap 2: de hash is nu van zout plus wachtwoord
 * en dus verschillend. Stap 3: het zout staat gewoon open in de database.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 3` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(3, $clicks.value ?? 0))

const rijen = [
  { naam: 'Sam', zout: 'q8Lw', oud: '9ed1515819de', nieuw: '4f7a0d73d948' },
  { naam: 'Daan', zout: 'm2Zt', oud: '9ed1515819de', nieuw: '32b4b96fca7a' },
]
const zin = computed(() => [
  'Sam en Daan kozen allebei pizza. Dezelfde hash verraadt dat.',
  'Elke gebruiker krijgt een eigen zout: willekeurige tekens.',
  'De hash wordt van zout plus wachtwoord gemaakt. Nu verschillen ze.',
  'Het zout staat open in de database. Het hoeft niet geheim te zijn.',
][stap.value])
</script>

<template>
  <div class="zt">
    <div class="zt-kop">
      <span class="zt-kn">gebruiker</span>
      <span class="zt-kz" :class="{ 'is-aan': stap >= 1 }">zout</span>
      <span>hash</span>
    </div>
    <div v-for="r in rijen" :key="r.naam" class="zt-rij">
      <b class="zt-n">{{ r.naam }}</b>
      <code class="zt-z" :class="{ 'is-aan': stap >= 1 }">{{ r.zout }}</code>
      <code class="zt-h" :class="{ 'is-nieuw': stap >= 2, 'is-gelijk': stap === 0 }">{{ stap >= 2 ? r.nieuw : r.oud }}</code>
    </div>
    <p class="zt-som" :class="{ 'is-aan': stap >= 2 }">hash( zout + wachtwoord )</p>
    <p class="zt-zin">{{ zin }}</p>
  </div>
</template>

<style>
.zt { width: 700px; margin-top: 8px; }
.zt-kop, .zt-rij { display: flex; align-items: center; gap: 12px; }
.zt-kop { font-size: 20px; color: var(--c-moss); margin-bottom: 6px; }
.zt-rij { height: 58px; margin-bottom: 8px; padding: 0 14px; background: var(--c-sage); border-radius: var(--r-sm); }
.zt-kn, .zt-kz { width: 130px; }
.zt-kz { opacity: 0; transition: opacity 0.4s ease; }
.zt-kz.is-aan { opacity: 1; }
.zt-kop { padding: 0 14px; }
.zt-n { width: 130px; font-size: 26px; color: var(--c-forest); }
.zt-z { width: 130px; font-family: var(--f-mono); font-size: 26px; font-weight: 700; opacity: 0; transition: opacity 0.4s ease; background: transparent; padding: 0; }
.zt-z.is-aan { opacity: 1; }
.zt-h { font-family: var(--f-mono); font-size: 26px; font-weight: 700; background: transparent; padding: 0; }
.zt-h.is-gelijk { background: var(--c-sunflower); padding: 4px 8px; border-radius: 4px; }
.slidev-layout p.zt-som { font-family: var(--f-mono); font-size: 22px; color: var(--c-moss); margin: 6px 0 0; opacity: 0; transition: opacity 0.4s ease; }
.slidev-layout p.zt-som.is-aan { opacity: 1; }
.slidev-layout p.zt-zin { font-size: var(--t-body); min-height: 2.6em; max-width: 848px; margin-top: 12px; }
@container dia (max-width: 700px) {
  .zt { width: 100%; }
  .zt-kop { font-size: 18px; gap: 8px; }
  .zt-rij { gap: 8px; }
  .zt-kn, .zt-kz { width: 84px; }
  .zt-n { width: 84px; font-size: 22px; }
  .zt-z { width: 84px; font-size: 20px; }
  .zt-h { font-size: 20px; }
  .slidev-layout p.zt-som { font-size: 18px; }
}
</style>
