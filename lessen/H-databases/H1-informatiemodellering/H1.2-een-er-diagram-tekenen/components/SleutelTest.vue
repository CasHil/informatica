<script setup lang="ts">
/**
 * Een tabel met leden en een test: is deze combinatie van kolommen uniek?
 * Eén klik per stap. Het beeld hangt alleen af van het kliknummer; zet `clicks:` op stappen.length - 1.
 * Rijen die niet te onderscheiden zijn (zelfde waarden in de geteste kolommen) worden geel.
 *
 *   <SleutelTest :kolommen="['lid_id', 'naam', 'geboortejaar']" :rijen="[[1, 'Sam', 2009], [2, 'Noor', 2009]]"
 *                :stappen="[{ kolommen: [] }, { kolommen: ['naam'] }, { kolommen: ['lid_id'] }]" />
 *
 * - stap.kolommen: de kolommen die in deze stap getest worden (leeg: nog niets getest).
 * - stap.zeg: eigen tekst onder de tabel (anders volgt het oordeel automatisch).
 * - Een kolom die in geen enkele stap voor de huidige klik is getest en pas later voorkomt, blijft verborgen.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Stap { kolommen: string[]; zeg?: string }
const props = defineProps<{ kolommen: string[]; rijen: (string | number)[][]; stappen: Stap[] }>()

const { $clicks } = useSlideContext()
const i = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), props.stappen.length - 1))
const stap = computed(() => props.stappen[i.value])
const eerste = (k: string) => props.stappen.findIndex(s => s.kolommen.includes(k))
const zichtbaar = computed(() => props.kolommen.map((k) => { const e = eerste(k); return e === -1 || e <= i.value }))
const getest = computed(() => props.kolommen.map(k => stap.value.kolommen.includes(k)))

const dubbel = computed(() => {
  const ks = props.kolommen.map((k, j) => (stap.value.kolommen.includes(k) ? j : -1)).filter(j => j >= 0)
  if (!ks.length) return props.rijen.map(() => false)
  const sleutel = props.rijen.map(r => ks.map(j => r[j]).join('|'))
  return sleutel.map(s => sleutel.filter(t => t === s).length > 1)
})
const aantal = computed(() => dubbel.value.filter(Boolean).length)
const zin = computed(() => {
  if (stap.value.zeg) return stap.value.zeg
  if (!stap.value.kolommen.length) return ''
  return aantal.value ? `Niet uniek: ${aantal.value} rijen zijn niet te onderscheiden.` : 'Uniek: elke rij is anders.'
})
</script>

<template>
  <div class="slt">
    <table class="slt-tabel">
      <thead>
        <tr>
          <th v-for="(k, j) in kolommen" :key="k" v-show="zichtbaar[j]" :class="{ 'is-getest': getest[j] }">{{ k }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(r, a) in rijen" :key="a" :class="{ 'is-dubbel': dubbel[a] }">
          <td v-for="(w, j) in r" :key="j" v-show="zichtbaar[j]" :class="{ 'is-getest': getest[j] }">{{ w }}</td>
        </tr>
      </tbody>
    </table>
    <p class="slt-zeg" :class="{ 'is-fout': aantal > 0 }">{{ zin }}&nbsp;</p>
  </div>
</template>

<style>
.slt { margin-top: 6px; }
.slt-tabel { border-collapse: collapse; font-size: 22px; }
.slidev-layout .slt-tabel th, .slidev-layout .slt-tabel td { padding: 6px 22px; text-align: left; border: 0; background: transparent; }
.slidev-layout .slt-tabel th { color: var(--c-moss); font-weight: 700; border-bottom: 3px solid var(--c-forest); }
.slidev-layout .slt-tabel td { color: var(--c-ink); border-bottom: 1px solid var(--c-sage); }
.slidev-layout .slt-tabel th.is-getest { color: var(--c-forest); border-bottom-color: var(--c-sunflower); }
.slidev-layout .slt-tabel td.is-getest { font-weight: 700; }
.slidev-layout .slt-tabel tr.is-dubbel td { background: var(--c-sunflower); }
.slidev-layout p.slt-zeg { font-size: 24px; font-weight: 700; color: var(--c-forest); margin: 14px 0 0; min-height: 32px; }
@container dia (max-width: 700px) {
  .slidev-layout .slt-tabel th, .slidev-layout .slt-tabel td { padding: 6px 10px; }
  .slt-tabel { font-size: 20px; }
}
</style>
