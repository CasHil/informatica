<script setup lang="ts">
/**
 * Een regel broncode en wat de vertaler ervan maakt, rij voor rij. Eén klik onthult de vertaling van één rij.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks:` op de slide gelijk aan het aantal rijen.
 *
 *   <Vertaling :rijen="[{ bron: 'a = 3 + 4', doel: ['LAAD 3', 'TEL 4', 'BEWAAR 0'] }]" bronTitel="Python" doelTitel="Machinecode" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  rijen: { bron: string; doel: string[] }[]
  bronTitel?: string
  doelTitel?: string
  at?: number
}>(), { bronTitel: 'Broncode', doelTitel: 'Machinecode', at: 1 })

const { $clicks } = useSlideContext()
const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))
</script>

<template>
  <div class="vl">
    <div class="vl-kop">
      <span>{{ bronTitel }}</span><span />
      <span>{{ doelTitel }}</span>
    </div>
    <div v-for="(r, i) in rijen" :key="i" class="vl-rij" :class="{ 'is-open': stap > i, 'is-nu': stap === i + 1 }">
      <code class="vl-bron">{{ r.bron }}</code>
      <span class="vl-pijl">→</span>
      <div class="vl-doel">
        <code v-for="(d, j) in r.doel" :key="j">{{ d }}</code>
      </div>
    </div>
  </div>
</template>

<style>
.vl { margin-top: 18px; max-width: 840px; }
.vl-kop, .vl-rij { display: grid; grid-template-columns: 330px 50px 1fr; align-items: center; gap: 6px; }
.vl-kop { font-size: 18px; font-weight: 900; color: var(--c-moss); margin-bottom: 8px; }
.vl-rij { margin-bottom: 8px; min-height: 92px; }
.slidev-layout .vl-bron { font-size: 26px; background: var(--c-sage); padding: 8px 14px; border-radius: var(--r-sm); width: fit-content; }
.vl-pijl { font-size: 30px; font-weight: 900; color: var(--c-muted); text-align: center; transition: color 0.3s ease; }
.vl-doel { display: flex; flex-direction: column; gap: 3px; opacity: 0; transition: opacity 0.3s ease; }
.slidev-layout .vl-doel code { font-size: 24px; background: var(--c-forest); color: var(--c-cream); padding: 2px 12px; border-radius: var(--r-sm); width: fit-content; }
.vl-rij.is-open .vl-doel { opacity: 1; }
.vl-rij.is-open .vl-pijl { color: var(--c-forest); }
.vl-rij.is-nu .vl-doel code { background: var(--c-sunflower); color: var(--c-ink); }
@container dia (max-width: 700px) {
  .vl { max-width: 100%; }
  .vl-kop, .vl-rij { grid-template-columns: minmax(0, 1fr) 28px minmax(0, 1fr); gap: 4px; }
  .vl-pijl { font-size: 24px; }
  .slidev-layout .vl-bron { font-size: 20px; padding: 6px 8px; }
  .slidev-layout .vl-doel code { font-size: 20px; padding: 2px 8px; }
}
</style>
