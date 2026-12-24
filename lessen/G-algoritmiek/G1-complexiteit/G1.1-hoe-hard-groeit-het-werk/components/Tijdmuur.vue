<script setup lang="ts">
/**
 * Hoe lang duurt het? Een computer doet 1 miljard (10^9) stappen per seconde. Drie balken op een
 * logaritmische tijdas (elke streepje is tien keer zoveel): n², n³ en 2^n, voor n = 10 tot 100.
 * Klik 0: n = 10. Elke klik gaat naar de volgende n. De lijn "1 dag" is de grens van haalbaar.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 7` op de slide.
 *
 * Rekenwerk: 2^40 = 1,1 x 10^12 stappen = 1100 s (18 minuten); 2^50 = 1,13 x 10^15 = 13 dagen;
 * 2^60 = 1,15 x 10^18 = 36,5 jaar; 2^80 = 1,2 x 10^24 = 38 miljoen jaar; 2^100 = 1,27 x 10^30 = 4 x 10^13 jaar.
 * Leeftijd van het heelal: ongeveer 13,8 miljard jaar (Planck 2018) = 4,4 x 10^17 s.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'
import { vind } from '../../../../../addon/gedeeld/vind'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const NS = [10, 20, 30, 40, 50, 60, 80, 100]
const klik = computed(() => Math.min(NS.length - 1, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const n = computed(() => NS[klik.value])

const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => breedte.value < 700)
const SNELHEID = 1e9
const LMIN = -9
const LMAX = 22
const BREED = 780
const pos = (log10s: number) => ((log10s - LMIN) / (LMAX - LMIN)) * 100

const DAG = 86400
const JAAR = 31_557_600
const merken = [
  { naam: '1 s', s: 1, rij: 0 },
  { naam: '1 uur', s: 3600, rij: 1 },
  { naam: '1 dag', s: DAG, rij: 0, dag: true },
  { naam: '1 jaar', s: JAAR, rij: 1 },
  { naam: 'heelal', s: 13.8e9 * JAAR, rij: 0 },
]

const soorten = computed(() => [
  { naam: 'n²', stappen: n.value ** 2 },
  { naam: 'n³', stappen: n.value ** 3 },
  { naam: '2ⁿ', stappen: 2 ** n.value },
].map((r) => {
  const s = r.stappen / SNELHEID
  return { ...r, s, breed: Math.max(0.3, pos(Math.log10(s))), haalbaar: s <= DAG, tekst: tijd(s) }
}))

const nl = new Intl.NumberFormat('nl-NL', { maximumSignificantDigits: 2 })
const g = (x: number) => nl.format(x).replace(/\./g, '')
const geteld = (x: number, ev: string, mv: string) => (Math.round(x) === 1 ? `1 ${ev}` : `${g(x)} ${mv}`)
const TIJDEN: { onder: number; zeg: (s: number) => string }[] = [
  { onder: 1e-6, zeg: s => geteld(s * 1e9, 'nanoseconde', 'nanoseconden') },
  { onder: 1e-3, zeg: s => geteld(s * 1e6, 'microseconde', 'microseconden') },
  { onder: 1, zeg: s => geteld(s * 1e3, 'milliseconde', 'milliseconden') },
  { onder: 120, zeg: s => `${g(s)} seconden` },
  { onder: 7200, zeg: s => `${g(s / 60)} minuten` },
  { onder: 2 * DAG, zeg: s => `${g(s / 3600)} uur` },
  { onder: 2 * JAAR, zeg: s => `${g(s / DAG)} dagen` },
  { onder: 1e4 * JAAR, zeg: s => `${g(s / JAAR)} jaar` },
  { onder: 1e6 * JAAR, zeg: s => `${g(s / JAAR / 1e3)} duizend jaar` },
  { onder: 1e9 * JAAR, zeg: s => `${g(s / JAAR / 1e6)} miljoen jaar` },
  { onder: 1e12 * JAAR, zeg: s => `${g(s / JAAR / 1e9)} miljard jaar` },
  { onder: Infinity, zeg: s => `${g(s / JAAR / 13.8e9)} keer de leeftijd van het heelal` },
]
function tijd(s: number): string {
  return vind(TIJDEN, t => s < t.onder).zeg(s)
}
</script>

<template>
  <div class="tm">
    <p class="tm-n">n = {{ n }}</p>
    <div class="tm-as" >
      <div
        v-for="m in merken"
        :key="m.naam"
        class="tm-merk"
        :class="{ 'is-dag': m.dag, 'is-laag': smal ? m.naam === '1 uur' : m.rij === 1, 'is-hoog': smal && m.naam === '1 dag' }"
        :style="{ left: pos(Math.log10(m.s)) + '%' }"
      >
        <span class="tm-merk-tekst">{{ m.naam }}</span>
      </div>
      <div v-for="r in soorten" :key="r.naam" class="tm-rij">
        <span class="tm-naam">{{ r.naam }}</span>
        <div class="tm-balk" :class="{ 'is-te-lang': !r.haalbaar }" :style="{ width: r.breed + '%' }">
          <span v-if="!smal && r.breed > (430 / BREED) * 100" class="tm-binnen">{{ r.tekst }}</span>
        </div>
        <span v-if="smal || r.breed <= (430 / BREED) * 100" class="tm-tekst">{{ r.tekst }}</span>
      </div>
    </div>
  </div>
</template>

<style>
.tm { margin-top: 0; }
.slidev-layout p.tm-n { font-size: 46px; font-weight: 900; line-height: 1; margin: 0 0 4px; color: var(--c-forest); }
.tm-as { position: relative; width: 782px; max-width: calc(100% - 56px); height: 270px; margin-left: 56px; margin-top: 36px; padding-top: 14px; border-left: 2px solid var(--c-forest); }
.tm-merk { position: absolute; top: -28px; bottom: 0; border-left: 2px dashed var(--c-sage); }
.tm-merk.is-dag { border-left: 3px solid var(--c-sunflower); }
.tm-merk-tekst { position: absolute; top: 0; left: 4px; font-size: var(--t-caption); color: var(--c-moss); white-space: nowrap; }
.tm-merk.is-laag .tm-merk-tekst { top: -22px; left: -18px; }
.tm-merk.is-dag .tm-merk-tekst { font-weight: 700; color: var(--c-ink); }
.tm-rij { position: relative; height: 54px; margin-top: 14px; display: flex; align-items: center; }
.tm-naam { position: absolute; left: -56px; width: 46px; text-align: right; font-size: 28px; font-weight: 900; color: var(--c-forest); }
.tm-binnen { display: block; text-align: right; padding-right: 10px; line-height: 34px; font-size: 22px; font-weight: 700; color: var(--c-cream); white-space: nowrap; }
.tm-balk { height: 34px; background: var(--c-moss); border-radius: 0 4px 4px 0; transition: width 0.5s ease; flex: none; }
.tm-balk.is-te-lang { background: var(--c-forest-deep); }
.tm-tekst { position: relative; margin-left: 10px; font-size: 22px; font-weight: 700; white-space: nowrap; background: var(--c-cream); padding: 0 6px; }
@container dia (max-width: 700px) {
  .tm-as { height: auto; padding-bottom: 8px; margin-top: 84px; }
  .tm-merk-tekst { font-size: 16px; }
  .tm-merk.is-hoog .tm-merk-tekst { top: -44px; left: 4px; }
  .tm-merk.is-laag .tm-merk-tekst { top: -22px; left: 4px; }
  .tm-rij { display: block; height: auto; margin-top: 12px; }
  .tm-naam { top: 0; line-height: 34px; }
  .tm-tekst { display: block; margin: 4px 0 0; padding: 0; background: none; white-space: normal; font-size: 20px; line-height: 1.2; }
}
@media (prefers-reduced-motion: reduce) { .tm-balk { transition: none; } }
</style>
