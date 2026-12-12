<script setup lang="ts">
/**
 * Zit een bestemming in hetzelfde netwerk als jij? Je eigen adres met prefixlengte staat links;
 * elke klik toont één bestemming en wat je ermee doet: direct bezorgen of naar de router.
 * Werkt voor prefixlengtes van 8, 16 en 24 (hele getallen). Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks:` op de slide gelijk aan het aantal bestemmingen.
 *
 *   <Buren eigen="192.168.5.20" :lengte="24" :doelen="[{ naam: 'printer', adres: '192.168.5.77' }]" gateway="192.168.5.1" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  eigen?: string
  lengte?: number
  gateway?: string
  doelen?: { naam: string; adres: string }[]
  at?: number
}>(), {
  eigen: '192.168.5.20',
  lengte: 24,
  gateway: '192.168.5.1',
  doelen: () => [
    { naam: 'printer', adres: '192.168.5.77' },
    { naam: 'server', adres: '203.0.113.80' },
    { naam: 'laptop van Daan', adres: '192.168.6.20' },
  ],
  at: 1,
})

const getallen = (a: string) => a.split('.').map(Number)
const hele = computed(() => Math.floor(props.lengte / 8))
const rijen = computed(() => props.doelen.map((d) => {
  const g = getallen(d.adres)
  const e = getallen(props.eigen)
  const zelfde = g.slice(0, hele.value).every((x, i) => x === e[i])
  return { ...d, g, zelfde }
}))
const { $clicks } = useSlideContext()
const getoond = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.doelen.length))
const eigenG = computed(() => getallen(props.eigen))
</script>

<template>
  <div class="br">
    <div class="br-eigen">
      <div class="br-label">jouw adres</div>
      <div class="br-adres">
        <span v-for="(x, i) in eigenG" :key="i" :class="{ 'is-net': i < hele }">{{ x }}<template v-if="i < 3">.</template></span>
        <span class="br-lengte">/{{ lengte }}</span>
      </div>
      <div class="br-label">de router van je netwerk: {{ gateway }}</div>
    </div>
    <div class="br-lijst">
      <div v-for="(r, i) in rijen" :key="i" class="br-rij" :class="{ 'is-aan': i < getoond, 'is-zelfde': i < getoond && r.zelfde, 'is-ander': i < getoond && !r.zelfde }">
        <div class="br-naam">{{ r.naam }}</div>
        <div class="br-adres">
          <span v-for="(x, j) in r.g" :key="j" :class="{ 'is-net': j < hele, 'is-gelijk': j < hele && x === eigenG[j], 'is-ongelijk': j < hele && x !== eigenG[j] }">{{ x }}<template v-if="j < 3">.</template></span>
        </div>
        <div class="br-besluit">{{ r.zelfde ? 'hetzelfde netwerk: direct bezorgen' : 'ander netwerk: naar de router' }}</div>
      </div>
    </div>
  </div>
</template>

<style>
.br { display: flex; flex-direction: column; gap: 22px; margin-top: 8px; }
.br-label { font-size: 18px; color: var(--c-moss); font-weight: 700; }
.br-adres { font-size: 34px; font-weight: 700; font-variant-numeric: tabular-nums; }
.br-adres .is-net { color: var(--c-forest); background: var(--c-sage); padding: 0 2px; border-radius: 4px; }
.br-lengte { color: var(--c-moss); margin-left: 8px; }
.br-lijst { display: flex; flex-direction: column; gap: 14px; }
.br-rij { display: grid; grid-template-columns: 200px 300px 1fr; align-items: center; gap: 16px; opacity: 0; transition: opacity 0.35s ease; }
.br-rij.is-aan { opacity: 1; }
.br-naam { font-size: 24px; }
.br-rij .br-adres { font-size: 30px; }
.br-rij .br-adres .is-ongelijk { background: var(--c-sunflower); color: var(--c-ink); }
.br-besluit { font-size: 22px; font-weight: 700; color: var(--c-ink); }
.br-rij.is-zelfde .br-besluit { color: var(--c-forest); }
.br-rij.is-ander .br-besluit { background: var(--c-sunflower); border-radius: var(--r-sm); padding: 2px 10px; justify-self: start; }
@container dia (max-width: 700px) {
  .br-rij { grid-template-columns: 1fr; gap: 2px; }
  .br-adres, .br-rij .br-adres { font-size: 28px; }
  .br-lijst { gap: 18px; }
  .br-besluit { font-size: 20px; }
}
</style>
