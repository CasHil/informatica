<script setup lang="ts">
/**
 * Een woord stap voor stap bouwen met regels. Eén klik per regel: de regel wordt
 * toegepast op het meest linkse symbool dat erbij hoort. Het beeld hangt alleen af
 * van het kliknummer. Zet `clicks:` op de slide gelijk aan het aantal stappen.
 *
 * <Bouwen start="SOM" :nt="['SOM', 'CIJFER']" :stappen="[{ regel: 'SOM → CIJFER' }]" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  start?: string
  nt: string[]
  stappen: { regel: string }[]
}>(), { start: 'SOM' })

const { $clicks } = useSlideContext()
const k = computed(() => Math.min($clicks.value ?? 0, props.stappen.length))

const rijen = computed(() => {
  const uit: { tekens: string[]; regel: string; vervangen: number }[] = [
    { tekens: [props.start], regel: '', vervangen: -1 },
  ]
  for (const st of props.stappen) {
    const vorige = uit[uit.length - 1].tekens
    const [l, r] = st.regel.split('→').map((s) => s.trim())
    const i = vorige.indexOf(l)
    const nieuw = [...vorige.slice(0, i), ...r.split(/\s+/), ...vorige.slice(i + 1)]
    uit.push({ tekens: nieuw, regel: st.regel, vervangen: i })
  }
  return uit
})
const isNt = (s: string) => props.nt.includes(s)
const klaar = (i: number) => !rijen.value[i].tekens.some(isNt)
</script>

<template>
  <div class="bw">
    <div
      v-for="(r, i) in rijen"
      :key="i"
      class="bw-rij"
      :class="{ 'is-zichtbaar': i <= k, 'is-nieuw': i === k }"
    >
      <div class="bw-tekens">
        <span
          v-for="(s, j) in r.tekens"
          :key="j"
          :class="[isNt(s) ? 'bw-nt' : 'bw-t', { 'is-weg': i + 1 === k && rijen[i + 1].vervangen === j }]"
        >{{ s }}</span>
      </div>
      <div class="bw-regel">
        <template v-if="i > 0">
          <span v-for="(s, j) in r.regel.split(' ')" :key="j" :class="isNt(s) ? 'bw-nt' : 'bw-t'">{{ s }}</span>
        </template>
        <b v-if="klaar(i) && i <= k" class="bw-woord">een woord</b>
      </div>
    </div>
  </div>
</template>

<style>
.bw { display: flex; flex-direction: column; gap: 8px; margin-top: 16px; }
.bw-rij {
  display: grid;
  grid-template-columns: 430px 1fr;
  align-items: center;
  min-height: 64px;
  opacity: 0;
  transition: opacity 0.3s ease;
}
.bw-rij.is-zichtbaar { opacity: 1; }
.bw-rij:not(.is-nieuw).is-zichtbaar { color: var(--c-body); }
.bw-tekens { display: flex; gap: 16px; font-size: 44px; align-items: center; }
.bw-regel { display: flex; gap: 10px; font-size: 24px; align-items: center; }
.bw-nt { font-weight: 900; color: var(--c-forest); }
.bw-t { font-family: var(--f-mono); font-weight: 700; }
.bw-tekens .is-weg { background: var(--c-sunflower); border-radius: var(--r-sm); padding: 0 8px; }
.bw-woord { margin-left: 14px; font-size: 24px; color: var(--c-forest); }
@container dia (max-width: 700px) {
  .bw-rij { grid-template-columns: 1fr; min-height: 0; row-gap: 2px; }
  .bw-tekens { font-size: 36px; gap: 10px; }
}
</style>
