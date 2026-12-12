<script setup lang="ts">
/**
 * Schermen van een prototype voor Leenbox (verzonnen app): "verleng je lening".
 * Het beeld hangt alleen af van het kliknummer (zet `clicks:` op 3).
 *
 *   modus="pad"          schermen verbonden met pijlen: klik 0 scherm 1, klik 1 scherm 2, klik 2 scherm 3,
 *                        klik 3 laat zien dat elke knop een pijl heeft (ook Annuleer)
 *   modus="toestanden"   dezelfde knop in vier toestanden: normaal, bezig, gelukt, mislukt
 *                        (klik 0 normaal, klik 1 bezig, klik 2 gelukt, klik 3 mislukt)
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = defineProps<{ modus: 'pad' | 'toestanden' }>()
const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, Math.min(3, $clicks.value ?? 0)))

type Item = { k: 'rij' | 'knop' | 'stil' | 'tekst'; t: string; s?: string; hot?: boolean }
type Scherm = { titel: string; items: Item[] }
const S: Record<string, Scherm> = {
  lijst: { titel: 'Mijn leningen', items: [
    { k: 'rij', t: 'Oplader USB-C', s: 'tot 14 dec' },
    { k: 'knop', t: 'Verleng', hot: true },
    { k: 'rij', t: 'HDMI-kabel', s: 'tot 17 dec' },
    { k: 'knop', t: 'Verleng' },
  ] },
  vraag: { titel: 'Verleng oplader', items: [
    { k: 'tekst', t: 'Nieuwe datum: 21 dec' },
    { k: 'knop', t: 'Bevestig', hot: true },
    { k: 'stil', t: 'Annuleer' },
  ] },
  bezig: { titel: 'Even wachten', items: [{ k: 'tekst', t: 'We verlengen je lening ...' }] },
  klaar: { titel: 'Gelukt', items: [
    { k: 'tekst', t: 'Verlengd tot 21 dec' },
    { k: 'knop', t: 'Naar mijn leningen' },
  ] },
  fout: { titel: 'Verlengen kan niet', items: [
    { k: 'tekst', t: 'Iemand anders heeft deze oplader gereserveerd. Breng hem terug voor 14 dec.' },
    { k: 'knop', t: 'Oké' },
  ] },
}
const pad = computed(() => [
  { s: S.lijst, naam: '1', aan: true, pijl: 'tik Verleng', hotAan: klik.value < 1 },
  { s: S.vraag, naam: '2', aan: klik.value >= 1, pijl: 'tik Bevestig', hotAan: klik.value < 2 },
  { s: S.klaar, naam: '3', aan: klik.value >= 2, pijl: '', hotAan: false },
])
const toest = computed(() => [
  { s: S.lijst, naam: 'Normaal', aan: true, hotAan: false, mark: false },
  { s: S.bezig, naam: 'Bezig', aan: klik.value >= 1, hotAan: false, mark: false },
  { s: S.klaar, naam: 'Gelukt', aan: klik.value >= 2, hotAan: false, mark: false },
  { s: S.fout, naam: 'Mislukt', aan: klik.value >= 3, hotAan: false, mark: true },
])
</script>

<template>
  <div v-if="modus === 'pad'" class="sm">
    <div class="sm-rij">
      <template v-for="(p, i) in pad" :key="i">
        <div v-if="i > 0" class="sm-pijl" :class="{ 'is-aan': p.aan }"><span>{{ pad[i - 1].pijl }}</span><i>→</i></div>
        <div class="sm-kolom" :class="{ 'is-aan': p.aan }">
          <b class="sm-naam">Scherm {{ p.naam }}</b>
          <div class="sm-tel">
            <div class="sm-kop">{{ p.s.titel }}</div>
            <div v-for="(it, j) in p.s.items" :key="j" class="sm-item" :class="['k-' + it.k, { 'is-hot': it.hot && p.hotAan }]">
              <span>{{ it.t }}</span><small v-if="it.s">{{ it.s }}</small>
            </div>
          </div>
        </div>
      </template>
    </div>
    <p class="sm-regel" :class="{ 'is-aan': klik >= 3 }">Elke knop heeft een pijl: ook Annuleer gaat ergens heen, terug naar scherm 1.</p>
  </div>
  <div v-else class="sm">
    <div class="sm-rij sm-vier">
      <div v-for="(p, i) in toest" :key="i" class="sm-kolom" :class="{ 'is-aan': p.aan, 'is-mark': p.mark && klik >= 3 }">
        <b class="sm-naam">{{ i + 1 }} {{ p.naam }}</b>
        <div class="sm-tel">
          <div class="sm-kop">{{ p.s.titel }}</div>
          <div v-for="(it, j) in p.s.items" :key="j" class="sm-item" :class="'k-' + it.k">
            <span>{{ it.t }}</span><small v-if="it.s">{{ it.s }}</small>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.sm { margin-top: 6px; }
.sm-rij { display: flex; align-items: flex-start; gap: 0; }
.sm-kolom { width: 196px; opacity: 0; transition: opacity 0.4s; }
.sm-kolom.is-aan { opacity: 1; }
.sm-vier .sm-kolom { width: 190px; margin-right: 22px; }
.sm-naam { display: block; font-size: 18px; color: var(--c-forest); margin-bottom: 6px; }
.sm-tel { height: 268px; border: 3px solid var(--c-forest); border-radius: 14px; overflow: hidden; background: var(--c-cream); display: flex; flex-direction: column; }
.sm-kolom.is-mark .sm-tel { border-color: var(--c-sunflower); box-shadow: 0 0 0 4px var(--c-sunflower); }
.sm-kop { background: var(--c-forest); color: var(--c-cream); font-size: 17px; font-weight: 700; padding: 8px 10px; }
.sm-item { margin: 8px 10px 0; font-size: 16px; line-height: 1.2; }
.sm-item.k-rij { background: #EDE5D0; border-radius: 4px; padding: 6px 8px; display: flex; flex-direction: column; }
.sm-item.k-rij small { color: var(--c-moss); font-size: 14px; }
.sm-item.k-knop { background: var(--c-forest); color: var(--c-cream); border-radius: 6px; padding: 7px 8px; text-align: center; font-weight: 700; }
.sm-item.k-stil { border: 2px solid var(--c-forest); color: var(--c-forest); border-radius: 6px; padding: 5px 8px; text-align: center; font-weight: 700; }
.sm-item.is-hot { box-shadow: 0 0 0 4px var(--c-sunflower); }
.sm-pijl { width: 74px; padding-top: 118px; text-align: center; opacity: 0; transition: opacity 0.4s; color: var(--c-forest); }
.sm-pijl.is-aan { opacity: 1; }
.sm-pijl span { display: block; font-size: 14px; font-weight: 700; line-height: 1.1; }
.sm-pijl i { font-style: normal; font-size: 34px; line-height: 1; }
.slidev-layout p.sm-regel { font-size: 22px; margin: 18px 0 0; opacity: 0; transition: opacity 0.4s; max-width: 760px; }
.slidev-layout p.sm-regel.is-aan { opacity: 1; }
@media (prefers-reduced-motion: reduce) { .sm-kolom, .sm-pijl, .sm-regel { transition: none; } }
@container dia (max-width: 700px) {
  .sm-rij { flex-direction: column; align-items: center; }
  .sm-pijl { width: auto; padding: 6px 0; display: flex; align-items: center; gap: 10px; }
  .sm-pijl span { font-size: 16px; }
  .sm-pijl i { transform: rotate(90deg); font-size: 30px; }
  .sm-rij.sm-vier { flex-direction: row; flex-wrap: wrap; justify-content: center; gap: 14px 22px; }
  .sm-vier .sm-kolom { margin-right: 0; }
  .sm-naam { font-size: 18px; }
  .sm-item.k-rij small { font-size: 16px; }
  .slidev-layout p.sm-regel { font-size: 20px; }
}
</style>
