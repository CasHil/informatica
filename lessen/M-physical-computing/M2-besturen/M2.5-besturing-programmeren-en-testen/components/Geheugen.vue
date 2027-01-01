<script setup lang="ts">
/**
 * Dezelfde zeven metingen, twee besturingen. De linker kijkt alleen naar de meting
 * (aan onder 20 graden). De rechter heeft een toestand en volgt het diagram: aan onder 19,5,
 * uit boven 20,5. Per klik komt één meting erbij; de laatste klik markeert de rijen
 * waarin dezelfde meting een ander antwoord geeft.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <Geheugen />        zet `clicks: 8` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), 8))

const metingen = [19.4, 19.8, 20.2, 20.6, 20.2, 19.8, 19.4]
const ONDER = 19.5
const BOVEN = 20.5
// de rechterkant: een toestand die onthoudt wat er daarvoor was
const rijen = (() => {
  let toestand = 'uit'
  return metingen.map((m) => {
    if (toestand === 'uit' && m < ONDER) toestand = 'aan'
    else if (toestand === 'aan' && m > BOVEN) toestand = 'uit'
    return { meting: m, zonder: m < 20 ? 'aan' : 'uit', met: toestand }
  })
})()
const fmt = (m: number) => m.toFixed(1).replace('.', ',')
const klaar = computed(() => stap.value >= 8)
const zeg = computed(() => {
  if (stap.value === 0) return 'Zeven metingen na elkaar. Links kijkt de besturing alleen naar de meting. Rechts volgt hij het diagram.'
  if (!klaar.value) return `Meting ${stap.value}: ${fmt(rijen[stap.value - 1].meting)} graden.`
  return 'Bij 20,2 en 19,8 geven de twee besturingen een ander antwoord. Rechts hangt het af van wat er daarvoor was.'
})
const opvallend = (i: number) => klaar.value && rijen[i].zonder !== rijen[i].met
</script>

<template>
  <div class="gh">
    <div class="gh-kop">
      <span>meting</span><span>alleen de meting: aan onder 20</span><span>met toestand: aan onder 19,5, uit boven 20,5</span>
    </div>
    <div
      v-for="(r, i) in rijen" :key="i" class="gh-rij"
      :class="{ 'is-leeg': stap <= i, 'is-nu': stap === i + 1, 'is-opvallend': opvallend(i) }"
    >
      <span class="gh-meting">{{ stap > i ? fmt(r.meting) : '?' }}</span>
      <span class="gh-uit" :class="{ 'is-aan': r.zonder === 'aan' }">{{ stap > i ? r.zonder : '' }}</span>
      <span class="gh-uit" :class="{ 'is-aan': r.met === 'aan' }">{{ stap > i ? r.met : '' }}</span>
    </div>
    <p class="gh-zeg">{{ zeg }}</p>
  </div>
</template>

<style>
.gh { margin-top: 10px; }
.gh-kop, .gh-rij { display: grid; grid-template-columns: 110px 1fr 1.3fr; column-gap: 20px; align-items: center; }
.gh-kop { font-size: 17px; font-weight: 700; color: var(--c-moss); margin-bottom: 6px; line-height: 1.2; }
.gh-rij { font-size: 22px; padding: 3px 8px; border-radius: 6px; }
.gh-rij.is-nu { background: var(--c-sage); }
.gh-rij.is-opvallend { background: var(--c-sunflower); --c-moss: var(--c-ink); --c-muted: var(--c-ink); }
.gh-meting { font-weight: 900; color: var(--c-forest); }
.gh-uit { font-weight: 700; color: var(--c-moss); }
.gh-uit.is-aan { color: var(--c-ink); }
.slidev-layout p.gh-zeg { font-size: 21px; margin: 10px 0 0; max-width: none; min-height: 2.6em; }
</style>
