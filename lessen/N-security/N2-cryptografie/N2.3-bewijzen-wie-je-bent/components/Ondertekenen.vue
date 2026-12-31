<script setup lang="ts">
/**
 * Een digitale handtekening in zes stappen: Sam maakt de hash van het bericht en sluit die af met zijn
 * private sleutel; Noor maakt zelf de hash en opent de handtekening met Sams publieke sleutel.
 * De hashes zijn berekend met Python 3 (hashlib.sha256, eerste 8 tekens). Het afsluiten en openen met
 * de sleutels is hier een zwart doosje (de wiskunde komt in N2.6, vwo).
 * Eén klik per stap; het beeld hangt alleen af van het kliknummer. Zet `clicks: 5` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(5, $clicks.value ?? 0))

const zinnen = [
  'Sam heeft een sleutelpaar. De private sleutel blijft bij Sam, de publieke sleutel is voor iedereen.',
  'Sam maakt de hash van het bericht: een vingerafdruk.',
  'Sam sluit de hash af met zijn private sleutel. Dat is de handtekening.',
  'Bericht en handtekening reizen samen. Eve ziet ze, maar kan het bericht niet veranderen zonder dat het opvalt.',
  'Noor maakt zelf de hash en opent de handtekening met Sams publieke sleutel. Gelijk: van Sam en niet veranderd.',
  'Eve verandert het bericht. De hash van Noor is anders dan die in de handtekening: ongeldig.',
]
const bericht = computed(() => (klik.value === 5 ? 'Betaal Eve 500 euro' : 'Betaal Noor 5 euro'))
const hashOntvanger = computed(() => (klik.value === 5 ? '7f80ba98' : '48719fa9'))
</script>

<template>
  <div class="ot">
    <div class="ot-kol">
      <div class="ot-naam">Sam</div>
      <div class="ot-kaart">
        <div class="ot-rij"><span>bericht</span><b>Betaal Noor 5 euro</b></div>
        <div class="ot-rij" :class="{ 'is-uit': klik < 1 }"><span>hash</span><b>48719fa9</b></div>
        <div class="ot-rij" :class="{ 'is-uit': klik < 2 }"><span>handtekening</span><b class="is-slot">hash, afgesloten met private sleutel</b></div>
      </div>
      <div class="ot-sleutel">private sleutel: alleen Sam</div>
    </div>
    <div class="ot-kol">
      <div class="ot-naam is-mee">onderweg</div>
      <div class="ot-kaart" :class="{ 'is-leeg': klik < 3, 'is-veranderd': klik === 5 }">
        <template v-if="klik >= 3">
          <div class="ot-rij"><span>bericht</span><b>{{ bericht }}</b></div>
          <div class="ot-rij"><span>handtekening</span><b class="is-slot">van Sam, ongewijzigd</b></div>
        </template>
        <template v-else><span class="ot-leeg">nog niets verstuurd</span></template>
      </div>
    </div>
    <div class="ot-kol">
      <div class="ot-naam">Noor</div>
      <div class="ot-kaart" :class="{ 'is-goed': klik === 4, 'is-fout': klik === 5 }">
        <div class="ot-rij" :class="{ 'is-uit': klik < 4 }"><span>hash van het bericht</span><b>{{ hashOntvanger }}</b></div>
        <div class="ot-rij" :class="{ 'is-uit': klik < 4 }"><span>handtekening geopend met publieke sleutel</span><b>48719fa9</b></div>
        <div class="ot-rij" :class="{ 'is-uit': klik < 4 }"><span>uitkomst</span><b>{{ klik === 4 ? 'gelijk: geldig' : 'anders: ongeldig' }}</b></div>
      </div>
      <div class="ot-sleutel is-pub">publieke sleutel van Sam: iedereen</div>
    </div>
  </div>
  <p class="ot-zin">{{ zinnen[klik] }}</p>
</template>

<style>
.ot { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; width: 880px; margin-top: 2px; }
.ot-naam { font-size: 24px; font-weight: 900; color: var(--c-forest); margin-bottom: 4px; }
.ot-naam.is-mee { color: var(--c-moss); }
.ot-kaart { display: flex; flex-direction: column; gap: 4px; padding: 10px 14px; min-height: 200px; border-radius: var(--r-sm); box-shadow: inset 0 0 0 2px var(--c-sage); transition: background 0.3s ease; }
.ot-rij { display: flex; flex-direction: column; transition: opacity 0.4s ease; }
.ot-rij.is-uit { opacity: 0; }
.ot-rij span, .ot-leeg { font-size: 16px; color: var(--c-forest); }
.ot-rij b { font-size: 22px; word-break: break-word; }
.ot-rij b.is-slot { font-size: 18px; }
.ot-kaart.is-leeg { box-shadow: none; outline: 2px dashed var(--c-muted); outline-offset: -2px; }
.ot-kaart.is-leeg, .ot-kaart.is-leeg * { color: var(--c-muted); }
.ot-kaart.is-veranderd { box-shadow: inset 0 0 0 3px var(--c-sunflower); }
.ot-kaart.is-goed { background: var(--c-sage); box-shadow: none; }
.ot-kaart.is-fout { background: var(--c-sunflower); box-shadow: none; }
.ot-sleutel { margin-top: 8px; padding: 3px 10px; font-size: 17px; font-weight: 700; background: var(--c-forest); color: var(--c-cream); border-radius: var(--r-sm); display: inline-block; }
.ot-sleutel.is-pub { background: var(--c-sunflower); color: var(--c-ink); }
.slidev-layout p.ot-zin { font-size: var(--t-body); min-height: 2.6em; max-width: 848px; margin-top: 8px; }
@container dia (max-width: 700px) {
  .ot { grid-template-columns: 1fr; width: 100%; }
  .ot-kaart { min-height: 0; }
  .slidev-layout p.ot-zin { max-width: 100%; }
}
</style>
