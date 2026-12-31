<script setup lang="ts">
/**
 * Een stempel dat van de inhoud afhangt: stempel = hash(geheim + bericht), met een gedeeld geheim.
 * Eve verandert het bericht en het stempel klopt niet meer; maar wie kan controleren, kan ook maken.
 * De hashes zijn berekend met Python 3 (hashlib.sha256, eerste 8 tekens), geheim "kersen-42".
 * Eén klik per stap; het beeld hangt alleen af van het kliknummer. Zet `clicks: 5` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(5, $clicks.value ?? 0))

const stappen = [
  { onderweg: null, check: null, zin: 'Sam rekent het stempel uit met zijn geheim.' },
  {
    onderweg: { b: 'Betaal Noor 5 euro', s: 'aa129398', veranderd: false },
    check: { eigen: 'aa129398', ok: true },
    zin: 'De bank kent het geheim en rekent hetzelfde uit. Gelijk: van Sam en niet veranderd.',
  },
  {
    onderweg: { b: 'Betaal Eve 500 euro', s: 'aa129398', veranderd: true },
    check: { eigen: '9cfebdf8', ok: false },
    zin: 'Eve verandert het bericht. De bank rekent iets anders uit: ongeldig.',
  },
  {
    onderweg: { b: 'Betaal Eve 500 euro', s: 'aa129398', veranderd: true },
    check: { eigen: '9cfebdf8', ok: false },
    zin: 'Eve kent het geheim niet, dus ze kan geen nieuw stempel maken.',
  },
  {
    onderweg: { b: 'Betaal Noor 500 euro', s: '8d34d6fa', veranderd: true },
    check: { eigen: '8d34d6fa', ok: true },
    zin: 'Wil Noor ook kunnen controleren, dan krijgt zij het geheim. Dan kan zij zelf een geldig stempel maken.',
  },
  {
    onderweg: { b: 'Betaal Noor 500 euro', s: '8d34d6fa', veranderd: true },
    check: { eigen: '8d34d6fa', ok: true },
    zin: 'Wie kan controleren, kan ook maken. We willen: iedereen controleert, alleen Sam maakt.',
  },
]
const nu = computed(() => stappen[klik.value])
</script>

<template>
  <div class="st">
    <div class="st-kol">
      <div class="st-naam">Sam</div>
      <div class="st-kaart">
        <span class="st-vak">bericht</span><b>Betaal Noor 5 euro</b>
        <span class="st-vak">geheim van Sam</span><b>kersen-42</b>
        <span class="st-vak">stempel = hash van geheim en bericht</span><b>aa129398</b>
      </div>
    </div>
    <div class="st-kol">
      <div class="st-naam is-mee">onderweg</div>
      <div class="st-kaart" :class="{ 'is-leeg': !nu.onderweg, 'is-veranderd': nu.onderweg?.veranderd }">
        <template v-if="nu.onderweg">
          <span class="st-vak">bericht</span><b>{{ nu.onderweg.b }}</b>
          <span class="st-vak">stempel</span><b>{{ nu.onderweg.s }}</b>
        </template>
        <template v-else><span class="st-vak">nog niets verstuurd</span></template>
      </div>
    </div>
    <div class="st-kol">
      <div class="st-naam">de bank</div>
      <div class="st-kaart" :class="{ 'is-leeg': !nu.check, 'is-goed': nu.check?.ok, 'is-fout': nu.check && !nu.check.ok }">
        <template v-if="nu.check">
          <span class="st-vak">rekent zelf uit</span><b>{{ nu.check.eigen }}</b>
          <span class="st-vak">uitkomst</span><b>{{ nu.check.ok ? 'gelijk: geldig' : 'anders: ongeldig' }}</b>
        </template>
        <template v-else><span class="st-vak">wacht op een bericht</span></template>
      </div>
    </div>
  </div>
  <p class="st-zin">{{ nu.zin }}</p>
</template>

<style>
.st { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; width: 880px; margin-top: 4px; }
.st-naam { font-size: 24px; font-weight: 900; color: var(--c-forest); margin-bottom: 4px; }
.st-naam.is-mee { color: var(--c-moss); }
.st-kaart { display: flex; flex-direction: column; gap: 2px; padding: 12px 14px; min-height: 190px; border-radius: var(--r-sm); box-shadow: inset 0 0 0 2px var(--c-sage); }
.st-kaart b { font-size: 24px; margin-bottom: 8px; word-break: break-word; }
.st-vak { font-size: 16px; color: var(--c-forest); }
.st-kaart.is-leeg { box-shadow: none; outline: 2px dashed var(--c-muted); outline-offset: -2px; }
.st-kaart.is-leeg, .st-kaart.is-leeg * { color: var(--c-muted); }
.st-kaart.is-veranderd { box-shadow: inset 0 0 0 3px var(--c-sunflower); }
.st-kaart.is-goed { background: var(--c-sage); box-shadow: none; }
.st-kaart.is-fout { background: var(--c-sunflower); box-shadow: none; }
.slidev-layout p.st-zin { font-size: var(--t-body); min-height: 2.6em; max-width: 848px; margin-top: 10px; }
@container dia (max-width: 700px) {
  .st { grid-template-columns: 1fr; width: 100%; }
  .st-kaart { min-height: 0; }
  .slidev-layout p.st-zin { max-width: 100%; }
}
</style>
