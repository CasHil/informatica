<script setup lang="ts">
/**
 * Een functie die een functie teruggeeft, als fabriek en machines. De fabriek groter_dan(grens)
 * maakt machines; elke machine heeft de grens waarmee hij gemaakt is erin zitten, ook als de
 * fabriek al klaar is. Eén klik per stap. Het beeld hangt alleen af van het kliknummer.
 *
 *   <FabriekSpoor />       clicks: 5
 *
 * Klik 1: boven_50 = groter_dan(50). Klik 2: boven_10 = groter_dan(10).
 * Klik 3, 4, 5: boven_50(64), boven_50(30), boven_10(30).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const k = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 5))

const machines = [
  { naam: 'boven_50', grens: 50 },
  { naam: 'boven_10', grens: 10 },
]
const aanroepen = [
  { m: 0, x: 64 },
  { m: 0, x: 30 },
  { m: 1, x: 30 },
]
const zichtbaar = computed(() => machines.filter((_, i) => k.value >= i + 1))
const nu = computed(() => (k.value >= 3 ? aanroepen[k.value - 3] : null))
const uitslag = computed(() => (nu.value ? nu.value.x > machines[nu.value.m].grens : null))
</script>

<template>
  <div class="fb">
    <div class="fb-fabriek">
      <div class="fb-kop">groter_dan(grens)</div>
      <div class="fb-tekst">maakt een machine</div>
      <div class="fb-regel" :class="{ 'is-nu': k === 1 }">boven_50 = groter_dan(50)</div>
      <div class="fb-regel" :class="{ 'is-nu': k === 2, 'is-later': k < 2 }">boven_10 = groter_dan(10)</div>
    </div>
    <div class="fb-pijl">→</div>
    <div class="fb-machines">
      <div
        v-for="(m, i) in zichtbaar"
        :key="m.naam"
        class="fb-machine"
        :class="{ 'is-aan': nu && nu.m === i }"
      >
        <div class="fb-naam">{{ m.naam }}</div>
        <div class="fb-binnen">grens = {{ m.grens }}</div>
        <div class="fb-test">x &gt; {{ m.grens }}</div>
      </div>
      <div v-if="!zichtbaar.length" class="fb-leeg">nog geen machine</div>
    </div>
    <div class="fb-aanroep">
      <template v-if="nu">
        <code>{{ machines[nu.m].naam }}({{ nu.x }})</code>
        <span class="fb-is">{{ nu.x }} &gt; {{ machines[nu.m].grens }}?</span>
        <b class="fb-uit" :class="{ 'is-ja': uitslag }">{{ uitslag ? 'True' : 'False' }}</b>
      </template>
    </div>
  </div>
</template>

<style>
.fb { display: grid; grid-template-columns: 340px 40px 1fr; align-items: start; column-gap: 20px; row-gap: 22px; margin-top: 14px; }
.fb-fabriek {
  background: var(--c-forest); color: var(--c-cream); border-radius: var(--r-sm); padding: 16px 18px;
  display: flex; flex-direction: column; gap: 8px;
}
.fb-kop { font-family: var(--f-mono); font-size: 26px; font-weight: 700; }
.fb-tekst { font-size: 18px; color: var(--c-sage); }
.fb-regel { font-family: var(--f-mono); font-size: 19px; padding: 4px 8px; border-radius: var(--r-sm); transition: opacity 0.3s ease; }
.fb-regel.is-nu { background: var(--c-sunflower); color: var(--c-ink); }
.fb-regel.is-later { color: var(--c-sage); outline: 2px dashed var(--c-sage); outline-offset: -2px; }
.fb-pijl { font-size: 36px; font-weight: 700; color: var(--c-moss); padding-top: 28px; text-align: center; }
.fb-machines { display: flex; gap: 22px; min-height: 130px; }
.fb-machine {
  background: var(--c-track); border-left: 6px solid var(--c-sage); border-radius: var(--r-sm);
  padding: 12px 18px; min-width: 190px; animation: fb-in 0.3s ease;
  transition: background-color 0.3s ease;
}
.fb-machine.is-aan { background: var(--c-sunflower); border-left-color: var(--c-forest); }
.fb-naam { font-family: var(--f-mono); font-size: 24px; font-weight: 700; }
.fb-binnen { font-size: 18px; color: var(--c-moss); margin-top: 6px; }
.fb-machine.is-aan .fb-binnen { color: var(--c-forest); }
.fb-test { font-family: var(--f-mono); font-size: 22px; margin-top: 4px; }
.fb-leeg { font-size: 20px; color: var(--c-moss); padding-top: 26px; }
.fb-aanroep {
  grid-column: 1 / span 3; display: flex; align-items: baseline; gap: 22px;
  min-height: 48px; font-size: 26px;
}
.fb-aanroep code { font-family: var(--f-mono); font-size: 30px; font-weight: 700; }
.fb-is { color: var(--c-moss); font-size: 22px; }
.fb-uit { font-family: var(--f-mono); font-size: 30px; color: var(--c-moss); }
.fb-uit.is-ja { color: var(--c-forest); }
@container dia (max-width: 700px) {
  .fb { grid-template-columns: minmax(0, 1fr); row-gap: 8px; margin-top: 8px; }
  .fb-pijl { transform: rotate(90deg); padding-top: 0; height: 36px; }
  .fb-machines { flex-wrap: wrap; gap: 10px; min-height: 0; }
  .fb-machine { min-width: 150px; padding: 10px 14px; }
  .fb-aanroep { grid-column: 1; flex-wrap: wrap; gap: 4px 14px; }
  .fb-aanroep code, .fb-uit { font-size: 26px; }
}
@keyframes fb-in { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
</style>
