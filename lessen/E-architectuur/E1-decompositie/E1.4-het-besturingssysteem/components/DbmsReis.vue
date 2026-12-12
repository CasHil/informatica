<script setup lang="ts">
/**
 * Een vraag om gegevens gaat van een app via het DBMS (database management system) naar de
 * gegevensbestanden en weer terug. De app praat nooit zelf met de bestanden; het DBMS zoekt,
 * controleert en geeft het antwoord. Stap 5: een tweede app gebruikt hetzelfde DBMS.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <DbmsReis />            zet `clicks: 5` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const STAPPEN = 5
const stap = computed(() => Math.min(STAPPEN, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const VRAAG = 'SELECT naam, prijs FROM product WHERE id = 7'
const TEKSTEN = [
  'Een webshop bewaart zijn producten in een database. De app van de webshop wil de prijs van product 7 weten, maar praat nooit zelf met de bestanden waarin de gegevens staan.',
  'De app stelt zijn vraag aan het DBMS, in de taal SQL: geef de naam en prijs van product 7.',
  'Het DBMS leest de vraag, controleert of de app dit mag vragen en zoekt uit in welk bestand en op welke plek product 7 staat.',
  'Het DBMS leest dat stukje uit het bestand, met hulp van het besturingssysteem dat de opslag aanstuurt.',
  'Het DBMS stuurt het antwoord terug: Trui, 49 euro. De app weet niet hoe de gegevens zijn bewaard en hoeft dat ook niet te weten.',
  'Een tweede app, bijvoorbeeld voor de administratie, gebruikt hetzelfde DBMS. Zo werken meerdere apps tegelijk met dezelfde gegevens, zonder elkaar in de weg te zitten.',
]
const tekst = computed(() => TEKSTEN[stap.value])

/** Welke rij licht op. 0 = app, 1 = DBMS, 2 = bestanden. */
const actief = computed(() => [-1, 0, 1, 2, 1, 0][stap.value])
const pijlOmlaag = (i: number) => (i === 0 ? stap.value === 1 : stap.value === 3)
const pijlOmhoog = (i: number) => (i === 0 ? stap.value === 4 : false)
const pijl2 = computed(() => stap.value === 5)
</script>

<template>
  <div class="db">
    <div class="db-veld">
      <div class="db-kop" style="top: 0">toepassingslaag</div>
      <div class="db-kop" style="top: 106px">logische laag</div>
      <div class="db-kop" style="top: 212px">fysieke laag</div>

      <div class="db-doos db-app" :class="{ 'is-aan': actief === 0 }" style="top: 22px; left: 200px">
        <b>App van de webshop</b>
        <span v-if="stap >= 1 && stap <= 3" class="db-sql">{{ VRAAG }}</span>
        <span v-else-if="stap === 4" class="db-sql">Trui, 49 euro</span>
      </div>
      <div class="db-doos db-app db-app2" :class="{ 'is-zichtbaar': pijl2, 'is-aan': pijl2 }" style="top: 22px; left: 560px">
        <b>App voor de administratie</b>
      </div>
      <div class="db-doos db-dbms" :class="{ 'is-aan': actief === 1 }" style="top: 128px; left: 200px; width: 660px">
        <b>DBMS</b><span>database management system</span>
      </div>
      <div class="db-doos db-bestand" :class="{ 'is-aan': actief === 2 }" style="top: 234px; left: 200px">
        <b>Gegevensbestanden</b><span>op de opslag</span>
      </div>

      <div class="db-pijl" :class="{ 'is-aan': pijlOmlaag(0) || pijlOmhoog(0) }" style="top: 90px; left: 392px">{{ stap === 4 ? '↑' : '↓' }}</div>
      <div class="db-pijl" :class="{ 'is-aan': stap === 3 || stap === 4 }" style="top: 196px; left: 392px">{{ stap === 4 ? '↑' : '↓' }}</div>
      <div class="db-pijl db-pijl2" :class="{ 'is-zichtbaar': pijl2, 'is-aan': pijl2 }" style="top: 90px; left: 692px">↕</div>
    </div>
    <p class="db-tekst">{{ tekst }}</p>
  </div>
</template>

<style>
.db { width: 880px; margin-top: 4px; }
.db-veld { position: relative; height: 308px; }
.db-kop { position: absolute; left: 0; width: 180px; height: 70px; display: flex; align-items: center; margin-top: 8px; font-size: 18px; font-weight: 700; color: var(--c-moss); }
.db-doos { position: absolute; box-sizing: border-box; width: 340px; height: 72px; border-radius: var(--r-sm); background: var(--c-sage); color: var(--c-ink); padding: 8px 14px; display: flex; flex-direction: column; justify-content: center; line-height: 1.2; transition: box-shadow 300ms ease, background-color 300ms ease, opacity 400ms ease; }
.db-doos b { font-size: 20px; font-weight: 800; color: var(--c-forest); }
.db-doos span { font-size: 15px; }
.db-doos .db-sql { font-family: ui-monospace, Menlo, monospace; font-size: 14px; font-weight: 700; }
.db-doos.is-aan { box-shadow: 0 0 0 4px #fffdf6, 0 0 0 7px #d62828; }
.db-app2 { width: 300px; opacity: 0; }
.db-app2.is-zichtbaar { opacity: 1; }
.db-pijl { position: absolute; width: 36px; text-align: center; font-size: 30px; font-weight: 800; line-height: 1; color: rgb(27 31 28 / 0.3); transition: color 300ms ease; }
.db-pijl.is-aan { color: #d62828; }
.db-pijl2 { opacity: 0; }
.db-pijl2.is-zichtbaar { opacity: 1; }
.slidev-layout p.db-tekst { margin: 8px 0 0; font-size: 20px; line-height: 1.4; min-height: 3.6em; }
@media (prefers-reduced-motion: reduce) { .db-doos, .db-pijl { transition: none; } }
</style>
