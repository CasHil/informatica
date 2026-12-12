<script setup lang="ts">
/**
 * Een tabel die je stap voor stap in kleinere tabellen knipt, of waarin je dubbele gegevens aanwijst.
 * Eén klik per stap. Het beeld hangt alleen af van het kliknummer: klik 0 is stappen[0], klik 1 is
 * stappen[1], enzovoort. Elke stap beschrijft de hele stand (niets wordt overgeërfd), dus vooruit,
 * terug en springen geven hetzelfde beeld. Zet `clicks:` op de slide op stappen.length - 1.
 *
 *   <SplitsSpoor :tabel="lijst" :stappen="[
 *     {},
 *     { kleur: { lid: 0, klas: 1, mentor: 1 } },
 *     { tabellen: [ { naam: 'leden', kolommen: ['lid', 'klas'], rijen: [...], kleur: 0, plek: 0 } ] },
 *   ]" />
 *
 * Een stap kent:
 * - `kleur`: kleur per kolom van de grote tabel (0 salie, 1 zonnebloem, 2 mos, 3 woud).
 * - `vet`: alleen deze kolommen blijven helder, de rest wordt grijs.
 * - `rij`: rijnummers (vanaf 0) die geel oplichten. `cellen`: [rij, kolom] paren die geel oplichten.
 * - `weg`: rijnummers die doorgehaald worden (gewist).
 * - `extra`: rijen die er nieuw bij komen (onderaan, geel).
 * - `tabellen`: toont deze tabellen in plaats van de grote tabel. Elke tabel:
 *   { naam, kolommen, rijen, kleur, plek, sleutel?, verw?, markeer? }. Tabellen met dezelfde `plek` staan onder elkaar.
 *   `markeer` zijn rijnummers die geel oplichten. `sleutel` is de kolom die onderstreept wordt (primaire sleutel). `verw` is { kolom: kleur van de
 *   tabel waarnaar de kolom wijst }: de kop krijgt die kleur en een pijltje.
 * - `zeg`: een korte zin onder het beeld.
 * Met `groot` krijgen tabellen met weinig rijen grotere letters.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Cel = string | number
interface Tabel { naam: string; kolommen: string[]; rijen: Cel[][] }
interface Tab extends Tabel {
  kleur: number
  plek: number
  sleutel?: string
  verw?: Record<string, number>
  markeer?: number[]
}
interface Stap {
  kleur?: Record<string, number>
  vet?: string[]
  rij?: number[]
  cellen?: [number, string][]
  weg?: number[]
  extra?: Cel[][]
  tabellen?: Tab[]
  zeg?: string
}

const props = withDefaults(defineProps<{
  tabel: Tabel
  stappen?: Stap[]
  /** Grotere letters voor tabellen met weinig rijen (zodat de klas ze achterin kan lezen). */
  groot?: boolean
}>(), { stappen: () => [{}], groot: false })

const { $clicks } = useSlideContext()
const stap = computed<Stap>(() => {
  const i = Math.min(Math.max(0, $clicks.value ?? 0), props.stappen.length - 1)
  return props.stappen[i] ?? {}
})

const isGetal = (v: Cel) => typeof v === 'number' || /^-?\d+(\.\d+)?$/.test(String(v))
const celAan = (r: number, k: string) =>
  !!stap.value.rij?.includes(r) || !!stap.value.cellen?.some(([rr, kk]) => rr === r && kk === k)
const kleurVan = (k: string) => stap.value.kleur?.[k]
const gedimd = (k: string) => !!stap.value.vet && !stap.value.vet.includes(k)

const stapels = computed(() => {
  const t = stap.value.tabellen ?? []
  const plekken = [...new Set(t.map(x => x.plek))].sort((a, b) => a - b)
  return plekken.map(p => t.filter(x => x.plek === p))
})
</script>

<template>
  <div class="sp" :class="{ 'is-groot': groot }">
    <div class="sp-beeld">
      <Transition name="sp-fade" mode="out-in">
        <div v-if="!stap.tabellen" key="groot" class="sp-groot">
          <table class="sp-tabel">
            <caption v-if="tabel.naam">{{ tabel.naam }}</caption>
            <thead>
              <tr>
                <th
                  v-for="k in tabel.kolommen" :key="k"
                  :class="[kleurVan(k) !== undefined ? 'sp-k' + kleurVan(k) : '', { 'is-dim': gedimd(k) }]"
                >{{ k }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(rij, r) in tabel.rijen" :key="r" :class="{ 'is-weg': stap.weg?.includes(r) }">
                <td
                  v-for="(k, j) in tabel.kolommen" :key="k"
                  :class="[
                    kleurVan(k) !== undefined ? 'sp-k' + kleurVan(k) : '',
                    { 'is-dim': gedimd(k), 'is-aan': celAan(r, k), 'is-getal': isGetal(rij[j]) },
                  ]"
                >{{ rij[j] }}</td>
              </tr>
              <tr v-for="(rij, r) in stap.extra ?? []" :key="'x' + r" class="is-extra">
                <td v-for="(k, j) in tabel.kolommen" :key="k" :class="{ 'is-getal': isGetal(rij[j]) }">{{ rij[j] }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div v-else :key="'tabs-' + stap.tabellen.map(t => t.naam + t.kolommen.join()).join('|')" class="sp-stapels">
          <div v-for="(stapel, s) in stapels" :key="s" class="sp-stapel">
            <table v-for="t in stapel" :key="t.naam" class="sp-tabel" :class="'sp-t' + t.kleur">
              <caption>{{ t.naam }}</caption>
              <thead>
                <tr>
                  <th
                    v-for="k in t.kolommen" :key="k"
                    :class="[{ 'is-sleutel': t.sleutel === k }, t.verw?.[k] !== undefined ? 'sp-v' + t.verw[k] : '']"
                  >{{ k }}<span v-if="t.verw?.[k] !== undefined" class="sp-pijl"> →</span></th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(rij, r) in t.rijen" :key="r">
                  <td v-for="(k, j) in t.kolommen" :key="k" :class="{ 'is-getal': isGetal(rij[j]), 'is-aan': t.markeer?.includes(r) }">{{ rij[j] }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </Transition>
    </div>
    <p v-if="stap.zeg" class="sp-zeg">{{ stap.zeg }}</p>
  </div>
</template>

<style>
.sp { margin-top: 4px; }
.sp-beeld { min-height: 0; }
.sp-stapels { display: flex; gap: 18px; align-items: flex-start; }
.sp-stapel { display: flex; flex-direction: column; gap: 10px; }
.slidev-layout table.sp-tabel {
  margin-top: 0;
  font-size: 16px;
  line-height: 1.1;
  border-collapse: separate;
  border-spacing: 0;
}
.slidev-layout table.sp-tabel caption {
  caption-side: top;
  text-align: left;
  font-family: var(--f-mono);
  font-weight: 700;
  font-size: 17px;
  color: var(--c-forest);
  padding: 0 0 3px 0;
}
.slidev-layout table.sp-tabel th,
.slidev-layout table.sp-tabel td {
  padding: 3px 12px 3px 8px;
  border-bottom: 1px solid var(--c-sage);
  white-space: nowrap;
  transition: background-color 0.3s, opacity 0.3s;
}
.slidev-layout table.sp-tabel th { background: var(--c-cream); font-size: 16px; }
.sp-stapels table.sp-tabel { font-size: 14px; }
.sp-stapels table.sp-tabel th, .sp-stapels table.sp-tabel td { font-size: 14px; padding: 2px 8px 2px 6px; }
.slidev-layout .sp.is-groot table.sp-tabel,
.slidev-layout .sp.is-groot table.sp-tabel th,
.slidev-layout .sp.is-groot table.sp-tabel td { font-size: 22px; }
.slidev-layout .sp.is-groot table.sp-tabel caption { font-size: 22px; }
.slidev-layout .sp.is-groot .sp-stapels { gap: 28px; }
.slidev-layout .sp.is-groot .sp-stapels table.sp-tabel,
.slidev-layout .sp.is-groot .sp-stapels table.sp-tabel th,
.slidev-layout .sp.is-groot .sp-stapels table.sp-tabel td { font-size: 22px; padding: 3px 10px 3px 8px; }
.slidev-layout .sp.is-groot p.sp-zeg { font-size: 22px; }
.slidev-layout table.sp-tabel td.is-getal { text-align: right; }
.slidev-layout table.sp-tabel td.is-aan { background: var(--c-sunflower) !important; color: var(--c-ink) !important; font-weight: 700; }
.slidev-layout table.sp-tabel tr.is-extra td { background: var(--c-sunflower); font-weight: 700; }
.slidev-layout table.sp-tabel .is-dim { color: #5f5d84; font-weight: 400; background: var(--c-cream); }
.slidev-layout table.sp-tabel tr.is-weg td { text-decoration: line-through; color: #5f5d84; }

.slidev-layout table.sp-tabel .sp-k0 { background: var(--c-sage); }
.slidev-layout table.sp-tabel .sp-k1 { background: var(--c-sunflower); }
.slidev-layout table.sp-tabel .sp-k2 { background: var(--c-moss); color: var(--c-cream); }
.slidev-layout table.sp-tabel .sp-k3 { background: var(--c-forest); color: var(--c-cream); }

.slidev-layout table.sp-t0 th { background: var(--c-sage); }
.slidev-layout table.sp-t1 th { background: var(--c-sunflower); }
.slidev-layout table.sp-t2 th { background: var(--c-moss); color: var(--c-cream); }
.slidev-layout table.sp-t3 th { background: var(--c-forest); color: var(--c-cream); }
.slidev-layout table.sp-tabel th.sp-v0 { box-shadow: inset 0 -4px 0 var(--c-sage); }
.slidev-layout table.sp-tabel th.sp-v1 { box-shadow: inset 0 -4px 0 var(--c-sunflower); }
.slidev-layout table.sp-tabel th.sp-v2 { box-shadow: inset 0 -4px 0 var(--c-moss); }
.slidev-layout table.sp-tabel th.sp-v3 { box-shadow: inset 0 -4px 0 var(--c-forest); }
.slidev-layout table.sp-tabel th.is-sleutel { text-decoration: underline; text-underline-offset: 3px; }
.sp-pijl { font-weight: 700; }
.slidev-layout p.sp-zeg { font-size: var(--t-caption); color: var(--c-moss); margin: 10px 0 0; }

@container dia (max-width: 700px) {
  .sp-stapels, .slidev-layout .sp.is-groot .sp-stapels { flex-direction: column; gap: 14px; }
  .sp-stapel { flex-direction: row; flex-wrap: wrap; gap: 10px 14px; }
  .slidev-layout .sp.is-groot table.sp-tabel,
  .slidev-layout .sp.is-groot table.sp-tabel th,
  .slidev-layout .sp.is-groot table.sp-tabel td,
  .slidev-layout .sp.is-groot .sp-stapels table.sp-tabel,
  .slidev-layout .sp.is-groot .sp-stapels table.sp-tabel th,
  .slidev-layout .sp.is-groot .sp-stapels table.sp-tabel td,
  .sp-stapels table.sp-tabel, .sp-stapels table.sp-tabel th, .sp-stapels table.sp-tabel td { font-size: 16px; }
  .slidev-layout .sp.is-groot table.sp-tabel caption { font-size: 18px; }
  .slidev-layout table.sp-tabel th, .slidev-layout table.sp-tabel td,
  .slidev-layout .sp.is-groot .sp-stapels table.sp-tabel th, .slidev-layout .sp.is-groot .sp-stapels table.sp-tabel td { padding: 3px 6px 3px 5px; white-space: normal; overflow-wrap: anywhere; }
  .slidev-layout .sp.is-groot p.sp-zeg { font-size: 18px; }
}
.sp-fade-enter-active, .sp-fade-leave-active { transition: opacity 0.25s; }
.sp-fade-enter-from, .sp-fade-leave-to { opacity: 0; }
@media (prefers-reduced-motion: reduce) {
  .sp-fade-enter-active, .sp-fade-leave-active { transition: none; }
}
</style>
