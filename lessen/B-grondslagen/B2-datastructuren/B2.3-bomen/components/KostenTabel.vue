<script setup lang="ts">
/**
 * Een tabel met stappen per taak en per structuur. Elke klik laat één cel zien, rij voor rij,
 * van links naar rechts. Eerst voorspelt de klas (een vraagteken), dan komt het getal.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <KostenTabel :kolommen="['Rij', 'Keten']" :rijen="[
 *     { taak: 'element 500 opvragen', waarden: ['1', '501'] },
 *   ]" />
 *
 * Zet `clicks:` op de slide gelijk aan het aantal rijen maal het aantal kolommen.
 * (Zelfde onderdeel als in B2.1, met de eigenschap `breed` erbij.)
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  kolommen: string[]
  rijen: { taak: string; waarden: string[] }[]
  at?: number
  /** Breedte van elke kolom met getallen, in px. */
  breed?: number
}>(), { at: 1, breed: 190 })

const { $clicks } = useSlideContext()
const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))
const k = computed(() => props.kolommen.length)
function open(r: number, c: number) { return stap.value > r * k.value + c }
function nu(r: number, c: number) { return stap.value === r * k.value + c + 1 }
</script>

<template>
  <div class="kt" :style="{ gridTemplateColumns: `minmax(0, 1fr) repeat(${k}, minmax(0, ${breed}px))` }">
    <div class="kt-kop" />
    <div v-for="c in kolommen" :key="c" class="kt-kop">{{ c }}</div>
    <template v-for="(r, i) in rijen" :key="i">
      <div class="kt-taak">{{ r.taak }}</div>
      <div v-for="(w, j) in r.waarden" :key="j" class="kt-cel" :class="{ 'is-open': open(i, j), 'is-nu': nu(i, j) }">
        <span class="kt-vraag">?</span><b>{{ w }}</b>
      </div>
    </template>
  </div>
</template>

<style>
.kt { display: grid; column-gap: 20px; row-gap: 16px; align-items: center; margin-top: 24px; max-width: 848px; }
.kt-kop { font-size: 24px; font-weight: 700; color: var(--c-forest); }
.kt-taak { font-size: 26px; }
.kt-cel { position: relative; height: 56px; }
.kt-cel > * {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--r-sm);
  transition: opacity 0.3s ease, background-color 0.35s ease;
}
.kt-vraag { font-size: 28px; font-weight: 900; color: var(--c-moss); box-shadow: inset 0 0 0 2px var(--c-sage); }
.kt-cel b {
  font-family: var(--f-mono);
  font-size: 30px;
  background: var(--c-sage);
  color: var(--c-ink);
  opacity: 0;
}
.kt-cel.is-open .kt-vraag { opacity: 0; }
.kt-cel.is-open b { opacity: 1; }
.kt-cel.is-nu b { background: var(--c-sunflower); }
@container dia (max-width: 700px) {
  .kt { column-gap: 10px; row-gap: 10px; margin-top: 12px; }
  .kt-kop { font-size: 18px; }
  .kt-taak { font-size: 20px; }
  .kt-cel b { font-size: 22px; }
}
</style>
