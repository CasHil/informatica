<script setup lang="ts">
/**
 * Van vraag naar query in vijf stappen. Boven de vraag in gewone woorden, daaronder de query die
 * er stap voor stap bij komt, en onderaan de gedachte van de docent. Elke klik is één denkstap:
 * het stuk van de vraag en de regels die erbij horen worden geel, wat al klaar is wordt rustig.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 5` op de slide.
 * De vraag en de query horen bij filmhuis.sql (C5.5).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const k = computed(() => Math.min(5, Math.max(0, $clicks.value ?? 0)))

// De vraag, in stukken. `s` = bij welke stappen het stuk geel is.
const vraag = [
  { t: 'Hoeveel kaartjes', s: [1] },
  { t: ' zijn er ' },
  { t: 'per ', s: [2] },
  { t: 'film', s: [2, 3] },
  { t: ' verkocht, ' },
  { t: 'de meeste bovenaan', s: [4] },
  { t: '?' },
]

// De query, in regels van stukken. `s` = vanaf welke stap het stuk er staat.
const regels = [
  [{ t: 'SELECT ', s: 1 }, { t: 'films.titel, ', s: 2 }, { t: 'COUNT(*) AS aantal', s: 1 }],
  [{ t: 'FROM kaartjes', s: 1 }],
  [{ t: 'JOIN voorstellingen', s: 3 }],
  [{ t: '  ON kaartjes.voorstelling_id = voorstellingen.voorstelling_id', s: 3 }],
  [{ t: 'JOIN films', s: 3 }],
  [{ t: '  ON voorstellingen.film_id = films.film_id', s: 3 }],
  [{ t: 'GROUP BY films.titel', s: 2 }],
  [{ t: 'ORDER BY aantal DESC;', s: 4 }],
]

const zeg = [
  'Lees de vraag. Wat wil ik zien, en waar zoek ik?',
  'Hoeveel kaartjes: ik tel kaartjes. Dus FROM kaartjes, met COUNT(*).',
  'Per film: één rij per film. De titel in SELECT en in GROUP BY.',
  'De titel staat niet in kaartjes. Route: kaartjes, voorstellingen, films. Twee keer JOIN.',
  'De meeste bovenaan: ORDER BY aantal DESC.',
  'Klopt het? Alle aantallen samen moeten 1814 zijn: zoveel kaartjes zijn er.',
]

const aan = (s?: number[]) => !!s && s.includes(k.value)
const klaar = (s?: number[]) => !!s && k.value > Math.max(...s)
</script>

<template>
  <div class="vq">
    <div class="vq-vraag">
      <span v-for="(d, i) in vraag" :key="i" :class="{ 'vq-aan': aan(d.s), 'vq-klaar': klaar(d.s) && !aan(d.s) }">{{ d.t }}</span>
    </div>
    <pre class="vq-code"><template v-for="(r, i) in regels" :key="i"><span :class="{ 'vq-weg': !r.some(d => d.s <= k) }"><template v-for="(d, j) in r" :key="j"><span v-if="d.s <= k" :class="{ 'vq-aan': d.s === k, 'vq-klaar': d.s < k }">{{ d.t }}</span></template></span>{{ '\n' }}</template></pre>
    <div class="vq-zeg">{{ zeg[k] }}</div>
  </div>
</template>

<style>
.vq-vraag { font-size: 28px; font-weight: 700; line-height: 1.25; margin-top: 4px; min-height: 36px; }
.vq-vraag .vq-klaar { color: var(--c-moss); }
.vq-aan { background: var(--c-sunflower); border-radius: 4px; padding: 0 4px; margin: 0 -4px; }
.slidev-layout pre.vq-code { margin: 20px 0 0; font-family: var(--f-mono); font-size: 20px; line-height: 1.45; background: var(--c-track); border-radius: var(--r-sm); padding: 14px 20px; white-space: pre; overflow: hidden; color: var(--c-ink); }
.vq-code .vq-klaar { color: var(--c-moss); }
.vq-code .vq-weg { visibility: hidden; }
.vq-code .vq-weg::after { content: ' '; }
.vq-zeg { margin-top: 16px; font-size: 22px; color: var(--c-forest); min-height: 60px; }
@container dia (max-width: 700px) {
  .vq-vraag { font-size: 24px; }
  .slidev-layout pre.vq-code { font-size: 18px; padding: 12px 14px; overflow-x: auto; max-width: 100%; box-sizing: border-box; }
  .vq-zeg { font-size: 20px; }
}
</style>
