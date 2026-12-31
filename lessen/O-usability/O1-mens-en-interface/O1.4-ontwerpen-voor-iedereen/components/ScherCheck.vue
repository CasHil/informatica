<script setup lang="ts">
/**
 * Een bestelscherm dat in drie vragen wordt gecontroleerd. Het beeld hangt alleen af van het kliknummer:
 *   0 het scherm, 1 vraag 1 (kleur weg?), 2 vraag 2 (contrast), 3 vraag 3 (groot genoeg?),
 *   4 het verbeterde scherm. Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, Math.max(0, $clicks.value ?? 0)))
const beter = computed(() => stap.value === 4)

const vragen = [
  'Wat als de kleur wegvalt?',
  'Is de tekst donker genoeg? (4,5 : 1)',
  'Is alles groot genoeg om te raken? (24 px)',
]
</script>

<template>
  <div class="sc">
    <!-- bewust slecht: het scherm zonder verbeteringen heeft lichte labels als voorbeeld -->
    <div class="sc-scherm" :data-bewust-slecht="!beter ? '' : undefined">
      <p class="sc-titel">Kaartje kopen</p>
      <div class="sc-veld" :class="{ 'is-kijk': stap === 2 || stap === 4 }">
        <label :class="{ 'is-licht': !beter, 'is-markeer': stap === 2 }">Naam</label>
        <div class="sc-invoer">Sam de Vries</div>
      </div>
      <div class="sc-veld">
        <label :class="{ 'is-licht': !beter, 'is-markeer': stap === 2 }">Reisdatum</label>
        <div class="sc-invoer is-fout" :class="{ 'is-markeer': stap === 1 }">31 februari</div>
        <p v-if="beter" class="sc-melding">▲ Deze datum bestaat niet. Kies een dag in februari.</p>
      </div>
      <button class="sc-knop" :class="{ 'is-groot': beter, 'is-markeer': stap === 3 }">Koop</button>
    </div>
    <ol class="sc-vragen">
      <li v-for="(v, i) in vragen" :key="i" :class="{ 'is-nu': stap === i + 1, 'is-klaar': stap > i + 1 }">{{ v }}</li>
    </ol>
  </div>
</template>

<style>
.sc { display: grid; grid-template-columns: 430px 1fr; gap: 48px; margin-top: 8px; align-items: start; }
.sc-scherm { background: #fff; color: var(--c-ink); border-radius: var(--r-sm); padding: 20px 26px 26px; width: 430px; }
.sc-titel { font-weight: 700; font-size: 26px; margin: 0 0 8px; }
.sc-veld { margin: 8px 0; }
.sc-veld label { font-size: 18px; display: block; color: #595959; }
.sc-veld label.is-licht { color: #AAAAAA; }
.sc-invoer { font-size: 22px; border: 2px solid #999; border-radius: 6px; padding: 6px 12px; }
.sc-invoer.is-fout { border-color: #D32F2F; }
.sc-melding { font-size: 18px; color: #B00020; margin: 4px 0 0; font-weight: 700; }
.sc-knop {
  font-size: 12px; font-weight: 700; background: var(--c-forest); color: #fff;
  border: 0; border-radius: 4px; height: 14px; line-height: 14px; box-sizing: border-box; padding: 0 8px; margin-top: 12px; cursor: default;
}
.sc-knop.is-groot { height: auto; line-height: normal; font-size: 22px; padding: 12px 36px; border-radius: 8px; }
.is-markeer { outline: 4px solid var(--c-sunflower); outline-offset: 3px; }
.sc-vragen { margin: 0; font-size: 26px; }
.slidev-layout ol.sc-vragen > li { color: var(--c-muted); margin: 22px 0; padding-left: 0; }
.slidev-layout ol.sc-vragen > li.is-nu { opacity: 1; font-weight: 700; color: var(--c-forest); }
.slidev-layout ol.sc-vragen > li.is-klaar::after { content: ' \2713'; }
@container dia (max-width: 700px) {
  .sc { grid-template-columns: minmax(0, 1fr); gap: 20px; }
  .sc-scherm { width: 100%; box-sizing: border-box; }
  .sc-vragen { font-size: 22px; }
}
</style>
