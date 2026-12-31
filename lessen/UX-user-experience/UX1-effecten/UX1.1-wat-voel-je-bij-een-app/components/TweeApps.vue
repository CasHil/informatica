<script setup lang="ts">
/**
 * Twee fietsreserveer-apps naast elkaar: Zadel (A, warm) en Rit (B, zakelijk).
 * Ze doen precies hetzelfde (3 schermen, 2 tikken) maar verschillen in vier ontwerpkeuzes.
 * Klik 1: foutscherm. Klik 2: klaarscherm. Klik 3 tot 6: de vier verschillen lichten op
 * (aanhef, kleur en vorm, foutmelding, bevestiging). Het beeld hangt alleen af van het
 * kliknummer. Met `vast` toon je één scherm zonder klikken (bijvoorbeeld het beginscherm).
 *
 * <TweeApps />            (zet `clicks: 6` op de slide)
 * <TweeApps :vast="0" />  (alleen het beginscherm)
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ vast?: number | null, at?: number }>(), { vast: null, at: 1 })
const { $clicks } = useSlideContext()

const stap = computed(() => props.vast !== null ? 0 : Math.max(0, ($clicks.value ?? 0) - props.at + 1))
/** Welk scherm hoort bij welke stap: 0 begin, 1 fout, 2 klaar; daarna de vier keuzes. */
const SCHERMEN = [0, 1, 2, 0, 0, 1, 2]
const scherm = computed(() => props.vast !== null ? props.vast : SCHERMEN[Math.min(stap.value, 6)])
const lamp = computed(() => stap.value >= 3 ? stap.value - 2 : 0) // 1 aanhef, 2 vorm, 3 fout, 4 klaar

const BIJSCHRIFT = [
  'Je wilt een fiets voor morgen om 8:00 bij Station Zuid.',
  'Allebei: om 8:00 is er geen fiets meer. Je kiest een andere tijd.',
  'Allebei: gelukt. Drie schermen, twee tikken.',
  'Verschil 1: de aanhef. A praat tegen jou. B noemt de taak.',
  'Verschil 2: kleur en vorm. A is zacht en rond. B is strak en hoekig.',
  'Verschil 3: de foutmelding. Dezelfde boodschap, andere woorden.',
  'Verschil 4: de bevestiging. A viert het. B meldt het.',
]
const bijschrift = computed(() => props.vast !== null ? '' : BIJSCHRIFT[Math.min(stap.value, 6)])

const apps = [
  {
    id: 'a', naam: 'A: Zadel',
    aanhef: 'Hoi Noor! Waar fiets je naartoe?', veld: 'Station Zuid', knop: 'Zoek mijn fiets',
    fout: 'Pech, om 8:00 is er geen fiets meer. Kies een andere tijd.',
    klaar: 'Gelukt! Je fiets staat klaar.', vink: '✓',
  },
  {
    id: 'b', naam: 'B: Rit',
    aanhef: 'Fiets reserveren', veld: 'Locatie: Station Zuid', knop: 'Zoeken',
    fout: 'Niet beschikbaar om 8:00. Kies een andere tijd.',
    klaar: 'Reservering opgeslagen.', vink: '',
  },
]
</script>

<template>
  <div class="tw">
    <div class="tw-rij">
      <div v-for="a in apps" :key="a.id" class="tw-tel" :class="`is-${a.id}`">
        <div class="tw-naam">{{ a.naam }}</div>
        <div class="tw-tel-scherm">
          <template v-if="scherm === 0">
            <p class="tw-tekst" :class="{ 'is-lamp': lamp === 1 }">{{ a.aanhef }}</p>
            <p class="tw-veld">{{ a.veld }}</p>
            <p class="tw-knop" :class="{ 'is-lamp': lamp === 2 }">{{ a.knop }}</p>
          </template>
          <template v-else-if="scherm === 1">
            <p class="tw-tekst" :class="{ 'is-lamp': lamp === 3 }">{{ a.fout }}</p>
            <p class="tw-knop is-klein" :class="{ 'is-lamp': lamp === 2 }">8:30</p>
          </template>
          <template v-else>
            <p v-if="a.vink" class="tw-vink" :class="{ 'is-lamp': lamp === 4 }">{{ a.vink }}</p>
            <p class="tw-tekst" :class="{ 'is-lamp': lamp === 4 }">{{ a.klaar }}</p>
          </template>
        </div>
      </div>
    </div>
    <p class="tw-bijschrift">{{ bijschrift }}</p>
  </div>
</template>

<style>
.tw { margin-top: 6px; }
.tw-rij { display: flex; gap: 56px; justify-content: center; }
.tw-tel { width: 330px; }
.tw-naam { font-size: 20px; font-weight: 700; color: var(--c-forest); margin-bottom: 6px; text-align: center; }
.tw-tel-scherm {
  height: 250px;
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  justify-content: center;
  border: 3px solid var(--c-forest);
}
.tw-tel.is-a .tw-tel-scherm { background: var(--c-sage); border-radius: 28px; }
.tw-tel.is-b .tw-tel-scherm { background: var(--c-cream); border-radius: 0; border-color: var(--c-ink); }
.slidev-layout .tw p { margin: 0; font-size: 20px; line-height: 1.25; }
.tw-tekst { color: var(--c-ink); font-weight: 700; }
.tw-tel.is-b .tw-tekst { font-weight: 300; }
.tw-veld { padding: 8px 12px; background: var(--c-cream); border: 2px solid var(--c-moss); color: var(--c-ink); }
.tw-tel.is-a .tw-veld { border-radius: 20px; }
.tw-tel.is-b .tw-veld { background: var(--c-cream); border-color: var(--c-ink); border-radius: 0; }
.tw-knop { padding: 8px 12px; text-align: center; font-weight: 700; color: var(--c-cream); background: var(--c-moss); }
.tw-tel.is-a .tw-knop { border-radius: 24px; }
.tw-tel.is-b .tw-knop { background: var(--c-ink); border-radius: 0; font-weight: 300; }
.tw-knop.is-klein { align-self: flex-start; padding: 6px 22px; }
.tw-vink { font-size: 56px !important; line-height: 1 !important; color: var(--c-forest); text-align: center; font-weight: 900; }
.tw .is-lamp { outline: 4px solid var(--c-sunflower); outline-offset: 4px; background-color: color-mix(in srgb, var(--c-sunflower) 25%, transparent); border-radius: 6px; }
.tw-tel.is-a .tw-knop.is-lamp { background-color: var(--c-moss); }
.tw-tel.is-b .tw-knop.is-lamp { background-color: var(--c-ink); }
.slidev-layout p.tw-bijschrift { text-align: center; font-size: 24px; min-height: 1.4em; margin-top: 18px; color: var(--c-forest); font-weight: 700; }
</style>
