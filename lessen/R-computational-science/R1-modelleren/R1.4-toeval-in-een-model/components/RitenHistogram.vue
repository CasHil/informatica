<script setup lang="ts">
/**
 * Hoe vaak wacht Sam 0, 1, 2, ... minuten? Elke klik laat meer ritten meetellen:
 * 1, 5, 30, 200 en 1000. De ritten komen uit echt Python (random.seed(3), de
 * functie rit() uit de les); ze staan hieronder als een rij cijfers.
 * Het beeld hangt alleen af van het kliknummer.
 *
 * Zet `clicks: 5` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  /** Aantal ritten dat bij klik 1, 2, ... meetelt. */
  stappen?: number[]
  /** Eén cijfer per rit: het aantal minuten wachten. */
  ritten?: string
}>(), {
  stappen: () => [1, 5, 30, 200, 1000],
  ritten: '1401210310012223133002120222232123122013203012132332210110203421123011204222200222231131111122302213222101120231005020344223222251221112121024312330112013001321402123232312210202021122432331412321201322121121011111330123211212222113231322111111021211323132212201301213223221241212122332120221341131111222243114133034111102311033212122121101233113014232114020021012101211022022113013312322220312123024213210112001222230320113224203221132113012133232332223223011213311132221020221131222221321043212311202102320121201211410203221113212202214201231011211510112411210122301112223040322124221211122300123232233212201112121413121311111122131202213213311312312220231012111210141322241100123322023324222114311410211022322213113121112341211223322110131153433311020141000121330221220211122023321120201320011120131422111302131333121132232030450321311212200112224312011102222412323224200154232112222212331120221122012112211122022123311121423141112211331021231121223121121023231303230132211121014113432103302321013',
})

const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), props.stappen.length))
const n = computed(() => (klik.value === 0 ? 0 : props.stappen[klik.value - 1]))
const reeks = computed(() => props.ritten.slice(0, n.value).split('').map(Number))
const aantallen = computed(() => [0, 1, 2, 3, 4, 5].map(k => reeks.value.filter(x => x === k).length))
const gemiddelde = computed(() => (n.value === 0 ? 0 : reeks.value.reduce((a, b) => a + b, 0) / n.value))
const pct = (k: number) => (n.value === 0 ? 0 : (aantallen.value[k] / n.value) * 100)
const fmt = (x: number) => x.toFixed(2).replace('.', ',')
</script>

<template>
  <div class="rh">
    <div class="rh-as">
      <span>100%</span><span>50%</span><span>0%</span>
    </div>
    <div class="rh-vlak">
      <div class="rh-lijn" style="top: 0" />
      <div class="rh-lijn" style="top: 50%" />
      <div v-for="k in 6" :key="k" class="rh-kolom">
        <div class="rh-staaf" :style="{ height: `${pct(k - 1)}%` }" />
        <div class="rh-label" :style="{ bottom: `calc(${pct(k - 1)}% + 4px)` }">
          {{ aantallen[k - 1] > 0 ? Math.round(pct(k - 1)) + '%' : '' }}
        </div>
      </div>
      <div v-if="n > 0" class="rh-wijzer" :style="{ left: `${((gemiddelde + 0.5) / 6) * 100}%` }" />
    </div>
    <div class="rh-x"><span v-for="k in 6" :key="k">{{ k - 1 }}</span></div>
    <p class="rh-onder">minuten wachten (blauwe driehoek: gemiddelde)</p>
    <p class="rh-cijfers">
      <template v-if="n === 0">Nog geen ritten gereden.</template>
      <template v-else>
        <strong>{{ n }}</strong> {{ n === 1 ? 'rit' : 'ritten' }}, gemiddeld <strong>{{ fmt(gemiddelde) }}</strong> minuten
      </template>
    </p>
  </div>
</template>

<style>
.rh { position: relative; width: 760px; margin-top: 8px; padding-left: 64px; }
.rh-as { position: absolute; left: 0; top: 0; height: 250px; width: 52px; display: flex; flex-direction: column; justify-content: space-between; text-align: right; font-size: 18px; color: var(--c-moss); }
.rh-vlak { position: relative; height: 250px; display: grid; grid-template-columns: repeat(6, 1fr); gap: 14px; border-bottom: 3px solid var(--c-ink); }
.rh-lijn { position: absolute; left: 0; right: 0; height: 0; border-top: 1px dashed var(--c-sage); }
.rh-kolom { position: relative; display: flex; align-items: flex-end; }
.rh-staaf { width: 100%; background: var(--c-forest); border-radius: 4px 4px 0 0; transition: height 0.6s cubic-bezier(0.65, 0, 0.35, 1); }
.rh-label { position: absolute; left: 0; right: 0; text-align: center; font-weight: 700; font-size: 18px; transition: bottom 0.6s cubic-bezier(0.65, 0, 0.35, 1); }
.rh-wijzer { position: absolute; bottom: -18px; width: 0; height: 0; border-left: 10px solid transparent; border-right: 10px solid transparent; border-bottom: 14px solid var(--c-sunflower); transform: translateX(-50%); transition: left 0.6s cubic-bezier(0.65, 0, 0.35, 1); }
.rh-x { display: grid; grid-template-columns: repeat(6, 1fr); gap: 14px; text-align: center; font-size: 22px; font-weight: 700; margin-top: 22px; }
.slidev-layout p.rh-onder { font-size: 18px; color: var(--c-moss); text-align: center; margin: 0; }
.slidev-layout p.rh-cijfers { font-size: 26px; margin: 10px 0 0; }
@container dia (max-width: 700px) {
.rh { width: 100%; box-sizing: border-box; padding-left: 56px; }
.rh-as { width: 48px; }
.rh-vlak, .rh-x { gap: 6px; }
}
</style>
