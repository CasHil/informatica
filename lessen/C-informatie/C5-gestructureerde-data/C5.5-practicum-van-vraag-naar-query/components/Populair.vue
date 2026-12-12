<script setup lang="ts">
/**
 * "Welke film is het populairst?" heeft drie antwoorden, afhankelijk van wat je meet.
 * Elke klik laat één opvatting van de vraag zien, met de bovenste drie films uit filmhuis.sql.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 3` op de slide.
 * De getallen zijn uitgevoerd op filmhuis.sql (zie antwoorden.md, opdracht 5.1).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const k = computed(() => Math.min(3, Math.max(0, $clicks.value ?? 0)))

const opvattingen = [
  { vraag: 'De meeste kaartjes verkocht', eenheid: 'kaartjes', top: [['Pixelpret', '447'], ['Zilveren Maan', '286'], ['Vuurlijn', '180']] },
  { vraag: 'De meeste opbrengst', eenheid: 'euro', top: [['Zilveren Maan', '4004'], ['Pixelpret', '3352,50'], ['Vuurlijn', '2070']] },
  { vraag: 'Het hoogste gemiddelde aantal sterren', eenheid: 'sterren', top: [['Stofjes', '4,45'], ['Zilveren Maan', '3,99'], ['Nachtbloei', '3,94']] },
]
</script>

<template>
  <div class="pp">
    <div v-for="(o, i) in opvattingen" :key="i" class="pp-kol" :class="{ 'is-aan': k > i, 'is-nu': k === i + 1 }">
      <div class="pp-vraag">{{ o.vraag }}</div>
      <ol class="pp-top">
        <li v-for="(r, j) in o.top" :key="j" :class="{ 'is-eerste': j === 0 }">
          <span class="pp-titel">{{ r[0] }}</span>
          <span class="pp-getal">{{ r[1] }}</span>
        </li>
      </ol>
    </div>
  </div>
</template>

<style>
.pp { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0 36px; margin-top: 30px; }
.pp-kol { opacity: 0; }
.pp-kol.is-aan { opacity: 1; }
.pp-vraag { font-weight: 700; font-size: 26px; line-height: 1.15; color: var(--c-forest); min-height: 62px; }
.slidev-layout ol.pp-top { list-style: none; padding: 0; margin: 18px 0 0; }
.slidev-layout ol.pp-top > li { display: flex; justify-content: space-between; align-items: baseline; padding: 6px 0; margin: 0; border-bottom: 1px solid var(--c-sage); font-size: 22px; }
.slidev-layout ol.pp-top > li::marker { content: ''; }
.pp-getal { font-family: var(--f-mono); font-size: 20px; color: var(--c-moss); }
.slidev-layout ol.pp-top > li.is-eerste .pp-titel { font-weight: 900; background: var(--c-sunflower); border-radius: 4px; padding: 0 6px; margin-left: -6px; }
.slidev-layout ol.pp-top > li.is-eerste .pp-getal { font-weight: 700; color: var(--c-forest); }
@container dia (max-width: 700px) {
  .pp { grid-template-columns: minmax(0, 1fr); gap: 14px 0; margin-top: 14px; }
  .pp-vraag { min-height: 0; font-size: 24px; }
  .slidev-layout ol.pp-top { margin-top: 6px; }
}
</style>
