<script setup lang="ts">
/**
 * De instructiekaart van de oefenmachine: tien instructies met hun getal.
 * Klik 1 toont de zes van E1.3, klik 2 de drie met een hekje (het getal zelf, E1.5),
 * klik 3 de laatste (TOON). Zet `clicks: 3` op de slide.
 * Met `alles` staan ze er vanaf het begin en is de kaart lager; het slot is voor extra rijen eronder.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = defineProps<{ alles?: boolean }>()
const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)
const zichtbaar = (groep: number) => props.alles || klik.value >= groep
const nieuw = (groep: number) => !props.alles && klik.value === groep
const rijen = [
  { g: 1, code: '0', naam: 'STOP', wat: 'de machine houdt op' },
  { g: 1, code: '1 nn', naam: 'LAAD n', wat: 'A wordt de inhoud van cel n' },
  { g: 1, code: '2 nn', naam: 'TEL n', wat: 'A wordt A plus de inhoud van cel n' },
  { g: 1, code: '3 nn', naam: 'AFTREK n', wat: 'A wordt A min de inhoud van cel n' },
  { g: 1, code: '4 nn', naam: 'BEWAAR n', wat: 'cel n krijgt de inhoud van A' },
  { g: 1, code: '5 nn', naam: 'SPRING n', wat: 'de teller wordt n' },
  { g: 2, code: '6 ww', naam: 'LAAD #w', wat: 'A wordt het getal w' },
  { g: 2, code: '7 ww', naam: 'TEL #w', wat: 'A wordt A plus het getal w' },
  { g: 2, code: '8 ww', naam: 'AFTREK #w', wat: 'A wordt A min het getal w' },
  { g: 3, code: '9 nn', naam: 'TOON n', wat: 'de inhoud van cel n komt op het scherm' },
]
</script>

<template>
  <div class="kt" :class="{ 'is-laag': alles }">
    <div class="kt-kop"><span>getal</span><span>instructie</span><span>wat gebeurt er</span></div>
    <div v-for="r in rijen" :key="r.naam" class="kt-rij" :class="{ 'is-zichtbaar': zichtbaar(r.g), 'is-nieuw': nieuw(r.g) }">
      <code class="kt-code">{{ r.code }}</code><code class="kt-naam">{{ r.naam }}</code><span>{{ r.wat }}</span>
    </div>
    <slot :klik="klik" />
  </div>
</template>

<style>
.kt { --rij: 38px; --letter: 22px; --kop-onder: 4px; width: 860px; margin-top: 6px; }
.kt.is-laag { --rij: 28px; --letter: 20px; --kop-onder: 2px; margin-top: 4px; }
.kt-kop, .kt-rij { display: grid; grid-template-columns: 120px 210px 1fr; align-items: center; gap: 12px; }
.kt-kop { font-size: 18px; font-weight: 700; color: var(--c-moss); padding-bottom: var(--kop-onder); border-bottom: 2px solid var(--c-sage); }
.kt-rij { height: var(--rij); font-size: var(--letter); opacity: 0; transition: opacity 0.4s ease, background-color 0.4s ease; border-radius: var(--r-sm); }
.kt-rij.is-zichtbaar { opacity: 1; }
.kt-rij.is-nieuw { background: var(--c-sunflower); --c-moss: var(--c-ink); --c-muted: var(--c-ink); }
.slidev-layout .kt-rij code { font-size: var(--letter); font-weight: 700; background: transparent; padding: 0 8px; }
.slidev-layout .kt-rij .kt-code { color: var(--c-moss); }
@container dia (max-width: 700px) {
  .kt { width: 100%; }
  .kt-kop { display: none; }
  .kt-rij { grid-template-columns: 90px 1fr; height: auto; padding: 2px 0; gap: 0 8px; }
  .kt-rij > span { grid-column: 1 / -1; padding: 0 8px; }
}
</style>
