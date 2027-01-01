<script setup lang="ts">
/**
 * Een test van het scherm van Studieplek: drie ontwerpkeuzes, drie uitslagen.
 * Eerst alleen het scherm met de letters A, B en C (voorspellen), dan per klik de uitslag bij een keuze.
 * Het beeld hangt alleen af van het kliknummer (zet `clicks:` op 4).
 *
 *   klik 0  het scherm met A, B en C
 *   klik 1  uitslag A (kleine knop, Fitts)
 *   klik 2  uitslag B (negen links, Hick)
 *   klik 3  uitslag C (lichtgrijze datum, contrast)
 *   klik 4  de les van de proef
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, Math.min(4, $clicks.value ?? 0)))
const rijen = [
  { l: 'A', keuze: 'Kleine knop in de hoek', model: 'Fitts', uitslag: '3 van 4 testers tikten er eerst naast', ernst: 2 },
  { l: 'B', keuze: 'Negen links in het menu', model: 'Hick', uitslag: 'Alle 4 slaagden, maar zochten lang', ernst: 1 },
  { l: 'C', keuze: 'Lichtgrijze datum', model: 'Contrast', uitslag: '3 van 4 boekten de verkeerde dag', ernst: 3 },
]
const menu = ['Home', 'Plekken', 'Kaart', 'Uren', 'Regels', 'Help', 'Over', 'Mail', 'Meer']
</script>

<template>
  <div class="pf">
    <div class="pf-tel">
      <div class="pf-kop"><span>Studieplek</span><b class="pf-boek" data-bewust-slecht>Boek</b><i class="pf-tag" style="top: 8px; right: 52px;">A</i></div>
      <div class="pf-menu" data-bewust-slecht><span v-for="m in menu" :key="m">{{ m }}</span><i class="pf-tag" style="top: -12px; right: -6px;">B</i></div>
      <div class="pf-datum">Donderdag 12 dec, 10 uur<i class="pf-tag" style="top: 0; right: -6px;">C</i></div>
    </div>
    <div class="pf-uit">
      <p v-if="klik === 0" class="pf-vraag">Schrijf A, B of C op je wisbordje, met één reden.</p>
      <div v-for="(r, i) in rijen" :key="r.l" class="pf-rij" :class="{ 'is-aan': klik > i }">
        <b class="pf-l">{{ r.l }}</b>
        <span class="pf-k">{{ r.keuze }}<small>{{ r.model }}</small></span>
        <span class="pf-u">{{ r.uitslag }}</span>
        <b class="pf-e">{{ r.ernst }}</b>
      </div>
      <p class="pf-les" :class="{ 'is-aan': klik >= 4 }">Niemand schreef vooraf een verwachting op. Wie had er nu gelijk?</p>
      <p class="pf-bijschrift" :class="{ 'is-aan': klik >= 1 }">Test met vier testers. Het cijfer is de ernst (1 tot 4).</p>
    </div>
  </div>
</template>

<style>
.pf { display: flex; gap: 34px; margin-top: 4px; align-items: flex-start; }
.pf-tel { position: relative; width: 250px; height: 330px; border: 3px solid var(--c-forest); border-radius: 14px; background: var(--c-cream); overflow: visible; flex: none; }
.pf-kop { position: relative; display: flex; justify-content: space-between; align-items: center; background: var(--c-forest); color: var(--c-cream); font-weight: 700; font-size: 18px; padding: 8px 10px; border-radius: 10px 10px 0 0; }
.pf-boek { font-size: 11px; padding: 2px 5px; border: 1px solid var(--c-cream); border-radius: 3px; }
.pf-menu { position: relative; display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 5px; margin: 12px 10px; font-size: 12px; text-align: center; }
.pf-menu span { background: var(--c-track); border-radius: 3px; padding: 5px 0; }
.pf-datum { position: relative; margin: 20px 10px; font-size: 16px; color: var(--c-moss); }
.pf-tag { position: absolute; font-style: normal; width: 24px; height: 24px; border-radius: 50%; background: var(--c-sunflower); color: var(--c-ink); font-weight: 900; font-size: 14px; display: flex; align-items: center; justify-content: center; }
.pf-uit { flex: 1; display: flex; flex-direction: column; gap: 14px; }
.pf-rij { display: grid; grid-template-columns: 30px 230px 1fr 30px; gap: 10px; align-items: center; padding: 10px 12px; background: var(--c-track); border-radius: var(--r-sm); opacity: 0; transform: translateY(-6px); transition: opacity 0.4s, transform 0.4s; font-size: 19px; line-height: 1.2; min-height: 64px; }
.pf-rij.is-aan { opacity: 1; transform: none; }
.pf-l { color: var(--c-forest); font-size: 24px; }
.pf-k { display: flex; flex-direction: column; font-weight: 700; }
.pf-k small { font-weight: 400; color: var(--c-moss); font-size: 16px; }
.pf-e { color: var(--c-forest); font-size: 26px; text-align: center; }
.slidev-layout p.pf-vraag { font-size: 24px; font-weight: 700; margin: 0; }
.slidev-layout p.pf-les { font-size: 24px; font-weight: 700; margin: 8px 0 0; opacity: 0; transition: opacity 0.4s; max-width: 480px; }
.slidev-layout p.pf-bijschrift { font-size: 16px; color: var(--c-moss); margin: 0; opacity: 0; transition: opacity 0.4s; }
.slidev-layout p.pf-les.is-aan, .slidev-layout p.pf-bijschrift.is-aan { opacity: 1; }
@media (prefers-reduced-motion: reduce) { .pf-rij, .pf-les, .pf-bijschrift { transition: none; } }
@container dia (max-width: 700px) {
  .pf-tag { width: 26px; height: 26px; font-size: 16px; }
  .pf { flex-direction: column; align-items: stretch; gap: 20px; }
  .pf-tel { align-self: center; }
  .pf-rij { grid-template-columns: 30px minmax(0, 1fr) 30px; row-gap: 2px; }
  .pf-l { grid-row: 1 / 3; }
  .pf-k { grid-column: 2; grid-row: 1; }
  .pf-u { grid-column: 2; grid-row: 2; }
  .pf-e { grid-column: 3; grid-row: 1 / 3; }
  .slidev-layout p.pf-les { max-width: none; font-size: 22px; }
}
</style>
