<script setup lang="ts">
/**
 * Twee proefjes op vier geheime algoritmen: verdubbel n (10, 20, 40) en tel er één bij (10 naar 11).
 * Klik 0 toont de stappen bij n = 10, klik 1 de verdubbelproef (n = 20 en 40, met de factor),
 * klik 2 de proef "één erbij" (n = 11, met de factor), klik 3 de naam van elke groei.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 3` op de slide.
 *
 * Rekenwerk: A = 5n, B = n², C = n³, D = 2^n. Verdubbelen: A x 2, B x 4, C x 8, D x 1024 en daarna x 1 048 576.
 * Eén erbij: A 55 / 50 = 1,1; B 121 / 100 = 1,21; C 1331 / 1000 = 1,331; D x 2.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(3, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const nl = new Intl.NumberFormat('nl-NL')
const f = (g: number) => nl.format(g).replace(/\./g, ' ')

const rijen = [
  { naam: 'A', f: (n: number) => 5 * n, dubbel: ['× 2', '× 2'], erbij: '× 1,1', soort: 'polynomiaal' },
  { naam: 'B', f: (n: number) => n ** 2, dubbel: ['× 4', '× 4'], erbij: '× 1,21', soort: 'polynomiaal' },
  { naam: 'C', f: (n: number) => n ** 3, dubbel: ['× 8', '× 8'], erbij: '× 1,331', soort: 'polynomiaal' },
  { naam: 'D', f: (n: number) => 2 ** n, dubbel: ['× 1024', '× 1 048 576'], erbij: '× 2', soort: 'exponentieel' },
]
</script>

<template>
  <div class="pj" tabindex="0">
    <table class="pj-tabel">
      <thead>
        <tr>
          <th></th>
          <th>n = 10</th>
          <th :class="{ 'pj-uit': klik < 1 }">n = 20</th>
          <th :class="{ 'pj-uit': klik < 1 }">n = 40</th>
          <th :class="{ 'pj-uit': klik < 2 }">n = 11</th>
          <th :class="{ 'pj-uit': klik < 3 }"></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="r in rijen" :key="r.naam">
          <td class="pj-naam">{{ r.naam }}</td>
          <td>{{ f(r.f(10)) }}</td>
          <td :class="{ 'pj-uit': klik < 1 }">{{ f(r.f(20)) }}<br /><span class="pj-factor">{{ r.dubbel[0] }}</span></td>
          <td :class="{ 'pj-uit': klik < 1 }">{{ f(r.f(40)) }}<br /><span class="pj-factor">{{ r.dubbel[1] }}</span></td>
          <td :class="{ 'pj-uit': klik < 2 }">{{ f(r.f(11)) }}<br /><span class="pj-factor">{{ r.erbij }}</span></td>
          <td :class="['pj-soort', { 'pj-uit': klik < 3, 'is-exp': r.naam === 'D' }]">{{ r.soort }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style>
.pj { margin-top: 0; }
.slidev-layout table.pj-tabel { font-size: 24px; margin-top: 8px; }
.pj-tabel th { font-size: 22px; padding-right: 24px; }
.pj-tabel td { padding: 6px 24px 6px 0; font-variant-numeric: tabular-nums; vertical-align: top; line-height: 1.2; }
.pj-tabel th, .pj-tabel td { transition: opacity 0.4s ease; }
.pj-uit { opacity: 0; }
.pj-naam { font-weight: 900; color: var(--c-forest); font-size: 30px; }
.pj-factor { font-weight: 900; color: var(--c-moss); font-size: 22px; }
.pj-soort { font-weight: 700; color: var(--c-forest); }
.pj-soort.is-exp { background: var(--c-sunflower); border-radius: var(--r-sm); padding-left: 8px; color: var(--c-ink); }
@container dia (max-width: 700px) {
  .slidev-layout table.pj-tabel { font-size: 17px; }
  .pj-tabel th { font-size: 16px; padding-right: 8px; }
  .pj-tabel td { padding: 6px 6px 6px 0; }
  .pj-naam { font-size: 22px; }
  .pj-factor { font-size: 16px; }
  .pj-soort.is-exp { padding-left: 4px; }
  .pj { overflow-x: auto; }
}
</style>
