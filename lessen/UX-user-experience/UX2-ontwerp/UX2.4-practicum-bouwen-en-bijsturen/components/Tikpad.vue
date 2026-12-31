<script setup lang="ts">
/**
 * De test van het prototype van Fietsklaar: een nieuwe tester tikt, de docent telt.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   fase="sporen"   (clicks: 3)  de vier schermen; klik 1 tikken 1 en 2, klik 2 tikken 3 en 4,
 *                                klik 3 tikken 5 en 6 en de samenvatting (6 tikken, 3 nodig)
 *   fase="notitie"  (clicks: 4)  de testnotitie vult zich: taak, tikken, waar zocht hij,
 *                                wat zei hij, gevoel
 *   fase="versies"  (clicks: 3)  versie 1 en 2: klik 1 de wijziging, klik 2 de verwachting,
 *                                klik 3 de uitslag (verwachting klopte niet)
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = defineProps<{ fase: 'sporen' | 'notitie' | 'versies' }>()
const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))

const schermen = [
  { naam: 'start', titel: 'Fietsklaar' },
  { naam: 'tijd', titel: 'Kies een tijd' },
  { naam: 'gegevens', titel: 'Wat is er stuk?' },
  { naam: 'klaar', titel: 'Gelukt' },
]
// Tikken van de nieuwe tester: op welk scherm, wat, en of de tik nodig was.
const tikken = [
  { s: 0, t: 'Afspraak maken', nodig: true },
  { s: 1, t: 'op de titel', nodig: false },
  { s: 1, t: 'Woensdag 16:00', nodig: true },
  { s: 2, t: 'Andere tijd kiezen', nodig: false },
  { s: 1, t: 'Woensdag 16:00', nodig: false },
  { s: 2, t: 'Bevestig', nodig: true },
]
const zichtbaar = computed(() => Math.min(6, klik.value * 2))
const opScherm = (i: number) => tikken.map((t, n) => ({ ...t, n: n + 1 })).filter((t, n) => t.s === i && n < zichtbaar.value)

const notitie = [
  ['Taak', 'Maak een afspraak voor woensdag.'],
  ['Tikken', '6 (nodig: 3)'],
  ['Waar zocht hij?', 'Bij Wat is er stuk?: tikte op Andere tijd kiezen'],
  ['Wat zei hij?', '"Wat doet dit? Ik wil toch bevestigen?"'],
  ['Gevoel, achteraf (1 tot 5)', '3. We hoopten op 4.'],
]
</script>

<template>
  <div v-if="fase === 'sporen'" class="tp">
    <div class="tp-rij">
      <template v-for="(s, i) in schermen" :key="i">
        <div v-if="i > 0" class="tp-pijl">&rarr;</div>
        <div class="tp-kolom">
          <div class="tp-scherm" :class="{ 'is-dal': klik >= 3 && (i === 1 || i === 2) }">
            <b>{{ s.naam }}</b><span>{{ s.titel }}</span>
          </div>
          <div class="tp-tikken">
            <span v-for="t in opScherm(i)" :key="t.n" class="tp-cirkel" :class="{ 'is-extra': !t.nodig }" :title="t.t">{{ t.n }}</span>
          </div>
        </div>
      </template>
    </div>
    <p class="tp-zin">{{ klik === 0 ? 'De maker: 3 tikken.' : klik < 3 ? 'Nieuwe tester: ' + zichtbaar + ' tikken tot nu toe.' : 'Nieuwe tester: 6 tikken, 3 nodig. De extra tikken zitten bij tijd en gegevens.' }}</p>
    <p class="tp-uitleg">Donker: nodig. Blauw: extra.</p>
  </div>

  <div v-else-if="fase === 'notitie'" class="tp tp-notitie">
    <div v-for="(r, i) in notitie" :key="i" class="tp-regel" :class="{ 'is-zicht': klik >= i }"><b>{{ r[0] }}</b><span>{{ r[1] }}</span></div>
  </div>

  <div v-else class="tp tp-versies">
    <div class="tp-vers"><b>Versie 1</b><span class="tp-groot">6 tikken</span></div>
    <div class="tp-kaart" :class="{ 'is-zicht': klik >= 1 }"><b>Eén wijziging</b>Andere tijd kiezen wordt een klein tekstlinkje.</div>
    <div class="tp-kaart" :class="{ 'is-zicht': klik >= 2 }"><b>Verwachting versie 2</b>3 tikken tot de bevestiging.</div>
    <div class="tp-kaart tp-uit" :class="{ 'is-zicht': klik >= 3 }"><b>Uitslag versie 2</b>4 tikken. De verwachting klopte niet: de tik op de titel bleef. Dat is het volgende probleem.</div>
  </div>
</template>

<style>
.tp { margin-top: 6px; width: 880px; }
.tp-rij { display: flex; align-items: flex-start; gap: 6px; }
.tp-kolom { width: 168px; }
.tp-scherm { height: 74px; border: 3px solid var(--c-forest); border-radius: 10px; background: var(--c-cream); padding: 8px 10px; display: flex; flex-direction: column; font-size: 17px; line-height: 1.2; transition: box-shadow 0.4s; }
.tp-scherm b { color: var(--c-forest); }
.tp-scherm.is-dal { box-shadow: 0 0 0 4px var(--c-sunflower); }
.tp-pijl { font-size: 34px; color: var(--c-forest); padding-top: 14px; width: 40px; text-align: center; }
.tp-tikken { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; min-height: 40px; }
.tp-cirkel { width: 36px; height: 36px; border-radius: 50%; background: var(--c-forest); color: var(--c-cream); font-weight: 700; font-size: 18px; display: flex; align-items: center; justify-content: center; }
.tp-cirkel.is-extra { background: var(--c-sunflower); color: var(--c-ink); box-shadow: inset 0 0 0 2px var(--c-forest); }
.slidev-layout p.tp-zin { font-size: 26px; font-weight: 700; margin: 22px 0 0; }
.slidev-layout p.tp-uitleg { font-size: 18px; color: var(--c-moss); margin: 6px 0 0; }
.tp-notitie { display: flex; flex-direction: column; gap: 10px; }
.tp-regel { display: grid; grid-template-columns: 290px 1fr; gap: 10px; font-size: 22px; line-height: 1.25; padding: 10px 14px; border-left: 6px solid var(--c-forest); background: var(--c-track); border-radius: 0 var(--r-sm) var(--r-sm) 0; opacity: 0; transform: translateY(-6px); transition: opacity 0.4s, transform 0.4s; }
.tp-regel.is-zicht { opacity: 1; transform: none; }
.tp-regel b { color: var(--c-forest); }
.tp-versies { display: flex; flex-direction: column; gap: 10px; }
.tp-vers { font-size: 22px; padding: 10px 14px; border-left: 6px solid var(--c-forest); background: var(--c-track); border-radius: 0 var(--r-sm) var(--r-sm) 0; display: flex; gap: 20px; align-items: baseline; }
.tp-groot { font-size: 34px; font-weight: 900; }
.tp-kaart { font-size: 22px; line-height: 1.25; padding: 10px 14px; border-left: 6px solid var(--c-moss); background: var(--c-track); border-radius: 0 var(--r-sm) var(--r-sm) 0; opacity: 0; transform: translateY(-6px); transition: opacity 0.4s, transform 0.4s; }
.tp-kaart b, .tp-vers b { color: var(--c-forest); display: block; font-size: 18px; }
.tp-kaart.tp-uit { border-left-color: var(--c-sunflower); }
.tp-kaart.is-zicht { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .tp-regel, .tp-kaart, .tp-scherm { transition: none; } }
@container dia (max-width: 700px) {
.tp { width: 100%; }
.tp-rij { flex-direction: column; align-items: stretch; gap: 0; }
.tp-kolom { width: auto; }
.tp-pijl { padding: 4px 0; width: auto; font-size: 28px; line-height: 1; transform: rotate(90deg); }
.tp-regel { grid-template-columns: 1fr; gap: 2px; }
}
</style>
