<script setup lang="ts">
/**
 * De keten van een apparaat dat voelt en beweegt: wereld, sensor, programma, actuator, en dan
 * weer de wereld. Eén klik laat het volgende blok verschijnen; de laatste klik zet de vaktermen
 * onder de blokken. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks:` op de slide op 5 (zonder namen: 4, met `zonderNamen`).
 *
 * <Keten :blokken="['Iemand loopt naar de deur', 'Bewegingssensor: ja', 'Beweging? Dan motor aan', 'Motor trekt de deur open']"
 *        terug="en weer van voren af aan" />
 *
 * `namen` zijn de vaktermen onder de blokken (standaard sensor, microcontroller, actuator).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  blokken: string[]
  terug?: string
  namen?: string[]
  zonderNamen?: boolean
}>(), {
  terug: 'en weer van voren af aan',
  namen: () => ['de wereld', 'sensor', 'microcontroller', 'actuator'],
  zonderNamen: false,
})

const { $clicks } = useSlideContext()
const s = computed(() => $clicks.value ?? 0)
const toonNamen = computed(() => !props.zonderNamen && s.value >= 5)
</script>

<template>
  <div class="kt">
    <div class="kt-rij">
      <template v-for="(b, i) in blokken" :key="i">
        <span v-if="i > 0" class="kt-pijl" :class="{ 'is-zichtbaar': s >= i }">→</span>
        <div class="kt-blok" :class="{ 'is-zichtbaar': s >= i, 'is-nu': s === i }">
          <p class="kt-tekst">{{ b }}</p>
          <p class="kt-naam" :class="{ 'is-zichtbaar': toonNamen }">{{ namen[i] }}</p>
        </div>
      </template>
    </div>
    <div class="kt-terug" :class="{ 'is-zichtbaar': s >= 4 }">
      <p class="kt-terugtekst">{{ terug }}</p>
    </div>
  </div>
</template>

<style>
.kt { margin-top: 28px; }
.kt-rij { display: flex; align-items: stretch; gap: 8px; }
.kt-blok {
  flex: 1 1 0;
  min-height: 150px;
  border-radius: 12px;
  background: var(--c-sage);
  color: var(--c-forest);
  padding: 14px 14px 10px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.3s, transform 0.3s;
}
.kt-blok.is-zichtbaar { opacity: 1; transform: none; }
.kt-blok.is-nu { background: var(--c-sunflower); }
.slidev-layout p.kt-tekst { font-size: 22px; font-weight: 700; line-height: 1.2; margin: 0; }
.slidev-layout p.kt-naam {
  font-size: 18px;
  font-weight: 900;
  margin: 10px 0 0;
  color: var(--c-forest);
  border-top: 2px solid var(--c-forest);
  padding-top: 6px;
  opacity: 0;
  transition: opacity 0.3s;
}
.slidev-layout p.kt-naam.is-zichtbaar { opacity: 1; }
.kt-pijl {
  align-self: center;
  font-size: 34px;
  font-weight: 900;
  color: var(--c-moss);
  opacity: 0;
  transition: opacity 0.3s;
}
.kt-pijl.is-zichtbaar { opacity: 1; }
.kt-terug {
  position: relative;
  margin: 0 12.5%;
  height: 44px;
  border: 4px solid var(--c-moss);
  border-top: 0;
  border-radius: 0 0 16px 16px;
  opacity: 0;
  transition: opacity 0.3s;
}
.kt-terug::before {
  content: '';
  position: absolute;
  left: -14px;
  top: -14px;
  border: 12px solid transparent;
  border-bottom: 14px solid var(--c-moss);
  border-top: 0;
}
.kt-terug.is-zichtbaar { opacity: 1; }
.slidev-layout p.kt-terugtekst {
  position: absolute;
  left: 50%;
  bottom: -16px;
  transform: translateX(-50%);
  margin: 0;
  background: var(--c-cream);
  padding: 0 14px;
  white-space: nowrap;
  font-size: 20px;
  font-weight: 700;
  color: var(--c-moss);
}
@container dia (max-width: 700px) {
  .kt-rij { flex-direction: column; gap: 4px; }
  .kt-blok { flex: 0 0 auto; min-height: 0; gap: 4px; }
  .kt-pijl { transform: rotate(90deg); line-height: 1; }
  .kt-terug { margin: 8px 0 0; height: auto; border: 4px solid var(--c-moss); border-radius: 12px; padding: 8px 14px; }
  .kt-terug::before { display: none; }
  .slidev-layout p.kt-terugtekst { position: static; transform: none; padding: 0; white-space: normal; font-size: 18px; text-align: center; background: none; }
}
@media (prefers-reduced-motion: reduce) {
  .kt-blok, .kt-pijl, .kt-terug, .kt-naam { transition: none; }
}
</style>
