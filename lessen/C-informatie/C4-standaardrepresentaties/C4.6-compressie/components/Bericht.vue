<script setup lang="ts">
/**
 * Een weerbericht van 24 uur: elk uur is zon (Z), wolk (W), regen (R) of storm (S).
 * Onder elk uur staat de code van dat uur. Het beeld hangt alleen af van het kliknummer.
 *
 *   <Bericht modus="vast" />                        klik `at`: 2 bits per uur, samen 48 bits
 *   <Bericht modus="boom" />                        klik `at`: de korte codes, samen 38 bits
 *   <Bericht modus="stuk" />                        klik `at`: een code waarin je niet kunt terugkijken (zie slide 11)
 * Zet `clicks:` op de slide op `at` of hoger.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  modus?: 'vast' | 'boom' | 'geen'
  at?: number
  bericht?: string
}>(), { modus: 'geen', at: 1, bericht: 'ZZZZZWWZZZWZZWRWZZRZWZRS' })

const { $clicks } = useSlideContext()
const toon = computed(() => props.modus !== 'geen' && ($clicks.value ?? 0) >= props.at)
const codes = computed<Record<string, string>>(() =>
  props.modus === 'boom'
    ? { Z: '0', W: '10', R: '110', S: '111' }
    : { Z: '00', W: '01', R: '10', S: '11' })
const uren = computed(() => [...props.bericht].map(l => ({ l, code: codes.value[l] })))
const totaal = computed(() => uren.value.reduce((s, u) => s + u.code.length, 0))
</script>

<template>
  <div class="be">
    <div class="be-rij">
      <div v-for="(u, i) in uren" :key="i" class="be-uur">
        <span class="be-vak" :class="'is-' + u.l">{{ u.l }}</span>
        <code class="be-code" :class="{ 'is-uit': !toon }">{{ u.code }}</code>
      </div>
    </div>
    <p class="be-legenda">Z zon, W wolk, R regen, S storm. 24 uur.</p>
    <p class="be-totaal" :class="{ 'is-uit': !toon }">
      Samen: <b>{{ totaal }} bits</b>
    </p>
  </div>
</template>

<style>
.be { margin-top: 26px; }
.be-rij { display: flex; gap: 2px; }
.be-uur { width: 34px; display: flex; flex-direction: column; align-items: center; gap: 4px; }
.be-vak { width: 32px; height: 38px; line-height: 38px; text-align: center; font-family: var(--f-mono); font-weight: 900; font-size: 22px; border-radius: 4px; }
.be-vak.is-Z { background: var(--c-sunflower); color: var(--c-ink); }
.be-vak.is-W { background: var(--c-sage); color: var(--c-ink); }
.be-vak.is-R { background: var(--c-moss); color: var(--c-cream); }
.be-vak.is-S { background: var(--c-forest-deep); color: var(--c-cream); }
.slidev-layout .be-code { font-family: var(--f-mono); font-size: 16px; background: none; padding: 0; color: var(--c-ink); transition: opacity 0.3s ease; }
.be-code.is-uit, .be-totaal.is-uit { opacity: 0; }
.be-legenda { font-size: 18px; color: var(--c-moss); margin: 8px 0 0; }
.be-totaal { font-size: 30px; margin: 10px 0 0; transition: opacity 0.3s ease; }
.be-totaal b { font-family: var(--f-mono); background: var(--c-sunflower); color: var(--c-ink); border-radius: var(--r-sm); padding: 0 10px; }
@container dia (max-width: 700px) {
  .be-rij { flex-wrap: wrap; gap: 10px 2px; max-width: 440px; }
  .be-uur { width: 54px; }
  .be-vak { width: 44px; }
  .be-totaal { font-size: 26px; }
}
</style>
