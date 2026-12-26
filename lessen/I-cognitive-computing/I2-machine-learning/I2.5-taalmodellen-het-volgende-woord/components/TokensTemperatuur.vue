<script setup lang="ts">
/**
 * Hoe een taalmodel een zin leest en het volgende stukje kiest, in vier stappen:
 * 0 de zin als gewone tekst, 1 de zin in tokens (stukjes uit een vaste lijst, hier een
 * klein voorbeeld), 2 elk token als nummer (het model rekent alleen met getallen), 3 het model
 * geeft elk mogelijk volgend woord een score, die met de temperatuur omgerekend wordt naar een
 * kans (softmax). Bij stap 3 is er een schuif voor de temperatuur en een knop die een woord
 * trekt volgens die kansen. Het beeld hangt af van het kliknummer en de schuif.
 *
 *   <TokensTemperatuur />        zet `clicks: 3` op de slide
 */
import { computed, ref, useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const schuifId = `tk-t-${useId()}`

const { $clicks } = useSlideContext()
const STAPPEN = 3
const stap = computed(() => Math.min(STAPPEN, Math.max(0, $clicks.value ?? 0)))

const ZIN = 'De kat zit op de'
const LANG = 'kattenbak'
// A tiny vocabulary: a token is a piece of text (a leading space belongs to the next word).
const VOCAB = ['De', ' kat', ' zit', ' op', ' de', ' mat', ' bank', ' bal', ' vloer', ' maan', ' auto', 'ten', 'bak']
const UNIEK = [...new Set(VOCAB)]
const id = (t: string) => 1000 + UNIEK.indexOf(t)
function knip(tekst: string): string[] {
  const uit: string[] = []
  let i = 0
  while (i < tekst.length) {
    let beste = ''
    for (const t of UNIEK) if (tekst.startsWith(t, i) && t.length > beste.length) beste = t
    if (!beste) beste = tekst[i]
    uit.push(beste)
    i += beste.length
  }
  return uit
}
const tokens = computed(() => knip(ZIN))
const langTokens = computed(() => knip(' ' + LANG))
const zichtbaar = (t: string) => t.replace(/^ /, '·')

// The model's raw scores for the next word after "De kat zit op de".
const KANDIDATEN: { woord: string; score: number }[] = [
  { woord: 'mat', score: 3.0 },
  { woord: 'bank', score: 2.2 },
  { woord: 'bal', score: 1.4 },
  { woord: 'vloer', score: 1.0 },
  { woord: 'maan', score: 0.0 },
  { woord: 'auto', score: -0.8 },
]
const temperatuur = ref(1)
const kansen = computed(() => {
  const T = temperatuur.value
  const exp = KANDIDATEN.map((k) => Math.exp(k.score / T))
  const som = exp.reduce((a, b) => a + b, 0)
  return KANDIDATEN.map((k, i) => ({ ...k, kans: exp[i] / som }))
})
const pct = (p: number) => p < 0.0005 ? "<0,1%" : (p * 100 >= 10 ? Math.round(p * 100) : Math.round(p * 1000) / 10).toString().replace('.', ',') + '%'
const getrokken = ref<string[]>([])
function trek() {
  let r = Math.random()
  for (const k of kansen.value) { r -= k.kans; if (r <= 0) { getrokken.value = [k.woord, ...getrokken.value].slice(0, 12); return } }
  getrokken.value = [kansen.value[0].woord, ...getrokken.value].slice(0, 12)
}
function wis() { getrokken.value = [] }
const aantalVerschillend = computed(() => new Set(getrokken.value).size)
const nl1 = (v: number) => v.toFixed(1).replace('.', ',')

const tekst = computed(() => {
  switch (stap.value) {
    case 0: return `Een taalmodel krijgt een stukje tekst en moet bedenken wat erachter komt. Hier: „${ZIN}…”. Voor ons is dat een zin, maar het model leest geen zin.`
    case 1: return `Eerst knipt het de tekst in tokens: stukjes uit een vaste lijst. Veel woorden zijn één token (het puntje · staat voor de spatie ervoor), een lang woord gaat in stukjes: „${LANG}” wordt ${langTokens.value.map((t) => `„${t.trim()}”`).join(' + ')}, ${langTokens.value.length} tokens. Het model werkt met tokens, niet met woorden.`
    case 2: return `Daarna krijgt elk token een nummer uit de lijst. Zo wordt „${ZIN}” de rij ${tokens.value.map((t) => id(t)).join(', ')}. Het model rekent alleen met deze getallen.`
    default: {
      const top = kansen.value.toSorted((a, b) => b.kans - a.kans)[0]
      const T = temperatuur.value
      const stijl = T < 0.5 ? `Bij zo’n lage temperatuur kiest het model bijna altijd het meest waarschijnlijke woord.` : T > 1.3 ? `Bij zo’n hoge temperatuur liggen de kansen dichter bij elkaar: ook gekke woorden komen vaker voor.` : `Op de middelste stand blijft het meest waarschijnlijke woord favoriet, maar de rest heeft een kans.`
      return `Nu geeft het model elk mogelijk volgend woord een score en rekent die om naar een kans. Bij temperatuur ${nl1(T)} heeft „${top.woord}” ${pct(top.kans)}. ${stijl} Schuif aan de temperatuur en trek een woord.`
    }
  }
})
</script>

<template>
  <div class="tk">
    <div class="tk-zin" aria-label="De zin">
      <template v-if="stap === 0"><span class="tk-gewoon">{{ ZIN }}</span><span class="tk-vraag">?</span></template>
      <template v-else>
        <span v-for="(t, i) in tokens" :key="i" class="tk-token">
          <b>{{ zichtbaar(t) }}</b>
          <i v-if="stap >= 2">{{ id(t) }}</i>
        </span>
        <span class="tk-vraag">?</span>
      </template>
    </div>
    <div v-if="stap === 1" class="tk-lang" aria-label="Een lang woord in tokens">
      <span class="tk-lang-woord">{{ LANG }}</span>
      <span class="tk-pijl">wordt</span>
      <span v-for="(t, i) in langTokens" :key="i" class="tk-token"><b>{{ zichtbaar(t) }}</b></span>
    </div>
    <div v-if="stap === 3" class="tk-kansen">
      <div class="tk-schuif">
        <label :for="schuifId">Temperatuur: <strong>{{ nl1(temperatuur) }}</strong></label>
        <input :id="schuifId" v-model.number="temperatuur" type="range" min="0.1" max="2" step="0.1" @pointerdown.stop @click.stop>
        <div class="tk-schaal"><span>zeker van zijn zaak</span><span>gewaagd</span></div>
      </div>
      <div class="tk-lijst">
        <div v-for="k in kansen" :key="k.woord" class="tk-rij">
          <span class="tk-woord">{{ k.woord }}</span>
          <span class="tk-balk"><i :style="{ width: `${k.kans * 100}%` }" /></span>
          <span class="tk-pct">{{ pct(k.kans) }}</span>
        </div>
      </div>
      <div class="tk-trek">
        <button type="button" @click.stop="trek">Trek een woord</button>
        <button type="button" class="is-stil" :disabled="!getrokken.length" @click.stop="wis">Wis</button>
        <span v-if="getrokken.length" class="tk-getrokken">{{ getrokken.join(', ') }} <em>({{ aantalVerschillend }} verschillend)</em></span>
      </div>
    </div>
    <p class="tk-tekst">{{ tekst }}</p>
  </div>
</template>

<style scoped>
.tk { width: 100%; max-width: 880px; margin: 0 auto; font-family: var(--f-sans, system-ui, sans-serif); color: var(--c-ink, #1f1d52); }
.tk-zin { display: flex; flex-wrap: wrap; gap: 6px; align-items: flex-end; min-height: 76px; font-size: 26px; }
.tk-gewoon { font-weight: 800; font-size: 30px; }
.tk-vraag { font-weight: 800; font-size: 30px; color: #d62828; align-self: center; margin-left: 4px; }
.tk-token { display: inline-flex; flex-direction: column; align-items: center; }
.tk-token b { background: var(--c-sunflower, #f2b705); border-radius: 8px; padding: 4px 10px; font-size: 22px; font-weight: 800; white-space: pre; }
.tk-token i { font-style: normal; font-size: 13px; margin-top: 3px; font-variant-numeric: tabular-nums; background: var(--c-forest, #1f1d52); color: var(--c-cream, #fbf7ec); border-radius: 6px; padding: 0 6px; }
.tk-lang { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-top: 10px; }
.tk-lang-woord { font-weight: 800; font-size: 22px; }
.tk-pijl { font-size: 15px; opacity: 0.7; }
.tk-kansen { margin-top: 8px; }
.tk-schuif label { font-size: 16px; }
.tk-schuif input { width: 100%; accent-color: var(--c-forest, #1f1d52); }
.tk-schaal { display: flex; justify-content: space-between; font-size: 12px; opacity: 0.7; }
.tk-lijst { margin: 8px 0; display: grid; gap: 4px; }
.tk-rij { display: grid; grid-template-columns: 64px 1fr 52px; gap: 8px; align-items: center; font-size: 16px; }
.tk-balk { background: rgb(31 29 82 / 0.08); border-radius: 6px; height: 20px; overflow: hidden; }
.tk-balk i { display: block; height: 100%; background: var(--c-moss, #4a4880); transition: width 0.25s ease; }
.tk-pct { text-align: right; font-weight: 700; font-variant-numeric: tabular-nums; }
.tk-trek { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.tk-trek button { font: inherit; font-size: 15px; font-weight: 700; padding: 5px 14px; border-radius: 8px; border: 0; background: var(--c-forest, #1f1d52); color: var(--c-cream, #fbf7ec); cursor: pointer; }
.tk-trek button.is-stil { background: transparent; color: var(--c-ink, #1f1d52); border: 1px solid rgb(31 29 82 / 0.3); }
.tk-trek button:disabled { opacity: 0.4; cursor: default; }
.tk-getrokken { font-size: 15px; }
.tk-getrokken em { opacity: 0.7; font-style: normal; }
.tk-tekst { margin: 12px 0 0; font-size: 17px; line-height: 1.45; min-height: 4.4em; }
@media (prefers-reduced-motion: reduce) { .tk-balk i { transition: none; } }
@container dia (max-width: 700px) {
  .tk-token i { font-size: 16px; }
  .tk-pijl, .tk-getrokken { font-size: 16px; }
  .tk-schaal { font-size: 16px; }
  .tk-schuif input { height: 36px; margin: 6px 0; }
  .tk-trek button { font-size: 18px; min-height: 40px; min-width: 48px; }
  .tk-tekst { font-size: 18px; }
}
</style>
