<script setup lang="ts">
/**
 * Drie tabellen naast elkaar en het verband tussen een cijfer, een leerling en een vak.
 * Eén klik per stap. Het beeld hangt alleen af van het kliknummer. Zet `clicks:` op de slide
 * op stappen.length - 1. Elke stap beschrijft de hele stand:
 *
 *   <Verband :leerlingen="leerlingen" :vakken="vakken" :cijfers="cijfers" :zie="[1, 4, 6, 11]"
 *     :stappen="[{}, { cijfer: 1 }, { cijfer: 1, leerling: true }, { cijfer: 1, leerling: true, vak: true }]" />
 *
 * - `zie`: de cijfer_id's die in de cijfertabel getoond worden (een stukje van de tabel).
 * - `cijfer`: het cijfer_id dat oplicht. `leerling` en `vak`: toon de rij waar het cijfer naar verwijst.
 * - `zeg`: een zin onder de tabellen.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Cel = string | number
interface Tabel { naam: string; kolommen: string[]; rijen: Cel[][] }
interface Stap { cijfer?: number; leerling?: boolean; vak?: boolean; zeg?: string }

const props = withDefaults(defineProps<{
  leerlingen: Tabel
  vakken: Tabel
  cijfers: Tabel
  zie?: number[]
  stappen?: Stap[]
}>(), { stappen: () => [{}] })

const { $clicks } = useSlideContext()
const stap = computed<Stap>(() => {
  const i = Math.min(Math.max(0, $clicks.value ?? 0), props.stappen.length - 1)
  return props.stappen[i] ?? {}
})

const cijferRijen = computed(() => props.cijfers.rijen.filter(r => !props.zie || props.zie.includes(r[0] as number)))
const gekozen = computed(() => props.cijfers.rijen.find(r => r[0] === stap.value.cijfer))
const leerlingId = computed(() => gekozen.value?.[1])
const vakId = computed(() => gekozen.value?.[2])
const kolomsCijfers = ['cijfer_id', 'leerling_id', 'vak_id', 'cijfer']
const isGetal = (v: Cel) => typeof v === 'number' || /^-?\d+(\.\d+)?$/.test(String(v))
</script>

<template>
  <div class="vb">
    <div class="vb-rij">
      <div class="vb-tabel">
        <p class="vb-naam">cijfers <span>(een stukje, {{ cijferRijen.length }} van {{ cijfers.rijen.length }})</span></p>
        <table>
          <thead><tr><th v-for="k in kolomsCijfers" :key="k" :class="{ 'is-sleutel': (k === 'leerling_id' && stap.leerling) || (k === 'vak_id' && stap.vak) }">{{ k }}</th></tr></thead>
          <tbody>
            <tr v-for="r in cijferRijen" :key="r[0]" :class="{ 'is-aan': r[0] === stap.cijfer }">
              <td v-for="(k, j) in kolomsCijfers" :key="k" :class="{ 'is-getal': isGetal(r[j]), 'is-sleutel': r[0] === stap.cijfer && ((k === 'leerling_id' && stap.leerling) || (k === 'vak_id' && stap.vak)) }">{{ r[j] }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="vb-tabel">
        <p class="vb-naam">leerlingen</p>
        <table>
          <thead><tr><th v-for="k in leerlingen.kolommen" :key="k" :class="{ 'is-sleutel': k === 'leerling_id' && stap.leerling }">{{ k }}</th></tr></thead>
          <tbody>
            <tr v-for="r in leerlingen.rijen" :key="r[0]" :class="{ 'is-aan': stap.leerling && r[0] === leerlingId }">
              <td v-for="(k, j) in leerlingen.kolommen" :key="k" :class="{ 'is-getal': isGetal(r[j]), 'is-sleutel': stap.leerling && r[0] === leerlingId && j === 0 }">{{ r[j] }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="vb-tabel">
        <p class="vb-naam">vakken</p>
        <table>
          <thead><tr><th v-for="k in vakken.kolommen" :key="k" :class="{ 'is-sleutel': k === 'vak_id' && stap.vak }">{{ k }}</th></tr></thead>
          <tbody>
            <tr v-for="r in vakken.rijen" :key="r[0]" :class="{ 'is-aan': stap.vak && r[0] === vakId }">
              <td v-for="(k, j) in vakken.kolommen" :key="k" :class="{ 'is-getal': isGetal(r[j]), 'is-sleutel': stap.vak && r[0] === vakId && j === 0 }">{{ r[j] }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <p class="vb-zeg">{{ stap.zeg ?? '' }}&nbsp;</p>
  </div>
</template>

<style>
.vb { margin-top: 4px; }
.vb-rij { display: flex; gap: 22px; align-items: flex-start; }
.vb-tabel { flex: none; }
.slidev-layout p.vb-naam { font-size: 20px; font-weight: 900; color: var(--c-forest); margin: 0 0 4px; }
.slidev-layout p.vb-naam span { font-size: 16px; font-weight: 300; color: var(--c-moss); }
.slidev-layout .vb table { margin-top: 0; font-size: 16px; line-height: 1.15; border-collapse: separate; border-spacing: 0; }
.slidev-layout .vb th, .slidev-layout .vb td { padding: 3px 9px 3px 8px; white-space: nowrap; transition: background-color 0.3s; }
.slidev-layout .vb th { font-size: 15px; }
.slidev-layout .vb td.is-getal { text-align: right; }
.slidev-layout .vb tr.is-aan td { background: var(--c-sunflower); font-weight: 700; }
.slidev-layout .vb tr td.is-sleutel { background: var(--c-forest); color: var(--c-cream); }
.slidev-layout .vb th.is-sleutel { background: var(--c-sage); }
.slidev-layout p.vb-zeg { font-size: 22px; font-weight: 700; color: var(--c-forest); margin: 16px 0 0; min-height: 30px; }
@container dia (max-width: 700px) {
  .vb-rij { flex-direction: column; gap: 12px; max-width: 100%; }
  .vb-tabel { max-width: 100%; overflow-x: auto; }
  .slidev-layout .vb th { font-size: 16px; }
  .slidev-layout p.vb-naam span { font-size: 16px; }
  .slidev-layout p.vb-zeg { font-size: 20px; }
}
</style>
