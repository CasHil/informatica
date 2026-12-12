<script setup lang="ts">
/**
 * Inloggen met uitdaging en antwoord (zoals een passkey): de server bewaart alleen het open slot, stuurt
 * een willekeurige uitdaging, het apparaat ondertekent die met de private sleutel, de server controleert.
 * Een nepsite krijgt een antwoord dat voor de echte site niets waard is.
 * Eén klik per stap; het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(4, $clicks.value ?? 0))

const zinnen = [
  'De server bewaart alleen het open slot van Noor. Het apparaat houdt de private sleutel.',
  'De server stuurt een willekeurige uitdaging, elke keer een andere.',
  'Het apparaat ondertekent de uitdaging en de naam van de site met de private sleutel.',
  'De server controleert met het open slot. Klopt het, dan is Noor ingelogd. Er ging geen geheim over de lijn.',
  'Een nepsite krijgt een antwoord met de naam van de nepsite erin. Dat is voor de echte site niets waard.',
]
</script>

<template>
  <div class="ud">
    <div class="ud-kol">
      <div class="ud-naam">Het apparaat van Noor</div>
      <div class="ud-kaart">
        <span>bewaart</span><b>private sleutel</b>
        <span :class="{ 'is-uit': klik < 2 }">antwoord</span>
        <b :class="{ 'is-uit': klik < 2 }">{{ klik === 4 ? 'handtekening, met naam van de nepsite' : 'handtekening, met naam van de site' }}</b>
      </div>
    </div>
    <div class="ud-midden">
      <div class="ud-pijl" :class="{ 'is-uit': klik < 1 || klik > 1 }">uitdaging 8d3f21</div>
      <div class="ud-pijl" :class="{ 'is-uit': klik < 2 }">antwoord</div>
    </div>
    <div class="ud-kol">
      <div class="ud-naam">{{ klik === 4 ? 'Nepsite' : 'De server' }}</div>
      <div class="ud-kaart" :class="{ 'is-goed': klik === 3, 'is-fout': klik === 4 }">
        <span>bewaart</span><b>{{ klik === 4 ? 'niets van Noor' : 'alleen het open slot' }}</b>
        <span :class="{ 'is-uit': klik < 3 }">uitkomst</span>
        <b :class="{ 'is-uit': klik < 3 }">{{ klik === 3 ? 'klopt: ingelogd' : klik === 4 ? 'klopt niet voor de echte site' : '' }}</b>
      </div>
    </div>
  </div>
  <p class="ud-zin">{{ zinnen[klik] }}</p>
</template>

<style>
.ud { display: grid; grid-template-columns: 1fr 190px 1fr; gap: 12px; width: 880px; margin-top: 4px; align-items: start; }
.ud-naam { font-size: 24px; font-weight: 900; color: var(--c-forest); margin-bottom: 4px; }
.ud-kaart { display: flex; flex-direction: column; padding: 12px 14px; min-height: 190px; border-radius: var(--r-sm); box-shadow: inset 0 0 0 2px var(--c-sage); transition: background 0.3s ease; }
.ud-kaart span { font-size: 16px; color: var(--c-forest); transition: opacity 0.4s ease; }
.ud-kaart b { font-size: 22px; margin-bottom: 8px; transition: opacity 0.4s ease; }
.ud-kaart .is-uit { opacity: 0; }
.ud-kaart.is-goed { background: var(--c-sage); box-shadow: none; }
.ud-kaart.is-fout { background: var(--c-sunflower); box-shadow: none; }
.ud-midden { display: flex; flex-direction: column; gap: 28px; padding-top: 52px; text-align: center; }
.ud-pijl { font-size: 18px; font-weight: 700; color: var(--c-forest); transition: opacity 0.4s ease; }
.ud-pijl.is-uit { opacity: 0; }
.slidev-layout p.ud-zin { font-size: var(--t-body); min-height: 2.6em; max-width: 848px; margin-top: 8px; }
@container dia (max-width: 700px) {
  .ud { grid-template-columns: 1fr; width: 100%; }
  .ud-kaart { min-height: 0; }
  .ud-midden { flex-direction: row; justify-content: space-around; gap: 12px; padding-top: 0; }
  .slidev-layout p.ud-zin { max-width: 100%; }
}
</style>
