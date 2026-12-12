<script setup lang="ts">
/**
 * Processor en geheugen praten met elkaar: de processor stuurt een adres, het geheugen
 * stuurt de inhoud terug (lezen), of de processor stuurt een adres met een nieuwe inhoud (schrijven).
 * Eén klik per stap. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 7` op de slide. Het voorbeeld: bereken 7 + 5 en bewaar de uitkomst op adres 6.
 * Met `kaal` zie je alleen het geheugen met adressen en inhoud (geen klikken nodig).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number; kaal?: boolean }>(), { at: 1, kaal: false })

interface Stap {
  doet: string
  /** Adres van het vakje waar het nu om gaat. */
  adres: number | null
  /** Richting van de pijl boven dat vakje en de tekst erbij. */
  pijl?: { richting: 'omlaag' | 'omhoog'; tekst: string }
  a: number | null
  b: number | null
  geheugen: number[]
}

const begin = [2, 0, 4, 7, 5, 1, 9, 3]
const met = (i: number, w: number) => begin.map((x, k) => (k === i ? w : x))

const stappen: Stap[] = [
  { doet: 'Rekenen: 7 + 5, uitkomst bewaren op adres 6', adres: null, a: null, b: null, geheugen: begin },
  { doet: 'LEES 3 naar A', adres: 3, pijl: { richting: 'omlaag', tekst: 'adres 3' }, a: null, b: null, geheugen: begin },
  { doet: 'LEES 3 naar A', adres: 3, pijl: { richting: 'omhoog', tekst: 'inhoud 7' }, a: 7, b: null, geheugen: begin },
  { doet: 'LEES 4 naar B', adres: 4, pijl: { richting: 'omlaag', tekst: 'adres 4' }, a: 7, b: null, geheugen: begin },
  { doet: 'LEES 4 naar B', adres: 4, pijl: { richting: 'omhoog', tekst: 'inhoud 5' }, a: 7, b: 5, geheugen: begin },
  { doet: 'A = A + B', adres: null, a: 12, b: 5, geheugen: begin },
  { doet: 'SCHRIJF A naar 6', adres: 6, pijl: { richting: 'omlaag', tekst: 'adres 6, inhoud 12' }, a: 12, b: 5, geheugen: begin },
  { doet: 'SCHRIJF A naar 6', adres: 6, a: 12, b: 5, geheugen: met(6, 12) },
]

const { $clicks } = useSlideContext()
const n = computed(() => props.kaal ? 0 : Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), stappen.length - 1))
const nu = computed(() => stappen[n.value])
/** Het vakje is net overschreven: de oude inhoud is weg. */
const nieuw = computed(() => n.value === stappen.length - 1)
const midden = (i: number) => `${i * 104 + 48}px`
</script>

<template>
  <div class="gr">
    <div v-if="!kaal" class="gr-proc">
      <b class="gr-titel">processor</b>
      <div class="gr-reg"><i>A</i><span>{{ nu.a ?? '' }}</span></div>
      <div class="gr-reg"><i>B</i><span>{{ nu.b ?? '' }}</span></div>
      <code class="gr-doet">{{ nu.doet }}</code>
    </div>
    <div v-if="!kaal" class="gr-pijlrij">
      <template v-if="nu.pijl && nu.adres !== null">
        <span class="gr-pijl" :class="`is-${nu.pijl.richting}`" :style="{ left: midden(nu.adres), '--i': nu.adres }" />
        <span class="gr-pijltekst" :style="{ left: `calc(${midden(nu.adres)} + 24px)` }">{{ nu.pijl.tekst }}</span>
      </template>
    </div>
    <div class="gr-rij">
      <div v-for="(w, i) in nu.geheugen" :key="i" class="gr-kolom">
        <div class="gr-vak" :class="{ 'is-nu': nu.adres === i, 'is-nieuw': nieuw && nu.adres === i }">{{ w }}</div>
        <div class="gr-adres">{{ i }}</div>
      </div>
    </div>
    <p class="les-bijschrift">geheugen: het getal in het vakje is de inhoud, het nummer eronder is het adres</p>
  </div>
</template>

<style>
.gr { width: 848px; margin-top: 4px; position: relative; }
.gr-proc {
  box-sizing: border-box;
  height: 96px;
  border-radius: var(--r-sm);
  background: var(--c-forest);
  color: var(--c-cream);
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 18px;
}
.gr-titel { font-size: 22px; font-weight: 700; width: 130px; }
.gr-reg { display: flex; align-items: center; gap: 8px; }
.gr-reg i { font-style: normal; font-size: 22px; font-weight: 700; color: var(--c-sage); }
.gr-reg span {
  width: 64px; height: 52px; display: flex; align-items: center; justify-content: center;
  background: var(--c-cream); color: var(--c-ink); border-radius: var(--r-sm);
  font-size: 26px; font-weight: 700;
}
.gr-doet { margin-left: auto; font-size: 24px; font-weight: 700; color: var(--c-sunflower); background: none !important; }
.gr-pijlrij { position: relative; height: 62px; }
.gr-pijl {
  position: absolute; top: 8px; width: 0; height: 0; transform: translateX(-50%);
  border-left: 14px solid transparent; border-right: 14px solid transparent;
}
.gr-pijl.is-omlaag { border-top: 40px solid var(--c-moss); }
.gr-pijl.is-omhoog { border-bottom: 40px solid var(--c-moss); }
.gr-pijltekst { position: absolute; top: 16px; font-size: 22px; font-weight: 700; color: var(--c-forest); white-space: nowrap; }
.gr-rij { display: flex; gap: 8px; }
.gr-kolom { width: 96px; display: flex; flex-direction: column; align-items: center; }
.gr-vak {
  box-sizing: border-box; width: 96px; height: 64px; display: flex; align-items: center; justify-content: center;
  background: var(--c-sage); border-radius: var(--r-sm); font-size: 28px; font-weight: 700; color: var(--c-ink);
  transition: background-color 0.3s ease;
}
.gr-vak.is-nu { box-shadow: inset 0 0 0 4px var(--c-sunflower); }
.gr-vak.is-nieuw { background: var(--c-sunflower); }
.gr-adres { font-size: 20px; color: var(--c-moss); margin-top: 4px; font-weight: 700; }
@container dia (max-width: 700px) {
  .gr { width: 100%; --cw: 50px; --gap: 5px; }
  .gr-proc { height: auto; flex-wrap: wrap; gap: 6px 12px; padding: 10px 14px; }
  .gr-titel { width: auto; }
  .gr-reg span { width: 48px; height: 44px; }
  .gr-doet { margin-left: 0; flex-basis: 100%; font-size: 20px; }
  .gr-pijlrij { height: 96px; }
  .gr-pijl { left: calc(var(--i) * (var(--cw) + var(--gap)) + var(--cw) / 2) !important; }
  .gr-pijltekst { left: 0 !important; right: 0; top: 54px; text-align: center; }
  .gr-rij { gap: var(--gap); }
  .gr-kolom, .gr-vak { width: var(--cw); }
  .gr-vak { font-size: 24px; }
}
</style>
