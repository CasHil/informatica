<script setup lang="ts">
/**
 * Het netwerk van voorbeeldpraktijk Beweegwijs, met vijf zwakke plekken.
 * Klik 0: alleen het netwerk. Klik 1 tot en met 5: bij elke klik komt er een genummerd
 * merkteken bij met rechts wat er mis kan gaan en welke eigenschap het raakt.
 * Het beeld hangt alleen aan het kliknummer. Zet `clicks: 5` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const n = computed(() => Math.min(5, $clicks.value ?? 0))

const vlekken = [
  { nr: 1, zin: 'Eén wifi voor patiënten en medewerkers', eig: 'vertrouwelijkheid' },
  { nr: 2, zin: 'Alles op één server', eig: 'beschikbaarheid' },
  { nr: 3, zin: 'Beheer op afstand open voor iedereen', eig: 'vertrouwelijkheid en integriteit' },
  { nr: 4, zin: 'Website zonder slotje', eig: 'vertrouwelijkheid en integriteit' },
  { nr: 5, zin: 'Geen kopie van de dossiers', eig: 'beschikbaarheid en integriteit' },
]
const zichtbaar = (nr: number) => n.value >= nr
</script>

<template>
  <div class="bn">
    <div class="bn-kaart">
      <svg class="bn-draden" width="560" height="290" aria-hidden="true">
        <path d="M100 75H140M240 75H290M190 110V185M50 110V280H470V265" />
      </svg>
      <div class="bn-doos bn-internet"><strong>Internet</strong></div>
      <div class="bn-doos bn-router"><strong>Router</strong></div>
      <div class="bn-doos bn-server">
        <strong>Server</strong>
        <span>dossiers, afspraken, website (http)</span>
        <span>beheer: poort 22 voor elk adres</span>
      </div>
      <div class="bn-doos bn-wifi"><strong>Wifi</strong><span>patiënten en medewerkers samen</span></div>
      <div class="bn-doos bn-beheer"><strong>Beheerder</strong><span>thuis</span></div>
      <span class="bn-merk" style="left: 365px; top: 175px" :class="{ 'is-zicht': zichtbaar(1) }">1</span>
      <span class="bn-merk" style="left: 515px; top: 0px" :class="{ 'is-zicht': zichtbaar(2) }">2</span>
      <span class="bn-merk" style="left: 515px; top: 175px" :class="{ 'is-zicht': zichtbaar(3) }">3</span>
      <span class="bn-merk" style="left: 515px; top: 50px" :class="{ 'is-zicht': zichtbaar(4) }">4</span>
      <span class="bn-merk" style="left: 515px; top: 105px" :class="{ 'is-zicht': zichtbaar(5) }">5</span>
    </div>
    <ol class="bn-lijst">
      <li v-for="v in vlekken" :key="v.nr" :class="{ 'is-zicht': zichtbaar(v.nr), 'is-nu': n === v.nr }">
        <strong>{{ v.nr }}</strong> {{ v.zin }}<span>{{ v.eig }}</span>
      </li>
    </ol>
  </div>
</template>

<style>
.bn { display: grid; grid-template-columns: 560px 1fr; gap: 26px; margin-top: 4px; }
.bn-kaart { position: relative; height: 290px; }
.bn-draden { position: absolute; left: 0; top: 0; fill: none; stroke: var(--c-moss); stroke-width: 3; }
.bn-doos {
  position: absolute; border-radius: 8px; background: var(--c-cream);
  box-shadow: inset 0 0 0 3px var(--c-forest); padding: 8px 10px; font-size: 19px;
  display: flex; flex-direction: column; gap: 4px;
}
.bn-doos span { font-size: 15px; color: var(--c-moss); line-height: 1.2; }
.bn-internet { left: 0; top: 40px; width: 100px; height: 70px; }
.bn-router { left: 140px; top: 40px; width: 100px; height: 70px; }
.bn-server { left: 290px; top: 10px; width: 240px; height: 130px; }
.bn-wifi { left: 140px; top: 185px; width: 240px; height: 80px; }
.bn-beheer { left: 410px; top: 185px; width: 120px; height: 80px; }
.bn-merk {
  position: absolute; width: 30px; height: 30px; border-radius: 50%; background: var(--c-sunflower);
  box-shadow: inset 0 0 0 3px var(--c-ink); font-weight: 900; font-size: 18px;
  display: flex; align-items: center; justify-content: center; opacity: 0; transform: scale(0.4);
  transition: opacity 0.3s, transform 0.3s;
}
.bn-merk.is-zicht { opacity: 1; transform: scale(1); }
.slidev-layout ol.bn-lijst { list-style: none; padding: 0; margin: 0; }
.slidev-layout ol.bn-lijst > li { font-size: 20px; margin: 0 0 8px; padding: 4px 10px 4px 36px; border-radius: 6px; opacity: 0; line-height: 1.2; }
.slidev-layout ol.bn-lijst > li.is-zicht { opacity: 1; }
.slidev-layout ol.bn-lijst > li.is-nu { background: var(--c-sage); }
.slidev-layout ol.bn-lijst > li strong { display: inline-block; width: 26px; margin-left: -26px; color: var(--c-forest); }
.slidev-layout ol.bn-lijst > li span { display: block; font-size: 16px; color: var(--c-forest); }
@media (prefers-reduced-motion: reduce) { .bn-merk { transition: none; } }
@container dia (max-width: 700px) {
  .bn { grid-template-columns: 1fr; gap: 12px; }
  .bn-kaart { height: 310px; }
  .bn-draden { display: none; }
  .bn-doos span { font-size: 16px; }
  .bn-internet { left: 0; top: 40px; width: 92px; height: 70px; }
  .bn-router { left: 110px; top: 40px; width: 92px; height: 70px; }
  .bn-server { left: 222px; top: 0; width: 213px; height: 170px; }
  .bn-wifi { left: 0; top: 200px; width: 213px; height: 100px; }
  .bn-beheer { left: 222px; top: 200px; width: 213px; height: 100px; }
  .bn-kaart > .bn-merk:nth-of-type(1) { left: 185px !important; top: 185px !important; }
  .bn-kaart > .bn-merk:nth-of-type(2) { left: 405px !important; top: 0 !important; }
  .bn-kaart > .bn-merk:nth-of-type(3) { left: 405px !important; top: 185px !important; }
  .bn-kaart > .bn-merk:nth-of-type(4) { left: 405px !important; top: 60px !important; }
  .bn-kaart > .bn-merk:nth-of-type(5) { left: 405px !important; top: 120px !important; }
}
</style>
