<script setup lang="ts">
/**
 * Twee manieren om in drie rondes hetzelfde werk te doen: een raster van drie eisen (kolommen)
 * en drie lagen (rijen), negen vakjes. In elke ronde bouw je drie vakjes.
 * Plan A bouwt laag voor laag, plan B bouwt eis voor eis. Per stand staat eronder wat de
 * gebruiker kan proberen. Het beeld hangt alleen af van het kliknummer (klik 0 = leeg,
 * klik 1 tot en met 3 = ronde 1 tot en met 3, klik 4 = wanneer kan de gebruiker reageren).
 *
 *   <DunneLijn modus="vraag" />      een leeg raster, voor de vraag "welke drie vakjes?"
 *   <DunneLijn />                    twee plannen naast elkaar, zet `clicks: 4`
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ modus?: 'vraag' | 'plannen' }>(), { modus: 'plannen' })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), 4))

const eisen = ['M1 tonen', 'M2 invoeren', 'M3 toevoegen']
const lagen = ['Scherm', 'Logica', 'Gegevens']

// In welke ronde wordt vakje (laag, eis) gebouwd? Ronde 1, 2 of 3.
const ronde = {
  A: (laag: number, _eis: number) => 3 - laag,
  B: (_laag: number, eis: number) => eis + 1,
}
function stand(plan: 'A' | 'B', laag: number, eis: number) {
  const r = ronde[plan](laag, eis)
  const s = Math.min(stap.value, 3)
  if (r < s) return 'oud'
  if (r === s) return 'nu'
  return 'leeg'
}
const wat = {
  A: ['', 'Niets te zien: alleen gegevens.', 'Nog niets te zien: er is geen scherm.', 'Alles tegelijk, voor het eerst.', 'Noor kan voor het eerst reageren in ronde 3.'],
  B: ['', 'Noor ziet het percentage van Mila.', 'Noor kan ook invoeren.', 'Alles werkt.', 'Noor kan al reageren in ronde 1.'],
}
const plannen = [
  { sleutel: 'A' as const, naam: 'Plan A: onderdeel voor onderdeel' },
  { sleutel: 'B' as const, naam: 'Plan B: eis voor eis' },
]
</script>

<template>
  <div v-if="props.modus === 'vraag'" class="dl dl-vraag">
    <div class="dl-raster">
      <div class="dl-hoek" />
      <div v-for="e in eisen" :key="e" class="dl-kop">{{ e }}</div>
      <template v-for="l in lagen" :key="l">
        <div class="dl-laag">{{ l }}</div>
        <div v-for="e in eisen" :key="l + e" class="dl-vak is-leeg" />
      </template>
    </div>
  </div>
  <div v-else class="dl">
    <div v-for="p in plannen" :key="p.sleutel" class="dl-plan">
      <div class="dl-naam">{{ p.naam }}</div>
      <div class="dl-raster">
        <div class="dl-hoek" />
        <div v-for="e in eisen" :key="e" class="dl-kop">{{ e }}</div>
        <template v-for="(l, li) in lagen" :key="l">
          <div class="dl-laag">{{ l }}</div>
          <div v-for="(e, ei) in eisen" :key="l + e" class="dl-vak" :class="'is-' + stand(p.sleutel, li, ei)" />
        </template>
      </div>
      <div class="dl-wat" :class="{ 'is-belangrijk': stap === 4 }">{{ wat[p.sleutel][stap] || ' ' }}</div>
    </div>
    <p class="dl-zeg">{{ ['Elke ronde bouw je drie vakjes. Wat kan Noor na ronde 1 proberen?', 'Ronde 1.', 'Ronde 2.', 'Ronde 3: bij allebei is alles gebouwd.', 'Dezelfde negen vakjes. Het verschil is wanneer er iets werkt.'][stap] }}</p>
  </div>
</template>

<style>
.dl { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 40px; margin-top: 4px; }
.dl-vraag { grid-template-columns: 1fr; }
.dl-naam { font-size: 22px; font-weight: 900; color: var(--c-forest); margin-bottom: 8px; }
.dl-raster { display: grid; grid-template-columns: 96px repeat(3, 1fr); gap: 6px; }
.dl-vraag .dl-raster { max-width: 820px; grid-template-columns: 130px repeat(3, 1fr); gap: 10px; }
.dl-vraag .dl-kop { font-size: 21px; }
.dl-vraag .dl-laag { font-size: 22px; }
.dl-kop { font-size: 17px; font-weight: 700; color: var(--c-moss); text-align: center; line-height: 1.1; align-self: end; }
.dl-laag { font-size: 18px; font-weight: 700; color: var(--c-forest); align-self: center; }
.dl-vak { height: 44px; border-radius: var(--r-sm); box-shadow: inset 0 0 0 2px var(--c-sage); transition: background-color 0.3s ease; }
.dl-vraag .dl-vak { height: 78px; }
.dl-vak.is-oud { background: var(--c-moss); box-shadow: none; }
.dl-vak.is-nu { background: var(--c-sunflower); box-shadow: none; }
.dl-wat { margin-top: 12px; font-size: 20px; line-height: 1.25; min-height: 2.6em; color: var(--c-ink); }
.dl-wat.is-belangrijk { font-weight: 700; }
.slidev-layout p.dl-zeg { grid-column: 1 / -1; font-size: 24px; line-height: 1.3; margin: 10px 0 0; max-width: none; min-height: 1.4em; }

/* Telefoon: de twee plannen onder elkaar, rasterkoppen minstens 16px. */
@container dia (max-width: 700px) {
  .dl { grid-template-columns: minmax(0, 1fr); }
  .dl-raster, .dl-vraag .dl-raster { grid-template-columns: 74px repeat(3, minmax(0, 1fr)); gap: 6px; }
  .dl-kop, .dl-vraag .dl-kop { font-size: 16px; }
  .dl-laag, .dl-vraag .dl-laag { font-size: 16px; }
  .dl-vraag .dl-vak { height: 56px; }
  .dl-wat { min-height: 0; margin-bottom: 8px; }
}
</style>
