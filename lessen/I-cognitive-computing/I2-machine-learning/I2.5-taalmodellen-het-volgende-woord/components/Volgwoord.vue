<script setup lang="ts">
/**
 * Een zin bouwen uit een telling. Boven de zin tot nu toe, eronder wat er in de
 * tekst op het laatste woord volgde, met hoe vaak. Eén klik kiest het volgende woord.
 * Het beeld hangt alleen af van het kliknummer (stand = $clicks), dus vooruit, terug
 * en direct springen geven hetzelfde beeld. Zet `clicks:` op de slide gelijk aan
 * pad.length - 1. Met pad=['de'] staat alleen de tabel van "de" er (geen klikken).
 *
 *   <Volgwoord :corpus="zinnen" :pad="['de','kat','slaapt','op','de','mat','.']" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  corpus: string[]
  /** De woorden van de zin die wordt gebouwd; "." is het einde. */
  pad: string[]
}>(), {})

const { $clicks } = useSlideContext()
const stand = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), props.pad.length - 1))

/* telling: woord -> (volgend woord -> aantal) */
const telling = computed(() => {
  const t: Record<string, Record<string, number>> = {}
  for (const zin of props.corpus) {
    const w = [...zin.split(' '), '.']
    for (let i = 0; i < w.length - 1; i++) {
      t[w[i]] ??= {}
      t[w[i]][w[i + 1]] = (t[w[i]][w[i + 1]] ?? 0) + 1
    }
  }
  return t
})

const zin = computed(() => props.pad.slice(0, stand.value + 1))
const bestaat = computed(() => props.corpus.includes(props.pad.slice(0, -1).join(' ')))
const nu = computed(() => props.pad[stand.value])
const einde = computed(() => nu.value === '.')
const rijen = computed(() => {
  const r = Object.entries(telling.value[nu.value] ?? {})
  r.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  return r
})
const totaal = computed(() => rijen.value.reduce((s, r) => s + r[1], 0))
const breed = computed(() => Math.max(1, ...rijen.value.map(r => r[1])))
</script>

<template>
  <div class="vw">
    <div class="vw-zin">
      <span
        v-for="(w, i) in zin"
        :key="i"
        class="vw-woord"
        :class="{ 'is-laatste': i === zin.length - 1 }"
      >{{ w }}</span>
      <span v-if="!einde" class="vw-leeg">?</span>
    </div>
    <div v-if="!einde" class="vw-tabel">
      <p class="vw-kop">Na <b>{{ nu }}</b> volgde in de tekst, {{ totaal }} keer in totaal:</p>
      <div v-for="[w, n] in rijen" :key="w" class="vw-rij">
        <span class="vw-naam">{{ w === '.' ? 'einde' : w }}</span>
        <span class="vw-balk" :style="{ width: `${(n / breed) * 260}px` }" />
        <span class="vw-n">{{ n }} van {{ totaal }}</span>
      </div>
    </div>
    <p v-else class="vw-kop">Het einde van de zin. {{ bestaat ? 'Klaar: deze zin stond ook in de tekst.' : 'Klaar: een zin die nergens in de tekst stond.' }}</p>
  </div>
</template>

<style>
.vw { display: flex; flex-direction: column; gap: 22px; margin-top: 16px; }
.vw-zin { display: flex; flex-wrap: wrap; gap: 10px; min-height: 58px; align-items: center; }
.vw-woord {
  font-size: 34px; font-weight: 700; color: var(--c-forest);
  background: var(--c-sage); border-radius: var(--r-sm); padding: 4px 14px;
}
.vw-woord.is-laatste { background: var(--c-sunflower); color: var(--c-ink); }
.vw-leeg { font-size: 34px; font-weight: 900; color: var(--c-moss); padding: 4px 10px; }
.slidev-layout p.vw-kop { font-size: 24px; margin: 0 0 8px; }
.vw-rij { display: flex; align-items: center; gap: 14px; height: 34px; }
.vw-naam { width: 110px; font-size: 24px; font-weight: 700; text-align: right; }
.vw-balk { height: 22px; background: var(--c-forest); border-radius: 3px; transition: width 0.3s; }
.vw-n { font-size: 22px; color: var(--c-moss); }
</style>
