<script setup lang="ts">
/**
 * Fietsdeel: een verzonnen app voor deelfietsen. Zes zwakke plekken, elk met kans, gevolg, score en soort
 * (mens, techniek of organisatie). Klik 0: het systeem. Klik 1 tot en met 6: per klik een plek met zijn
 * score, in de volgorde nepmail, versleuteling, fout in de app, slot, server, beheerder (de nummers 3, 6, 2, 5, 4, 1
 * zijn de nummers in het advies). Klik 7: dezelfde lijst, van hoog naar laag. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 7` op de slide. De scores zijn kans maal gevolg (schalen van 1 tot 3, zoals N1.5).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(7, $clicks.value ?? 0))

const plekken = [
  { nr: 3, tekst: 'Een nepmail vraagt gebruikers om hun inloggegevens', soort: 'mens', kans: 3, gevolg: 2, x: 20, y: 20 },
  { nr: 6, tekst: 'De versleuteling zelf wordt gekraakt', soort: 'techniek', kans: 1, gevolg: 3, x: 265, y: 100 },
  { nr: 2, tekst: 'Een fout in de app laat gebruikers elkaars ritten zien', soort: 'techniek', kans: 2, gevolg: 3, x: 190, y: 105 },
  { nr: 5, tekst: 'Een slot-opdracht wordt afgeluisterd en herhaald', soort: 'techniek', kans: 2, gevolg: 2, x: 55, y: 150 },
  { nr: 4, tekst: 'De server valt uit en er is geen terug te zetten back-up', soort: 'organisatie', kans: 2, gevolg: 3, x: 275, y: 238 },
  { nr: 1, tekst: 'Een beheerder gebruikt overal hetzelfde wachtwoord', soort: 'mens', kans: 3, gevolg: 3, x: 330, y: 20 },
]
const lijst = computed(() => {
  const l = plekken.map((p, i) => ({ ...p, score: p.kans * p.gevolg, stap: i + 1 }))
  return klik.value === 7 ? l.toSorted((a, b) => b.score - a.score || a.nr - b.nr) : l
})
const klasse = (s: number) => (s >= 6 ? 'hoog' : s >= 3 ? 'midden' : 'laag')
</script>

<template>
  <div class="fd">
    <div class="fd-plaat">
      <div class="fd-doos" style="left: 0; top: 70px">Telefoon</div>
      <div class="fd-doos" style="left: 150px; top: 150px">Server</div>
      <div class="fd-doos" style="left: 308px; top: 70px; width: 132px">Beheerportaal</div>
      <div class="fd-doos" style="left: 150px; top: 230px">Back-up</div>
      <div class="fd-lijn" style="left: 90px; top: 98px; width: 70px; transform: rotate(35deg)" />
      <div class="fd-lijn" style="left: 270px; top: 168px; width: 80px; transform: rotate(-35deg)" />
      <div class="fd-lijn" style="left: 200px; top: 205px; width: 24px; transform: rotate(90deg)" />
      <span
        v-for="(p, i) in plekken" :key="p.nr" class="fd-nr"
        :class="{ 'is-uit': klik < i + 1 && klik < 7, 'is-nu': klik === i + 1 }"
        :style="{ left: p.x + 'px', top: p.y + 'px' }"
      >{{ p.nr }}</span>
    </div>
    <div class="fd-lijst">
      <div
        v-for="p in lijst" :key="p.nr" class="fd-rij"
        :class="{ 'is-uit': klik < p.stap && klik < 7, 'is-nu': klik === p.stap, ['is-' + klasse(p.score)]: true }"
      >
        <span class="fd-id">{{ p.nr }}</span>
        <span class="fd-tekst">{{ p.tekst }}</span>
        <span class="fd-soort">{{ p.soort }}</span>
        <span class="fd-score">{{ p.kans }} × {{ p.gevolg }} = <b>{{ p.score }}</b></span>
      </div>
    </div>
  </div>
</template>

<style>
.fd { display: grid; grid-template-columns: 440px 1fr; gap: 12px; width: 880px; margin-top: 2px; }
.fd-plaat { position: relative; height: 300px; }
.fd-doos { position: absolute; width: 110px; padding: 8px 0; text-align: center; font-size: 18px; font-weight: 700; background: var(--c-sage); border-radius: var(--r-sm); }
.fd-lijn { position: absolute; height: 3px; background: var(--c-moss); transform-origin: 0 0; }
.fd-nr { position: absolute; width: 34px; height: 34px; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: var(--c-forest); color: var(--c-cream); font-weight: 900; font-size: 20px; transition: opacity 0.4s ease; }
.fd-nr.is-nu { background: var(--c-sunflower); color: var(--c-ink); box-shadow: 0 0 0 3px var(--c-ink); }
.fd-nr.is-uit { background: var(--c-cream); color: var(--c-muted); box-shadow: none; border: 2px dashed var(--c-muted); box-sizing: border-box; }
.fd-lijst { display: flex; flex-direction: column; gap: 5px; }
.fd-rij { display: grid; grid-template-columns: 26px 1fr 78px 90px; gap: 6px; align-items: center; padding: 5px 8px; border-left: 6px solid var(--c-sage); font-size: 16px; line-height: 1.15; transition: opacity 0.4s ease; }
.fd-rij.is-uit { opacity: 0; }
.fd-rij.is-nu { background: var(--c-sunflower); --c-moss: var(--c-ink); --c-muted: var(--c-ink); }
.fd-rij.is-hoog { border-left-color: var(--c-sunflower); }
.fd-id { font-weight: 900; font-size: 20px; color: var(--c-forest); }
.fd-soort { font-size: 15px; color: var(--c-moss); font-weight: 700; }
.fd-score { font-size: 16px; text-align: right; white-space: nowrap; }
.fd-score b { font-size: 22px; }
@container dia (max-width: 700px) {
  .fd { grid-template-columns: 1fr; width: 100%; }
  .fd-plaat { width: 100%; max-width: 440px; }
  .fd-plaat > .fd-doos:nth-child(3) { left: 295px !important; }
  .fd-soort { font-size: 16px; }
  .fd-rij { grid-template-columns: 26px 1fr 96px 90px; }
}
</style>
