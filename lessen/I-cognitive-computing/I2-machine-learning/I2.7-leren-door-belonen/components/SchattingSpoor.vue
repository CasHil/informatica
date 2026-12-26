<script setup lang="ts">
/**
 * Een schatting bijstellen, één klik per trekking. Per automaat staat een schatting
 * (de verwachte beloning, tussen 0 en 1). Na elke trekking: verrassing = beloning min
 * schatting, de schatting verandert met 0,2 maal de verrassing. Het beeld hangt alleen
 * af van het kliknummer.
 *
 * Zet `clicks:` op de slide gelijk aan het aantal trekkingen (standaard 8).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  /** [automaat (0 tot 2), beloning (0 of 1)] per trekking */
  trekkingen?: [number, number][]
  stap?: number
  at?: number
}>(), {
  trekkingen: () => [[0, 1], [1, 0], [2, 0], [2, 0], [2, 1], [1, 1], [2, 1], [2, 1]],
  stap: 0.2,
  at: 1,
})

const { $clicks } = useSlideContext()
const NAMEN = ['A', 'B', 'C']
const n = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.trekkingen.length))

const r2 = (v: number) => Math.round(v * 100) / 100

/** Geschiedenis van alle (we rekenen met twee decimalen, zoals de klas) schattingen, vanaf 0,5 voor elke automaat. */
const toestanden = computed(() => {
  const uit: { s: number[]; m?: number; b?: number; oud?: number; verrassing?: number; verandering?: number }[] = [{ s: [0.5, 0.5, 0.5] }]
  for (const [m, b] of props.trekkingen) {
    const vorig = uit[uit.length - 1].s
    const oud = vorig[m]
    const verrassing = r2(b - oud)
    const verandering = r2(props.stap * verrassing)
    const s = [...vorig]
    s[m] = r2(oud + verandering)
    uit.push({ s, m, b, oud, verrassing, verandering })
  }
  return uit
})
const nu = computed(() => toestanden.value[n.value])
const nl = (v: number, d = 2) => v.toFixed(d).replace('.', ',')
const plus = (v: number) => (v >= 0 ? '+' : '−') + nl(Math.abs(v))
const min = (v: number) => (v < 0 ? '−' : '') + nl(Math.abs(v))
</script>

<template>
  <div class="sch">
    <div class="sch-staven">
      <div v-for="i in 3" :key="i" class="sch-kolom">
        <div class="sch-balkvak">
          <div class="sch-balk" :class="{ 'is-nu': nu.m === i - 1 }" :style="{ height: nu.s[i - 1] * 100 + '%' }" />
        </div>
        <div class="sch-getal">{{ nl(nu.s[i - 1]) }}</div>
        <div class="sch-naam">{{ NAMEN[i - 1] }}</div>
      </div>
    </div>
    <div class="sch-uitleg">
      <div v-if="n === 0" class="sch-begin">Nog niets getrokken. Elke schatting is 0,50.</div>
      <template v-else>
        <div class="sch-regel"><span>trekking {{ n }}: automaat</span><b>{{ NAMEN[nu.m!] }}</b></div>
        <div class="sch-regel"><span>beloning</span><b>{{ nu.b }}</b></div>
        <div class="sch-regel"><span>schatting was</span><b>{{ nl(nu.oud!) }}</b></div>
        <div class="sch-regel"><span>verrassing (beloning min schatting)</span><b>{{ min(nu.verrassing!) }}</b></div>
        <div class="sch-regel"><span>verandering ({{ String(stap).replace('.', ',') }} maal verrassing)</span><b>{{ plus(nu.verandering!) }}</b></div>
        <div class="sch-regel is-nieuw"><span>schatting wordt</span><b>{{ nl(nu.s[nu.m!]) }}</b></div>
      </template>
    </div>
  </div>
</template>

<style>
.sch { display: grid; grid-template-columns: 330px 1fr; gap: 20px 44px; align-items: end; margin-top: 6px; }
.sch-staven { display: flex; gap: 26px; align-items: flex-end; }
.sch-kolom { display: flex; flex-direction: column; align-items: center; width: 90px; }
.sch-balkvak { height: 220px; width: 100%; display: flex; align-items: flex-end; border-bottom: 3px solid var(--c-moss); }
.sch-balk { width: 100%; background: var(--c-sage); transition: height 0.5s ease; border-radius: var(--r-sm) var(--r-sm) 0 0; }
.sch-balk.is-nu { background: var(--c-sunflower); }
.sch-getal { font-size: 28px; font-weight: 900; color: var(--c-forest); font-variant-numeric: tabular-nums; margin-top: 6px; }
.sch-naam { font-size: 36px; font-weight: 900; color: var(--c-forest); }
.sch-uitleg { font-size: 24px; display: flex; flex-direction: column; gap: 8px; padding-bottom: 8px; }
.sch-begin { font-size: 26px; }
.sch-regel { display: flex; justify-content: space-between; border-bottom: 1px solid var(--c-sage); padding-bottom: 3px; }
.sch-regel b { font-variant-numeric: tabular-nums; color: var(--c-forest); }
.sch-regel.is-nieuw b { background: var(--c-sunflower); color: var(--c-ink); padding: 0 12px; border-radius: var(--r-sm); }
@container dia (max-width: 700px) {
  .sch { grid-template-columns: minmax(0, 1fr); gap: 14px; }
  .sch-staven { justify-content: center; }
  .sch-uitleg { font-size: 22px; }
  .sch-regel { gap: 12px; }
  .sch-regel b { white-space: nowrap; }
}
</style>
