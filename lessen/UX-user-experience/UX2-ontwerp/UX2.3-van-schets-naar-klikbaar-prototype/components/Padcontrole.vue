<script setup lang="ts">
/**
 * De schermenlijst van Fietsklaar: knoppen, waar ze heen leiden, en twee controles.
 * Het beeld hangt alleen af van het kliknummer (zet `clicks:` op 3).
 *
 *   klik 0  de lijst, met één knop die naar "bevestigd" wijst en één scherm dat niemand noemt
 *   klik 1  controle 1: leidt elke knop naar een bestaand scherm? De doodlopende knop licht op
 *   klik 2  controle 2: wijst een knop naar elk scherm behalve start? Twee schermen zijn onbereikbaar
 *   klik 3  gerepareerd: Bevestig leidt naar klaar, Donderdag leidt naar mislukt; alles klopt
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))
const schermen = ['start', 'tijd', 'gegevens', 'klaar', 'mislukt']
const gemaakt = computed(() => klik.value >= 3)
const knoppen = computed(() => [
  { van: 'start', knop: 'Afspraak maken', naar: 'tijd' },
  { van: 'tijd', knop: 'Woensdag 16:00', naar: 'gegevens' },
  { van: 'tijd', knop: 'Donderdag 10:00', naar: gemaakt.value ? 'mislukt' : 'gegevens' },
  { van: 'gegevens', knop: 'Bevestig', naar: gemaakt.value ? 'klaar' : 'bevestigd' },
  { van: 'gegevens', knop: 'Andere tijd kiezen', naar: 'tijd' },
  { van: 'klaar', knop: 'Naar het begin', naar: 'start' },
  { van: 'mislukt', knop: 'Terug', naar: 'tijd' },
])
const bestaat = (n: string) => schermen.includes(n)
const bereikt = (s: string) => s === 'start' || knoppen.value.some(k => k.naar === s)
</script>

<template>
  <div class="pc">
    <table class="pc-tabel">
      <thead><tr><th>Scherm</th><th>Knop</th><th>Leidt naar</th></tr></thead>
      <tbody>
        <tr v-for="(k, i) in knoppen" :key="i">
          <td>{{ k.van }}</td><td>{{ k.knop }}</td>
          <td :class="{ 'is-fout': klik >= 1 && !bestaat(k.naar), 'is-goed': klik >= 3 && i === 3 }">{{ k.naar }}<span v-if="klik >= 1 && !bestaat(k.naar)"> ?</span></td>
        </tr>
      </tbody>
    </table>
    <div class="pc-zij">
      <div class="pc-uit" :class="{ 'is-zicht': klik >= 1 }"><b>Controle 1</b>Leidt elke knop naar een scherm dat bestaat?
        <i :class="bestaat('bevestigd') || gemaakt ? 'ja' : 'nee'">{{ gemaakt ? 'Ja' : 'Nee: doodlopende knop' }}</i></div>
      <div class="pc-uit" :class="{ 'is-zicht': klik >= 2 }"><b>Controle 2</b>Wijst een knop naar elk scherm, behalve start?
        <span v-for="s in schermen.slice(1)" :key="s" class="pc-chip" :class="bereikt(s) ? 'ja' : 'nee'">{{ s }} {{ bereikt(s) ? 'ja' : 'nee' }}</span></div>
    </div>
  </div>
</template>

<style>
.pc { display: flex; gap: 30px; align-items: flex-start; margin-top: 4px; }
.pc-tabel { font-size: 19px !important; margin-top: 0 !important; flex: none; }
.pc-tabel th, .pc-tabel td { padding: 5px 18px 5px 0 !important; }
.pc-tabel .is-fout { background: var(--c-sunflower); font-weight: 700; }
.pc-tabel .is-goed { background: var(--c-sage); font-weight: 700; }
.pc-zij { display: flex; flex-direction: column; gap: 12px; font-size: 19px; line-height: 1.3; }
.pc-uit { padding: 10px 14px; background: var(--c-track); border-left: 6px solid var(--c-forest); border-radius: 0 var(--r-sm) var(--r-sm) 0; opacity: 0; transition: opacity 0.4s; }
.pc-uit.is-zicht { opacity: 1; }
.pc-uit b { display: block; color: var(--c-forest); }
.pc-uit i { display: block; font-style: normal; font-weight: 700; margin-top: 4px; }
.pc-uit i.nee, .pc-chip.nee { background: var(--c-sunflower); }
.pc-uit i.ja, .pc-chip.ja { color: var(--c-moss); }
.pc-chip { display: inline-block; margin: 6px 8px 0 0; padding: 1px 8px; border-radius: 4px; font-weight: 700; }
.pc-chip.ja { box-shadow: inset 0 0 0 2px var(--c-moss); }
@media (prefers-reduced-motion: reduce) { .pc-uit { transition: none; } }
@container dia (max-width: 700px) {
.pc { flex-direction: column; gap: 14px; }
.pc-tabel { width: 100%; }
.pc-tabel th, .pc-tabel td { padding: 5px 8px 5px 0 !important; }
}
</style>
