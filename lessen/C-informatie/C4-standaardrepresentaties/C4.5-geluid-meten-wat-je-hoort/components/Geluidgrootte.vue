<script setup lang="ts">
/**
 * De grootte van een ongecomprimeerd geluidsbestand: samples per seconde × bytes per sample
 * × kanalen × seconden. Elke klik zet een factor erbij en toont het tussenresultaat.
 * Klik 1: samples per seconde. Klik 2: bytes per sample. Klik 3: kanalen. Klik 4: seconden.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 *
 *   <Geluidgrootte :frequentie="44100" :bytes="2" :kanalen="2" :seconden="60" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ frequentie?: number; bytes?: number; kanalen?: number; seconden?: number; at?: number }>(), {
  frequentie: 44100,
  bytes: 2,
  kanalen: 2,
  seconden: 60,
  at: 1,
})
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const fmt = (n: number) => n.toLocaleString('nl-NL').replace(/\./g, ' ')
const delen = computed(() => [
  { getal: fmt(props.frequentie), tekst: 'samples per seconde', tot: props.frequentie, eenheid: 'samples per seconde' },
  { getal: String(props.bytes), tekst: `bytes per sample (${props.bytes * 8} bits)`, tot: props.frequentie * props.bytes, eenheid: 'bytes per seconde' },
  { getal: String(props.kanalen), tekst: props.kanalen === 2 ? 'kanalen (stereo)' : 'kanaal (mono)', tot: props.frequentie * props.bytes * props.kanalen, eenheid: 'bytes per seconde' },
  { getal: String(props.seconden), tekst: 'seconden', tot: props.frequentie * props.bytes * props.kanalen * props.seconden, eenheid: 'bytes' },
])
const nu = computed(() => (stap.value ? delen.value[stap.value - 1] : null))
const mb = computed(() => (nu.value && stap.value === 4 ? (nu.value.tot / 1_000_000).toLocaleString('nl-NL', { maximumFractionDigits: 1 }) : ''))
</script>

<template>
  <div class="gg">
    <div class="gg-rij">
      <template v-for="(d, i) in delen" :key="i">
        <span v-if="i > 0" class="gg-keer" :class="{ 'is-aan': stap > i }">×</span>
        <div class="gg-blok" :class="{ 'is-aan': stap > i, 'is-nu': stap === i + 1 }">
          <b>{{ d.getal }}</b>
          <span>{{ d.tekst }}</span>
        </div>
      </template>
    </div>
    <div class="gg-uit" :class="{ 'is-aan': !!nu }">
      <span class="gg-is">tot nu toe</span>
      <b>{{ nu ? fmt(nu.tot) : '' }}</b>
      <span class="gg-eenheid">{{ nu ? nu.eenheid : '' }}</span>
      <span v-if="mb" class="gg-mb">ongeveer {{ mb }} MB</span>
    </div>
  </div>
</template>

<style>
.gg { margin-top: 14px; }
.gg-rij { display: flex; align-items: stretch; gap: 14px; }
.gg-blok { display: flex; flex-direction: column; justify-content: center; width: 190px; min-height: 130px; padding: 10px 14px; border-radius: var(--r-sm); box-shadow: none; outline: 2px dashed var(--c-muted); outline-offset: -2px; transition: background-color 0.3s ease; }
.gg-blok.is-aan { box-shadow: inset 0 0 0 3px var(--c-sage); outline: none; }
.gg-blok.is-nu { background: var(--c-sage); box-shadow: inset 0 0 0 3px var(--c-forest); }
.gg-blok b { font-size: 48px; font-weight: 900; line-height: 1; color: var(--c-muted); font-variant-numeric: tabular-nums; }
.gg-blok span { font-size: 20px; color: var(--c-muted); margin-top: 6px; }
.gg-blok.is-aan b { color: var(--c-forest); }
.gg-blok.is-aan span { color: var(--c-ink); }
.gg-keer { align-self: center; font-size: 40px; font-weight: 900; color: var(--c-muted); transition: color 0.3s ease; }
.gg-keer.is-aan { color: var(--c-moss); }
.gg-uit { display: flex; align-items: baseline; flex-wrap: wrap; gap: 16px; margin-top: 34px; opacity: 0; transition: opacity 0.3s ease; }
.gg-uit.is-aan { opacity: 1; }
.gg-is { font-size: 22px; color: var(--c-moss); }
.gg-uit b { font-size: 64px; font-weight: 900; color: var(--c-forest); font-variant-numeric: tabular-nums; }
.gg-eenheid { font-size: 30px; }
.gg-mb { font-size: 36px; font-weight: 900; background: var(--c-sunflower); padding: 0 14px; border-radius: var(--r-sm); }
@container dia (max-width: 700px) {
  .gg-rij { flex-direction: column; gap: 4px; }
  .gg-blok { width: auto; min-height: 0; flex-direction: row; align-items: baseline; gap: 14px; padding: 6px 14px; }
  .gg-blok b { font-size: 36px; }
  .gg-blok span { margin-top: 0; }
  .gg-keer { font-size: 28px; line-height: 1; }
  .gg-uit { margin-top: 18px; gap: 4px 12px; }
  .gg-uit b { font-size: 48px; }
  .gg-mb { font-size: 28px; }
}
</style>
