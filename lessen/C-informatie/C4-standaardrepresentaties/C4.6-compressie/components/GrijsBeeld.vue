<script setup lang="ts">
/**
 * Een grijs plaatje van 24 bij 12 pixels (elke pixel 0 tot en met 255, 8 bits), links het origineel,
 * rechts het plaatje nadat elke waarde is afgerond op stappen van 8, 16, 32, 64 of 128.
 * Eronder het aantal stukken (gelijke buren in een rij) en de bits na run-length: elk stuk is een
 * waarde (8 bits) en een lengte (5 bits). Interactief: de docent klikt een knop (hangt niet aan het kliknummer).
 *
 *   <GrijsBeeld />
 */
import { computed, ref } from 'vue'

const B = 24
const H = 12
const origineel: number[][] = Array.from({ length: H }, (_rij, r) =>
  Array.from({ length: B }, (_kolom, c) => {
    const lucht = 215 - 9 * r
    const ruis = ((r * 7 + c * 13 + r * c * 3) % 9) - 4
    const boom = c >= 15 && c <= 18 && r >= 4 ? 70 : null
    const kroon = c >= 13 && c <= 20 && r >= 1 && r <= 4 ? 90 : null
    return Math.max(0, Math.min(255, (boom ?? kroon ?? lucht) + ruis))
  }))

const stappen = [1, 8, 16, 32, 64, 128]
const stap = ref(1)
const afgerond = computed(() => origineel.map(rij => rij.map(v => (stap.value === 1 ? v : Math.min(255, Math.floor(v / stap.value + 0.5) * stap.value)))))
const stukken = computed(() => afgerond.value.reduce((som, rij) => {
  let n = 1
  for (let i = 1; i < rij.length; i++) if (rij[i] !== rij[i - 1]) n++
  return som + n
}, 0))
const bitsNa = computed(() => stukken.value * 13)
const bitsVoor = B * H * 8
const percentage = computed(() => Math.round((bitsNa.value / bitsVoor) * 100))
const kleur = (v: number) => `rgb(${v}, ${v}, ${v})`
</script>

<template>
  <div class="gb">
    <div class="gb-beelden">
      <div>
        <div class="gb-plaat" :style="{ gridTemplateColumns: `repeat(${B}, var(--gb-px, 16px))` }">
          <template v-for="(rij, r) in origineel" :key="r">
            <span v-for="(v, c) in rij" :key="c" class="gb-pixel" :style="{ background: kleur(v) }" />
          </template>
        </div>
        <p class="les-bijschrift">origineel</p>
      </div>
      <div>
        <div class="gb-plaat" :style="{ gridTemplateColumns: `repeat(${B}, var(--gb-px, 16px))` }">
          <template v-for="(rij, r) in afgerond" :key="r">
            <span v-for="(v, c) in rij" :key="c" class="gb-pixel" :style="{ background: kleur(v) }" />
          </template>
        </div>
        <p class="les-bijschrift">{{ stap === 1 ? 'niet afgerond' : 'afgerond op stappen van ' + stap }}</p>
      </div>
    </div>
    <div class="gb-knoppen">
      <span class="gb-etiket">afronden op stappen van</span>
      <button v-for="s in stappen" :key="s" class="les-knop" :class="{ 'is-stil': s !== stap }" @click="stap = s">{{ s === 1 ? 'niet' : s }}</button>
    </div>
    <p class="gb-tel">
      <span>{{ stukken }} stukken</span>
      <span>{{ bitsNa }} bits (origineel {{ bitsVoor }})</span>
      <span class="gb-pct" :class="{ 'is-groter': percentage > 100 }">{{ percentage }}%</span>
    </p>
  </div>
</template>

<style>
.gb-beelden { display: flex; gap: 36px; }
.gb-plaat { display: grid; gap: 0; width: max-content; }
.gb-pixel { width: 16px; height: 16px; }
.gb-knoppen { display: flex; gap: 10px; align-items: center; margin-top: 8px; }
.gb-etiket { font-size: 20px; color: var(--c-moss); margin-right: 6px; }
.gb-tel { display: flex; gap: 32px; align-items: center; font-family: var(--f-mono); font-size: 22px; margin: 14px 0 0; }
.gb-pct { font-weight: 900; font-size: 30px; background: var(--c-sage); border-radius: var(--r-sm); padding: 0 12px; }
.gb-pct.is-groter { background: var(--c-sunflower); color: var(--c-ink); }
@container dia (max-width: 700px) {
  .gb-beelden { gap: 12px; }
  .gb-beelden > div { flex: 1 1 0; min-width: 0; }
  .gb-plaat { --gb-px: minmax(0, 1fr); width: 100%; }
  .gb-pixel { width: auto; height: auto; aspect-ratio: 1; }
  .gb-knoppen { flex-wrap: wrap; gap: 8px; }
  .gb-knoppen .les-knop { min-height: 34px; min-width: 34px; }
  .gb-tel { flex-wrap: wrap; gap: 4px 20px; font-size: 20px; }
}
</style>
