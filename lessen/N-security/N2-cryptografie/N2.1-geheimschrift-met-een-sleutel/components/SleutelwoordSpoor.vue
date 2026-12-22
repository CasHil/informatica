<script setup lang="ts">
/**
 * Versleutelen met een sleutelwoord, één klik per denkstap.
 * Klik 1 zet het sleutelwoord onder de tekst met zijn getallen, klik 2 tot en met
 * n+1 versleutelt letter voor letter, de laatste klik zet de E's in het licht.
 * Het beeld hangt alleen af van het kliknummer.
 *
 * Zet `clicks:` op de slide gelijk aan tekst.length + 2 (voor GEEN en BED: 6).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  tekst?: string
  sleutelwoord?: string
  /** Letter die op het laatst in het licht komt. */
  opval?: string
}>(), { tekst: 'GEEN', sleutelwoord: 'BED', opval: 'E' })

const ALFABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)
const n = computed(() => props.tekst.length)
const kolommen = computed(() =>
  props.tekst.split('').map((l, i) => {
    const k = props.sleutelwoord[i % props.sleutelwoord.length]
    const s = ALFABET.indexOf(k)
    return { l, k, s, uit: ALFABET[(ALFABET.indexOf(l) + s) % 26] }
  }),
)
const klaar = computed(() => Math.max(0, Math.min(n.value, klik.value - 1)))
const opvallen = computed(() => klik.value >= n.value + 2)
const cijfers = computed(() => [...new Set(props.sleutelwoord)].map((k) => `${k} is ${ALFABET.indexOf(k)}`).join(', '))
const opvalUit = computed(() => [...new Set(kolommen.value.filter((c) => c.l === props.opval).map((c) => c.uit))])
const gedachte = computed(() => {
  if (klik.value === 0) return `Het sleutelwoord is ${props.sleutelwoord}. Elke letter ervan zegt hoeveel plekken je schuift.`
  if (klik.value === 1) return `Het sleutelwoord staat onder de tekst en herhaalt zich. ${cijfers.value}.`
  if (opvallen.value) {
    if (!opvalUit.value.length) return 'Klaar: elke letter is geschoven.'
    return opvalUit.value.length > 1
      ? `Dezelfde letter ${props.opval}, maar verschillende uitkomsten. Gewoon tellen helpt nu niet meer.`
      : `Elke ${props.opval} wordt hier ${opvalUit.value[0]}: tellen werkt nog.`
  }
  const c = kolommen.value[klik.value - 2]
  return `${c.l} schuift ${c.s} plekken (${c.k}): ${c.uit}.`
})
</script>

<template>
  <div class="sw">
    <div class="sw-rij">
      <span class="sw-naam">tekst</span>
      <span v-for="(c, i) in kolommen" :key="i" class="sw-cel" :class="{ 'is-licht': opvallen && c.l === props.opval }">{{ c.l }}</span>
    </div>
    <div class="sw-rij" :class="{ 'is-uit': klik < 1 }">
      <span class="sw-naam">sleutel</span>
      <span v-for="(c, i) in kolommen" :key="i" class="sw-cel sw-sleutel" :class="{ 'is-aan': i === klik - 2 }">{{ c.k }}</span>
    </div>
    <div class="sw-rij" :class="{ 'is-uit': klik < 1 }">
      <span class="sw-naam">schuif</span>
      <span v-for="(c, i) in kolommen" :key="i" class="sw-cel sw-getal" :class="{ 'is-aan': i === klik - 2 }">+{{ c.s }}</span>
    </div>
    <div class="sw-rij">
      <span class="sw-naam">uitkomst</span>
      <span v-for="(c, i) in kolommen" :key="i" class="sw-cel sw-uit" :class="{ 'is-leeg': i >= klaar, 'is-licht': opvallen && c.l === props.opval }">{{ i < klaar ? c.uit : '?' }}</span>
    </div>
    <p class="sw-gedachte">{{ gedachte }}</p>
  </div>
</template>

<style>
.sw { margin-top: 18px; }
.sw-rij { display: flex; gap: 12px; align-items: center; margin: 8px 0; transition: opacity 0.3s; }
.sw-rij.is-uit { opacity: 0; }
.sw-naam { width: 120px; font-size: var(--t-caption); color: var(--c-moss); }
.sw-cel {
  width: 70px; height: 70px;
  display: flex; align-items: center; justify-content: center;
  font-family: var(--f-mono); font-size: 40px; font-weight: 700;
  border-radius: var(--r-sm);
  box-shadow: inset 0 0 0 2px var(--c-forest);
}
.sw-sleutel, .sw-getal { height: 52px; font-size: 30px; color: var(--c-moss); box-shadow: inset 0 0 0 2px var(--c-sage); }
.sw-sleutel.is-aan, .sw-getal.is-aan { background: var(--c-sunflower); color: var(--c-ink); box-shadow: none; }
.sw-uit { background: var(--c-forest); color: var(--c-cream); box-shadow: none; transition: background 0.3s; }
.sw-uit.is-leeg { background: transparent; color: var(--c-moss); box-shadow: inset 0 0 0 2px var(--c-sage); }
.sw-cel.is-licht { background: var(--c-sunflower); color: var(--c-ink); box-shadow: none; }
.slidev-layout p.sw-gedachte { font-size: var(--t-heading); font-weight: 700; color: var(--c-forest); margin-top: 22px; }
</style>
