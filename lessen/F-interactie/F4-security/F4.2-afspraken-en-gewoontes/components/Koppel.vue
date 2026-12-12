<script setup lang="ts">
/**
 * Een afspraak en haar technische partner. Links staat de afspraak, rechts een
 * leeg vak: de klas voorspelt de techniek. Elke klik onthult één partner en
 * wat er misgaat als de afspraak ontbreekt.
 *
 *   <Koppel :stap="1" />   met `clicks: 2` op de slide
 *
 * De paren staan in koppels.ts (stap 1, 2 of 3). Het beeld hangt alleen af van het kliknummer.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { stappen } from './koppels'

const props = withDefaults(defineProps<{ stap: number; at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const open = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))
const paren = computed(() => stappen[props.stap - 1])
</script>

<template>
  <div class="kp">
    <div v-for="(p, i) in paren" :key="i" class="kp-paar" :class="{ 'is-open': open > i }">
      <div class="kp-kaart kp-afspraak">
        <span class="kp-label">{{ p.naam }}</span>
        {{ p.afspraak }}
      </div>
      <div class="kp-pijl">{{ open > i ? '↔' : '?' }}</div>
      <div class="kp-kaart kp-techniek">
        <span class="kp-label">{{ p.uitE2 ? 'Bekende maatregel' : 'Nieuwe maatregel' }}</span>
        <template v-if="open > i">{{ p.techniek }}</template>
        <template v-else>Welke maatregel hoort hierbij?</template>
      </div>
      <p class="kp-zonder">
        <template v-if="open > i"><b>Zonder de afspraak:</b> {{ p.zonder }}</template>
        <template v-else>&nbsp;</template>
      </p>
    </div>
  </div>
</template>

<style>
.kp { margin-top: 10px; }
.kp-paar {
  display: grid;
  grid-template-columns: 1fr 44px 1fr;
  gap: 8px;
  align-items: stretch;
  margin-bottom: 14px;
}
.kp-kaart {
  font-size: 20px;
  line-height: 1.25;
  padding: 10px 14px;
  border-radius: var(--r-sm);
  min-height: 92px;
}
.kp-afspraak { background: var(--c-sage); }
.kp-techniek { border: 2px dashed var(--c-moss); color: var(--c-moss); transition: background 0.3s; }
.kp-paar.is-open .kp-techniek { border: 2px solid var(--c-forest); background: var(--c-forest); color: var(--c-cream); }
.kp-label { display: block; font-size: 18px; font-weight: 700; margin-bottom: 2px; }
.kp-pijl { display: flex; align-items: center; justify-content: center; font-size: 30px; font-weight: 900; color: var(--c-forest); }
.slidev-layout p.kp-zonder {
  grid-column: 1 / -1;
  font-size: 20px;
  line-height: 1.25;
  margin: 2px 0 0;
  min-height: 26px;
}
@media (prefers-reduced-motion: reduce) {
  .kp-techniek { transition: none; }
}
@container dia (max-width: 700px) {
  .kp-paar { grid-template-columns: 1fr; gap: 4px; }
  .kp-pijl { transform: rotate(90deg); height: 34px; }
  .kp-kaart { min-height: 70px; }
}
</style>
