<script setup lang="ts">
/**
 * "Kan dat?" met drie mogelijke antwoorden. Vijf situaties komen na elkaar langs: de klas kiest A, B of C
 * op het wisbordje, daarna zet een klik de situatie in het goede vak. Klik 5: alles is ingedeeld.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 5` op de slide.
 *
 *   <Drievakken />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const k = computed(() => Math.min(5, $clicks.value ?? 0))

const situaties = [
  { tekst: 'Het hoogste getal zoeken in een lijst van 1 miljoen getallen', kort: 'hoogste getal van 1 miljoen', vak: 0 },
  { tekst: 'De kortste rondreis langs 25 steden vinden door alle routes te proberen', kort: 'beste rondreis, 25 steden', vak: 1 },
  { tekst: 'Van elk programma zeggen of het ooit stopt', kort: 'stopt elk programma?', vak: 2 },
  { tekst: 'Twee gelijke scores zoeken in 100 000 scores, alle paren vergelijken', kort: 'dubbele score, 100 000', vak: 0 },
  { tekst: 'De beste rugzak met 60 voorwerpen vinden door alles te proberen', kort: 'beste rugzak, 60 voorwerpen', vak: 1 },
]
const vakken = [
  { letter: 'A', tekst: 'Ja, in een paar seconden' },
  { letter: 'B', tekst: 'Ja, maar het duurt jaren' },
  { letter: 'C', tekst: 'Nee, nooit voor elk geval' },
]
const huidig = computed(() => (k.value < situaties.length ? situaties[k.value] : null))
const geplaatst = (v: number) => situaties.filter((s, i) => i < k.value && s.vak === v)
</script>

<template>
  <div class="dv">
    <div class="dv-vraag" :class="{ 'is-klaar': !huidig }">
      <template v-if="huidig">
        <span class="dv-nr">{{ k + 1 }}</span>
        <span class="dv-tekst">{{ huidig.tekst }}</span>
      </template>
      <template v-else>
        <span class="dv-tekst">Drie soorten antwoord op dezelfde vraag.</span>
      </template>
    </div>
    <div class="dv-vakken">
      <div v-for="(v, i) in vakken" :key="i" class="dv-vak">
        <div class="dv-kop"><span class="dv-letter">{{ v.letter }}</span><span>{{ v.tekst }}</span></div>
        <div v-for="s in geplaatst(i)" :key="s.kort" class="dv-kaart">{{ s.kort }}</div>
      </div>
    </div>
  </div>
</template>

<style>
.dv { margin-top: 10px; }
.dv-vraag {
  display: flex; align-items: center; gap: 16px;
  min-height: 84px; padding: 12px 18px;
  background: var(--c-forest); color: var(--c-cream); border-radius: var(--r-sm);
  font-size: 26px; font-weight: 900; line-height: 1.2;
}
.dv-vraag.is-klaar { background: var(--c-sage); color: var(--c-ink); }
.dv-nr { font-size: 34px; color: var(--c-sunflower); }
.dv-vakken { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin-top: 18px; }
.dv-kop { display: flex; gap: 10px; align-items: baseline; font-size: 21px; font-weight: 900; color: var(--c-forest); padding-bottom: 8px; border-bottom: 3px solid var(--c-sage); min-height: 62px; }
.dv-letter { font-size: 30px; color: var(--c-moss); }
.dv-kaart { margin-top: 10px; padding: 8px 12px; font-size: 20px; font-weight: 700; color: var(--c-ink); background: var(--c-track); border-radius: var(--r-sm); }
</style>
