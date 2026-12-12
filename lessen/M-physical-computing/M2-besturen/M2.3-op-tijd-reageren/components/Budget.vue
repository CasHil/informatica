<script setup lang="ts">
/**
 * Hoe groot mag de sleep zijn? Een balk van de deadline wordt verdeeld in twee stukken:
 * de boom die opent (vast) en het wachten op de volgende blik (de sleep, hoogstens een ronde).
 * Klik 0: de deadline. Klik 1: de boom opent in 2000 ms. Klik 2: wat overblijft is het budget.
 * Klik 3: een sleep van 1000 ms past. Klik 4: een sleep van 2000 ms past niet.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <Budget />        zet `clicks: 4` op de slide
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), 4))
const DEADLINE = 3500
const BOOM = 2000
const stageB = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960)) // 960 in the deck
const breedte = computed(() => (stageB.value < 700 ? Math.max(300, stageB.value - 40) : 800))
const px = (ms: number) => (ms / 4500) * breedte.value
const sleep = computed(() => (stap.value === 3 ? 1000 : stap.value === 4 ? 2000 : 0))
const zeg = computed(() => [
  'Een auto mag hoogstens 3500 ms wachten. Dat is alle tijd die er is.',
  'De boom heeft 2000 ms nodig om te openen. Dat kun je niet verkorten.',
  'Wat overblijft is voor het wachten op de volgende blik: 3500 min 2000 is 1500 ms.',
  'Sleep 1000: in het slechtste geval 1000 plus 2000 is 3000. Dat past.',
  'Sleep 2000: in het slechtste geval 2000 plus 2000 is 4000. Dat past niet.',
][stap.value])
const bar = computed(() => {
  const s = stap.value
  const delen: { naam: string; ms: number; klas: string }[] = []
  if (s >= 3) delen.push({ naam: `sleep ${sleep.value}`, ms: sleep.value, klas: s === 4 ? 'is-laat' : 'is-wacht' })
  else if (s >= 2) delen.push({ naam: 'ruimte voor sleep: 1500', ms: DEADLINE - BOOM, klas: 'is-ruimte' })
  if (s >= 1) delen.push({ naam: 'boom opent: 2000', ms: BOOM, klas: 'is-boom' })
  return delen
})
</script>

<template>
  <div class="bg">
    <div class="bg-rij">
      <div class="bg-kop">deadline</div>
      <div class="bg-spoor">
        <div class="bg-deadline" :style="{ width: `${px(DEADLINE)}px` }">3500 ms</div>
      </div>
    </div>
    <div v-if="stap >= 1" class="bg-rij">
      <div class="bg-kop">de som</div>
      <div class="bg-spoor">
        <div
          v-for="d in bar" :key="d.naam" class="bg-deel" :class="d.klas"
          :style="{ width: `${px(d.ms)}px` }"
        >{{ d.naam }}</div>
        <div v-if="stap === 4" class="bg-over" :style="{ left: `${px(DEADLINE)}px` }" />
      </div>
    </div>
    <p class="bg-zeg">{{ zeg }}</p>
  </div>
</template>

<style>
.bg { margin-top: 24px; }
.bg-rij { display: grid; grid-template-columns: 110px 1fr; align-items: center; margin-bottom: 18px; }
.bg-kop { font-size: 18px; font-weight: 700; color: var(--c-moss); }
.bg-spoor { position: relative; display: flex; height: 54px; }
.bg-deadline, .bg-deel {
  display: flex; align-items: center; padding: 0 12px;
  font-size: 18px; font-weight: 700; color: var(--c-ink); white-space: nowrap; overflow: hidden;
  transition: width 0.3s ease;
}
.bg-deadline { background: var(--c-forest); color: var(--c-cream); border-radius: var(--r-sm); }
.bg-deel.is-boom { background: var(--c-forest); color: var(--c-cream); border-radius: var(--r-sm) 0 0 var(--r-sm); }
.bg-deel.is-ruimte { background: var(--c-sage); }
.bg-deel.is-wacht { background: var(--c-sage); }
.bg-deel.is-laat { background: var(--c-sunflower); }
.bg-over { position: absolute; top: -8px; bottom: -8px; width: 0; border-left: 3px dashed var(--c-moss); }
.slidev-layout p.bg-zeg { font-size: 22px; margin: 22px 0 0; max-width: none; min-height: 2.8em; }
@container dia (max-width: 700px) {
  .bg-rij { grid-template-columns: minmax(0, 1fr); row-gap: 4px; }
  .bg-spoor { height: 64px; }
  .bg-deadline, .bg-deel { font-size: 16px; padding: 0 8px; white-space: normal; line-height: 1.1; }
}
</style>
