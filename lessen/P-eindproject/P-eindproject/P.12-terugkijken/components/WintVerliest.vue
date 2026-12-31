<script setup lang="ts">
/**
 * Wie wint en wie verliest door een product? Drie kolommen (wint, allebei, verliest). Per klik komt één
 * persoon op het bord. Bij `kies="pauzehap"` zes personen (zes klikken); bij `kies="kluslijst"` vier personen
 * en bij klik 5 een kader "Wat doe je eraan?". Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks:` op de slide op 6 (pauzehap) of 5 (kluslijst).
 *
 *   <WintVerliest kies="pauzehap" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Kol = 'wint' | 'beide' | 'verliest'
const props = defineProps<{ kies: 'pauzehap' | 'kluslijst' }>()
const sets: Record<string, { wie: string; kol: Kol; wat: string }[]> = {
  pauzehap: [
    { wie: 'Leerling met telefoon', kol: 'wint', wat: 'Geen rij meer in de pauze' },
    { wie: 'Kantinemedewerker', kol: 'beide', wat: 'Minder fouten, maar alle bestellingen tegelijk om 10:25' },
    { wie: 'Leerling zonder telefoon', kol: 'verliest', wat: 'Komt als laatste aan de beurt' },
    { wie: 'Ouders', kol: 'wint', wat: 'Zien wat hun kind koopt' },
    { wie: 'Elke leerling', kol: 'verliest', wat: 'Wat je koopt wordt bewaard' },
    { wie: 'De maker van de app', kol: 'wint', wat: 'Geld en gegevens' },
  ],
  kluslijst: [
    { wie: 'Ria', kol: 'wint', wat: 'Eén overzicht van wie wat doet' },
    { wie: 'De kinderen', kol: 'beide', wat: 'Ze zien wat er van hen verwacht wordt, maar kiezen niet mee' },
    { wie: 'Opa, zonder computer', kol: 'verliest', wat: 'Kan de lijst niet zien of afvinken' },
    { wie: 'Daan en Yara', kol: 'wint', wat: 'Ze leren en hebben een echte gebruiker' },
  ],
}
const lijst = computed(() => sets[props.kies])
const { $clicks } = useSlideContext()
const k = computed(() => Math.max(0, $clicks.value ?? 0))
const kolommen: { id: Kol; kop: string }[] = [
  { id: 'wint', kop: 'Wint' },
  { id: 'beide', kop: 'Allebei' },
  { id: 'verliest', kop: 'Verliest' },
]
const metIndex = computed(() => lijst.value.map((p, i) => ({ ...p, i })))
</script>

<template>
  <div class="wv">
    <div class="wv-bord">
      <div v-for="c in kolommen" :key="c.id" class="wv-kol" :class="'is-' + c.id">
        <b>{{ c.kop }}</b>
        <div v-for="p in metIndex.filter((x) => x.kol === c.id)" :key="p.i" class="wv-kaart" :class="{ 'is-zichtbaar': k > p.i, 'is-nu': k === p.i + 1 }">
          <b>{{ p.wie }}</b>
          <span>{{ p.wat }}</span>
        </div>
      </div>
    </div>
    <div v-if="kies === 'kluslijst'" class="wv-doen" :class="{ 'is-zichtbaar': k >= 5 }">
      <b>Wat doe je eraan?</b>
      <span>De kinderen laten meekiezen. Een afdruk van de lijst op de koelkast.</span>
    </div>
  </div>
</template>

<style>
.wv { display: flex; flex-direction: column; gap: 12px; }
.wv-bord { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.wv-kol { min-height: 290px; border-radius: var(--r-sm); padding: 8px 10px; background: var(--c-track); display: flex; flex-direction: column; gap: 8px; }
.wv-kol > b { font-size: 16px; color: var(--c-moss); font-weight: 900; }
.wv-kol.is-wint > b { color: var(--c-forest); }
.wv-kaart { background: var(--c-cream); border-radius: 6px; padding: 8px 12px; display: flex; flex-direction: column; gap: 2px; font-size: 18px; line-height: 1.15; opacity: 0; transform: translateY(-6px); transition: opacity 0.3s, transform 0.3s; }
.wv-kaart > b { font-size: 20px; }
.wv-kaart.is-zichtbaar { opacity: 1; transform: none; }
.wv-kaart.is-nu { box-shadow: inset 0 0 0 3px var(--c-sunflower); }
.wv-kol.is-verliest .wv-kaart.is-zichtbaar { background: var(--c-sunflower); }
.wv-doen { background: var(--c-forest); color: var(--c-cream); border-radius: var(--r-sm); padding: 10px 16px; font-size: 22px; display: flex; gap: 14px; opacity: 0; transition: opacity 0.4s; }
.wv-doen.is-zichtbaar { opacity: 1; }
</style>
