<script setup lang="ts">
/**
 * Merge sort als procedure: eerst splitsen tot rijtjes van één, dan steeds twee
 * rijtjes samenvoegen. De rijen staan onder elkaar als een ruit: bovenaan de
 * ongesorteerde rij, in het midden de losse kaarten, onderaan de gesorteerde rij.
 * Splitsen: één klik per laag. Samenvoegen: één klik per samenvoeging.
 * Rechts staan de gedachte en het aantal vergelijkingen tot nu toe.
 * Het beeld hangt alleen af van het kliknummer.
 *
 * Werkt voor een rij van 8 getallen (drie lagen). Zet `clicks: 10` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  rij?: number[]
  at?: number
}>(), {
  rij: () => [6, 2, 8, 4, 7, 1, 5, 3],
  at: 1,
})

function samen(a: number[], b: number[]) {
  const uit: number[] = []
  let i = 0
  let j = 0
  let v = 0
  while (i < a.length && j < b.length) {
    v++
    if (a[i] <= b[j]) uit.push(a[i++])
    else uit.push(b[j++])
  }
  return { uit: [...uit, ...a.slice(i), ...b.slice(j)], v }
}

/** Splitslagen: laag 0 is de hele rij, laag 3 zijn de losse kaarten. */
const splits = computed(() => {
  const lagen: number[][][] = [[props.rij]]
  for (let d = 0; d < 3; d++) {
    const volgende: number[][] = []
    for (const g of lagen[d]) {
      const m = Math.floor(g.length / 2)
      volgende.push(g.slice(0, m), g.slice(m))
    }
    lagen.push(volgende)
  }
  return lagen
})

interface Samenvoeging { rij: number; groep: number; uit: number[]; v: number; a: number[]; b: number[] }

/** Samenvoegingen in de volgorde waarin ze verschijnen: eerst alle paren, dan vieren, dan acht. */
const samenvoegingen = computed<Samenvoeging[]>(() => {
  const uit: Samenvoeging[] = []
  let huidig = splits.value[3]
  for (let r = 4; r <= 6; r++) {
    const nieuw: number[][] = []
    for (let g = 0; g < huidig.length; g += 2) {
      const s = samen(huidig[g], huidig[g + 1])
      uit.push({ rij: r, groep: g / 2, uit: s.uit, v: s.v, a: huidig[g], b: huidig[g + 1] })
      nieuw.push(s.uit)
    }
    huidig = nieuw
  }
  return uit
})

const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 10))
const zichtbaarSamen = computed(() => Math.max(0, klik.value - 3))

/** Alle zeven rijen van de ruit, met per groep of hij al zichtbaar is. */
const rijen = computed(() => {
  const uit: { groepen: { getallen: number[]; aan: boolean; nieuw: boolean }[]; soort: string }[] = []
  for (let d = 0; d <= 3; d++) {
    uit.push({
      soort: d === 0 ? '' : 'splitsen',
      groepen: splits.value[d].map(g => ({ getallen: g, aan: klik.value >= d, nieuw: klik.value === d && d > 0 })),
    })
  }
  for (let r = 4; r <= 6; r++) {
    const deze = samenvoegingen.value.map((s, k) => ({ s, k })).filter(x => x.s.rij === r)
    uit.push({
      soort: 'samenvoegen',
      groepen: deze.map(x => ({ getallen: x.s.uit, aan: x.k < zichtbaarSamen.value, nieuw: x.k === zichtbaarSamen.value - 1 })),
    })
  }
  return uit
})

const vergelijkingen = computed(() =>
  samenvoegingen.value.slice(0, zichtbaarSamen.value).reduce((t, s) => t + s.v, 0))

const gedachte = computed(() => {
  const k = klik.value
  if (k === 0) return `Acht getallen door elkaar: ${props.rij.join(' ')}.`
  if (k === 1) return 'Ik splits de rij in twee helften van vier.'
  if (k === 2) return 'Ik splits elke helft weer: rijtjes van twee.'
  if (k === 3) return 'Rijtjes van één. Een rijtje van één is altijd gesorteerd.'
  const s = samenvoegingen.value[k - 4]
  const woord = s.v === 1 ? 'vergelijking' : 'vergelijkingen'
  if (k === 10) return `Laatste keer samenvoegen: ${s.v} ${woord}. Samen ${vergelijkingen.value}.`
  const slot = ''
  return `Ik voeg ${s.a.join(' ')} en ${s.b.join(' ')} samen: ${s.v} ${woord}.${slot}`
})
</script>

<template>
  <div class="mb">
    <div class="mb-boom">
      <div v-for="(r, ri) in rijen" :key="ri" class="mb-rij" :class="`is-rij-${ri}`">
        <div class="mb-groepen" :style="{ gap: `${[0, 32, 18, 12, 18, 32, 0][ri]}px` }">
          <div
            v-for="(g, gi) in r.groepen"
            :key="gi"
            class="mb-groep"
            :class="{ 'is-aan': g.aan, 'is-nieuw': g.nieuw, 'is-samen': ri >= 4 }"
          >
            <span v-for="(w, wi) in g.getallen" :key="wi" class="mb-vak">{{ w }}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="mb-tekst">
      <p class="mb-gedachte">{{ gedachte }}</p>
      <p class="mb-tel">Vergelijkingen: <strong>{{ vergelijkingen }}</strong></p>
      <p class="mb-tel mb-ander" :class="{ 'is-aan': klik >= 10 }">Selection sort: <strong>28</strong></p>
    </div>
  </div>
</template>

<style>
.mb {
  display: grid;
  grid-template-columns: 590px 1fr;
  gap: 24px;
  align-items: start;
  margin-top: 4px;
}
.mb-rij { height: 46px; margin-bottom: 7px; }
.mb-groepen { display: flex; justify-content: center; }
.mb-groep {
  display: flex;
  gap: 3px;
  opacity: 0;
  transform: translateY(-6px);
  transition: opacity 0.35s ease, transform 0.35s ease;
}
.mb-groep.is-aan { opacity: 1; transform: none; }
.mb-rij.is-rij-0 .mb-groep { opacity: 1; transform: none; }
.mb-vak {
  width: 50px;
  height: 46px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--r-sm);
  background: var(--c-sage);
  color: var(--c-ink);
  font-size: 24px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.mb-groep.is-samen .mb-vak { background: var(--c-forest); color: var(--c-cream); }
.mb-rij.is-rij-3 .mb-vak { background: var(--c-forest); color: var(--c-cream); }
.mb-groep.is-nieuw .mb-vak { background: var(--c-sunflower); color: var(--c-ink); }
.slidev-layout p.mb-gedachte { font-size: var(--t-body); margin: 0; min-height: 7em; }
.slidev-layout p.mb-tel { font-size: 24px; color: var(--c-ink); margin: 6px 0 0; }
.mb-tel strong { color: var(--c-forest); font-variant-numeric: tabular-nums; }
.mb-ander { opacity: 0; transition: opacity 0.35s ease; }
.mb-ander.is-aan { opacity: 1; }
@container dia (max-width: 700px) {
  .mb { grid-template-columns: 1fr; gap: 12px; }
  .mb-groepen { gap: 10px !important; }
  .mb-vak { width: 40px; height: 40px; font-size: 22px; }
  .mb-rij { height: 40px; margin-bottom: 6px; }
  .slidev-layout p.mb-gedachte { min-height: 5em; }
}
</style>
