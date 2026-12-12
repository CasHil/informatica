<script setup lang="ts">
/**
 * Waarom bij grote n alleen de grootste term telt: 3n² + 5n + 20 voor n = 10, 100, 1000 en 10 000.
 * Elke klik toont een rij: de drie termen, het totaal en totaal / n². Dat laatste gaat naar 3:
 * de lagere termen verdwijnen, de vaste factor 3 blijft. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(4, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const nl = new Intl.NumberFormat('nl-NL')
const getal = { format: (x: number) => nl.format(x).replace(/\./g, '\u00A0') }
const ns = [10, 100, 1000, 10000]
const rijen = ns.map((n) => {
  const a = 3 * n * n
  const b = 5 * n
  const c = 20
  const t = a + b + c
  return {
    n: getal.format(n),
    a: getal.format(a),
    b: getal.format(b),
    c: String(c),
    t: getal.format(t),
    aandeel: `${(a / t * 100).toFixed(1).replace('.', ',')}%`,
    verhouding: (t / (n * n)).toFixed(4).replace(/0+$/, '').replace('.', ','),
  }
})
</script>

<template>
  <div class="tm">
    <table class="tm-tabel">
      <thead>
        <tr><th>n</th><th>3n²</th><th>5n</th><th>20</th><th>totaal</th><th>totaal ÷ n²</th></tr>
      </thead>
      <tbody>
        <tr v-for="(r, i) in rijen" :key="r.n" class="tm-rij" :class="{ 'is-aan': klik > i, 'is-nu': klik === i + 1 }">
          <td class="tm-n">{{ r.n }}</td>
          <td class="tm-a">{{ r.a }}</td>
          <td>{{ r.b }}</td>
          <td>{{ r.c }}</td>
          <td>{{ r.t }}</td>
          <td class="tm-v">{{ r.verhouding }}</td>
        </tr>
      </tbody>
    </table>
    <p class="les-bijschrift" :class="{ 'is-aan': klik >= 4 }">Het totaal is ongeveer drie keer n². De 5n en de 20 tellen niet meer mee.</p>
  </div>
</template>

<style>
.tm { margin-top: 4px; }
.slidev-layout table.tm-tabel { font-size: 24px; margin-top: 10px; }
.tm-tabel th { padding-right: 34px; font-size: 22px; }
.tm-tabel td { padding-right: 34px; padding-top: 9px; padding-bottom: 9px; font-variant-numeric: tabular-nums; }
.tm-rij { opacity: 0; transition: opacity 0.4s ease; }
.tm-rij.is-aan { opacity: 1; }
.tm-n { font-weight: 900; color: var(--c-forest); }
.tm-a { font-weight: 700; }
.tm-rij.is-nu .tm-v { background: var(--c-sunflower); border-radius: var(--r-sm); font-weight: 900; padding-left: 8px; }
.tm .les-bijschrift { font-size: 22px; opacity: 0; transition: opacity 0.4s ease; }
.tm .les-bijschrift.is-aan { opacity: 1; }
@container dia (max-width: 700px) {
  .slidev-layout table.tm-tabel { font-size: 17px; letter-spacing: -0.01em; }
  .tm-tabel th { font-size: 16px; padding-right: 4px; vertical-align: bottom; }
  .tm-tabel td { padding-right: 4px; }
  .tm-rij.is-nu .tm-v { padding-left: 4px; }
}
</style>
