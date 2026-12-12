<script setup lang="ts">
/**
 * De geheugentrap: register, cache, werkgeheugen, SSD en netwerk als een trap van vijf treden.
 * Hoe lager de tree, hoe groter en hoe trager. Stap 1 tot en met 5 laat een tree zien met zijn
 * grootte en toegangstijd, stap 6 schaalt alle tijden zo dat een registertoegang 1 seconde duurt,
 * stap 7 tekent die geschaalde tijden op één lineaire schaal. Het beeld hangt alleen af van het
 * kliknummer. De getallen zijn typische ordegroottes van een gewone computer.
 *
 *   <GeheugenTrap />        zet `clicks: 7` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const STAPPEN = 7
const stap = computed(() => Math.min(STAPPEN, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

/** Toegangstijd in nanoseconden (1 ns is een miljardste seconde). */
const TREDEN = [
  { naam: 'Register', ns: 1, groot: 'ongeveer 1 kB', waar: 'in de processor zelf', zin: 'Het register zit in de processor. De processor rekent met wat hier staat, dus dit is het snelst. Er past bijna niets in.' },
  { naam: 'Cache', ns: 4, groot: 'ongeveer 32 MB', waar: 'op of vlak naast de processor', zin: 'De cache onthoudt kopieën van wat de processor net gebruikte. Hij is bijna even snel als een register, maar past er veel meer in.' },
  { naam: 'Werkgeheugen (RAM)', ns: 100, groot: 'ongeveer 16 GB', waar: 'op een los plankje in de computer', zin: 'Het werkgeheugen houdt de programma’s vast die nu draaien. Het is groot, maar de processor moet ver wachten op een antwoord.' },
  { naam: 'SSD', ns: 100_000, groot: 'ongeveer 1 TB', waar: 'opslag voor bestanden', zin: 'De SSD bewaart je bestanden, ook als de stroom uit is. Er past veel op, maar elke toegang duurt echt lang vergeleken met het werkgeheugen.' },
  { naam: 'Netwerk', ns: 20_000_000, groot: 'bijna onbeperkt', waar: 'een computer ver weg', zin: 'Gegevens van een server in een ander land moeten over kabels reizen. Dat duurt het langst van alles.' },
]

const fmtGetal = (x: number) => new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 1 }).format(x)
/** Een tijd in nanoseconden, in de eenheid die past. */
function tijd(ns: number): string {
  if (ns < 1000) return `${fmtGetal(ns)} ns`
  if (ns < 1_000_000) return `${fmtGetal(ns / 1000)} µs`
  return `${fmtGetal(ns / 1_000_000)} ms`
}
/** Een tijd in seconden, in de eenheid die past. */
function duur(s: number): string {
  if (s < 60) return `${fmtGetal(s)} ${s === 1 ? 'seconde' : 'seconden'}`
  if (s < 3600) return `${fmtGetal(s / 60)} minuten`
  if (s < 86400) return `${fmtGetal(s / 3600)} uur`
  if (s < 86400 * 60) return `${fmtGetal(s / 86400)} dagen`
  return `${fmtGetal(s / (86400 * 30.44))} maanden`
}
/** Geschaald: een register (1 ns) wordt 1 seconde, dus 1 ns wordt 1 s. */
const geschaald = TREDEN.map((t) => ({ ...t, s: t.ns / TREDEN[0].ns }))
const MAX = geschaald[geschaald.length - 1].s

const zichtbaar = computed(() => (stap.value >= 1 && stap.value <= 5 ? stap.value : stap.value >= 6 ? 5 : 0))
const actief = computed(() => (stap.value >= 1 && stap.value <= 5 ? stap.value - 1 : -1))
const breedte = (s: number) => `${Math.max(0.4, (s / MAX) * 100)}%`

const tekst = computed(() => {
  const s = stap.value
  if (s === 0) return 'De processor haalt gegevens uit vijf soorten geheugen. Ze staan hier als een trap: boven staat wat het snelst is, onder wat het meeste kan bewaren. Klik om de treden één voor één te bekijken.'
  if (s <= 5) {
    const t = TREDEN[s - 1]
    return `${t.zin} Toegangstijd: ${tijd(t.ns)}.`
  }
  if (s === 6) {
    const net = geschaald[4]
    return `Nanoseconden zeggen weinig. Stel dat een registertoegang 1 seconde duurt. Dan duurt een toegang tot de SSD ${duur(geschaald[3].s)} en een toegang via het netwerk ${duur(net.s)}.`
  }
  return `Op één lijn: de balk van het netwerk is ${fmtGetal(MAX / geschaald[3].s)} keer zo lang als die van de SSD, en de balken van register, cache en werkgeheugen zijn niet eens te zien.`
})
</script>

<template>
  <div class="gt">
    <div class="gt-trap">
      <div
        v-for="(t, i) in TREDEN" :key="t.naam"
        class="gt-tree" :class="{ 'is-actief': actief === i, 'is-uit': i >= zichtbaar && stap > 0 }"
        :style="{ marginLeft: `${i * 28}px`, '--i': i }"
      >
        <b class="gt-naam">{{ t.naam }}</b>
        <template v-if="stap >= 6">
          <span class="gt-balk" aria-hidden="true"><i :style="{ width: stap === 7 ? breedte(geschaald[i].s) : '0%' }" /></span>
          <span class="gt-getal">{{ duur(geschaald[i].s) }}</span>
        </template>
        <template v-else-if="i < zichtbaar">
          <span class="gt-groot">{{ t.groot }}</span>
          <span class="gt-getal">{{ tijd(t.ns) }}</span>
        </template>
        <span v-else class="gt-waar">{{ i === 0 ? 'snelst, kleinst' : i === 4 ? 'traagst, grootst' : '' }}</span>
      </div>
    </div>
    <div class="gt-as">
      <span>kleiner en sneller</span>
      <span class="gt-pijl" aria-hidden="true">↓</span>
      <span>groter en trager</span>
    </div>
    <p class="gt-tekst">{{ tekst }}</p>
  </div>
</template>

<style scoped>
.gt { width: 848px; max-width: 100%; margin-top: 4px; }
.gt-trap { display: flex; flex-direction: column; gap: 8px; }
.gt-tree { display: grid; grid-template-columns: 250px 1fr 150px; align-items: center; gap: 10px; background: var(--c-sage); color: var(--c-ink); border-radius: var(--r-sm); padding: 10px 14px; min-height: 28px; transition: opacity 0.3s ease, box-shadow 0.3s ease; }
.gt-tree.is-actief { background: var(--c-sunflower); box-shadow: 0 0 0 4px var(--c-forest); }
.gt-tree.is-uit { opacity: 0.45; }
.gt-naam { font-size: 20px; }
.gt-groot { font-size: 18px; }
.gt-waar { font-size: 16px; opacity: 0.8; grid-column: 2 / 4; }
.gt-getal { font-size: 20px; font-weight: 700; text-align: right; }
.gt-balk { display: block; height: 18px; background: rgb(31 29 82 / 0.12); border-radius: 9px; overflow: hidden; }
.gt-balk i { display: block; height: 100%; background: var(--c-forest); border-radius: 9px; transition: width 0.7s ease; }
.gt-as { display: flex; gap: 10px; align-items: center; margin-top: 6px; font-size: 16px; color: var(--c-moss); }
.gt-pijl { font-size: 20px; }
.gt-tekst { margin: 10px 0 0; font-size: 20px; line-height: 1.4; min-height: 4.2em; }
@media (prefers-reduced-motion: reduce) { .gt-tree, .gt-balk i { transition: none; } }
@container dia (max-width: 700px) {
  .gt-tree { grid-template-columns: 1fr auto; margin-left: calc(var(--i) * 10px) !important; row-gap: 2px; }
  .gt-naam { grid-column: 1; }
  .gt-getal { grid-column: 2; grid-row: 1; }
  .gt-groot, .gt-balk, .gt-waar { grid-column: 1 / 3; grid-row: 2; }
  .gt-waar:empty { display: none; }
  .gt-as { flex-wrap: wrap; }
}
</style>
