<script setup lang="ts">
/**
 * Een IPv4-adres als 32 bits, met een streep tussen netwerkdeel en apparaatdeel.
 * Elke klik zet de streep op de volgende waarde uit `stappen` en toont hoeveel adressen
 * er dan in het netwerk zitten. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks:` op de slide gelijk aan het aantal stappen.
 *
 *   <Adresbalk adres="10.4.8.77" :stappen="[24, 16, 23, 22, 21]" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  adres?: string
  stappen?: number[]
  at?: number
}>(), { adres: '10.4.8.77', stappen: () => [24, 16, 23, 22, 21], at: 1 })

const delen = computed(() => props.adres.split('.').map(Number))
const bits = (n: number) => n.toString(2).padStart(8, '0').split('')

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.stappen.length))
const n = computed<number | null>(() => (stap.value === 0 ? null : props.stappen[stap.value - 1]))
const aantal = computed(() => (n.value === null ? null : 2 ** (32 - n.value)))
const tekst = (x: number) => x.toLocaleString('en-US').replace(/,/g, ' ')
</script>

<template>
  <div class="ab">
    <div class="ab-getallen">
      <span v-for="(d, g) in delen" :key="g" class="ab-getal">{{ d }}</span>
    </div>
    <div class="ab-rij">
      <div v-for="(d, g) in delen" :key="g" class="ab-groep">
        <span
          v-for="(b, i) in bits(d)" :key="i" class="ab-bit"
          :class="{ 'is-net': n !== null && g * 8 + i < n, 'is-app': n !== null && g * 8 + i >= n, 'is-streep': n !== null && g * 8 + i === n }"
        >{{ b }}</span>
      </div>
    </div>
    <div class="ab-uit">
      <div class="ab-n" :class="{ 'is-aan': n !== null }">{{ n === null ? '/?' : '/' + n }}</div>
      <div class="ab-tekst">
        <template v-if="n !== null">
          <div>netwerkdeel: <strong>{{ n }}</strong> bits, apparaatdeel: <strong>{{ 32 - n }}</strong> bits</div>
          <div>adressen in het netwerk: <strong class="ab-aantal">2<sup>{{ 32 - n }}</sup> = {{ tekst(aantal!) }}</strong></div>
        </template>
        <template v-else>
          <div>Waar zet je de streep tussen netwerkdeel en apparaatdeel?</div>
        </template>
      </div>
    </div>
  </div>
</template>

<style>
.ab { margin-top: 10px; }
.ab-getallen { display: flex; gap: 28px; margin-bottom: 6px; }
.ab-getal { width: 192px; text-align: center; font-size: 30px; font-weight: 700; color: var(--c-forest); font-variant-numeric: tabular-nums; }
.ab-rij { display: flex; gap: 28px; }
.ab-groep { display: flex; gap: 4px; width: 192px; }
.ab-bit {
  flex: 1; height: 38px; display: flex; align-items: center; justify-content: center;
  font-size: 20px; font-weight: 700; font-family: var(--f-mono); border-radius: 4px;
  background: transparent; color: var(--c-moss); box-shadow: inset 0 0 0 2px var(--c-sage);
  transition: background-color 0.35s ease, color 0.35s ease;
}
.ab-bit.is-net { background: var(--c-forest); color: var(--c-cream); box-shadow: none; }
.ab-bit.is-app { background: var(--c-sage); color: var(--c-ink); box-shadow: none; }
.ab-bit.is-streep { box-shadow: -4px 0 0 var(--c-sunflower); }
.ab-uit { display: flex; align-items: center; gap: 28px; margin-top: 22px; }
.ab-n { font-size: 76px; font-weight: 700; line-height: 1; color: var(--c-moss); min-width: 150px; font-variant-numeric: tabular-nums; }
.ab-n.is-aan { color: var(--c-forest); }
.ab-tekst { font-size: 24px; line-height: 1.5; }
.ab-aantal { background: var(--c-sunflower); padding: 0 10px; border-radius: var(--r-sm); }
@container dia (max-width: 700px) {
  .ab-getallen, .ab-rij { gap: 8px; }
  .ab-getal, .ab-groep { width: auto; flex: 1; min-width: 0; }
  .ab-getal { font-size: 24px; }
  .ab-groep { gap: 2px; }
  .ab-bit { font-size: 16px; }
  .ab-uit { gap: 12px; flex-wrap: wrap; }
  .ab-n { font-size: 60px; min-width: 100px; }
  .ab-tekst { font-size: 20px; flex: 1 1 200px; }
}
</style>
