<script setup lang="ts">
/**
 * Een Stroop-variant zonder kleuren. Tien rijen met het woord LINKS of RECHTS, links of rechts
 * op het scherm geplaatst. Opdracht: zeg waar het woord staat, niet wat het zegt.
 * Klik 0: opdracht. Klik 1: lijst A (woord en plek kloppen). Klik 2: lijst B (ze botsen).
 * De stopwatch bedient de docent. Zet `clicks: 2` op de slide.
 */
import { computed, onBeforeUnmount, ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const s = computed(() => Math.min(2, $clicks.value ?? 0))

// Plek van elk woord: l of r. Vaste volgorde zonder regelmaat.
const plek = ['l', 'r', 'r', 'l', 'r', 'l', 'l', 'r', 'l', 'r']
const rijen = computed(() =>
  plek.map((p) => {
    const eigenlijk = p === 'l' ? 'LINKS' : 'RECHTS'
    const anders = p === 'l' ? 'RECHTS' : 'LINKS'
    return { p, woord: s.value === 2 ? anders : eigenlijk }
  }),
)

const t = ref(0)
const loopt = ref(false)
let id: ReturnType<typeof setInterval> | undefined
function wissel() {
  if (loopt.value) { clearInterval(id); loopt.value = false; return }
  t.value = 0
  loopt.value = true
  const start = performance.now()
  id = setInterval(() => { t.value = (performance.now() - start) / 1000 }, 100)
}
onBeforeUnmount(() => clearInterval(id))
</script>

<template>
  <div class="rijen">
    <div class="rijen-links">
      <p class="rijen-kop">{{ s === 0 ? 'Zeg waar het woord staat.' : s === 1 ? 'Lijst A' : 'Lijst B' }}</p>
      <p class="les-bijschrift" style="font-size: 22px; color: var(--c-ink)">
        {{ s === 0 ? 'Niet wat het zegt. Allemaal tegelijk, zo snel als je kunt.' : 'Zeg het hardop, allemaal tegelijk.' }}
      </p>
      <p class="rijen-tijd">{{ t.toFixed(1) }} s</p>
      <button class="les-knop" :class="{ 'is-stil': loopt }" @click.stop="wissel()">{{ loopt ? 'Stop' : 'Start' }}</button>
    </div>
    <div class="rijen-bord">
      <div v-for="(r, i) in rijen" v-show="s > 0" :key="i" class="rijen-rij" :class="'is-' + r.p">
        <span>{{ r.woord }}</span>
      </div>
    </div>
  </div>
</template>

<style>
.rijen { display: grid; grid-template-columns: 260px 1fr; gap: var(--s-gap); align-items: start; }
.slidev-layout p.rijen-kop { font-size: var(--t-heading); font-weight: 800; margin: 0 0 8px; line-height: 1.15; }
.slidev-layout p.rijen-tijd { font-size: 64px; font-weight: 900; margin: 18px 0 8px; font-variant-numeric: tabular-nums; color: var(--c-forest); }
.rijen-bord { background: var(--c-track); border-radius: var(--r-sm); height: 350px; padding: 8px 24px; display: flex; flex-direction: column; justify-content: space-between; }
.rijen-rij { display: flex; font-size: 24px; font-weight: 800; line-height: 1.1; color: var(--c-forest); }
.rijen-rij.is-r { justify-content: flex-end; }
</style>
