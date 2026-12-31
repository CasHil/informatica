<script setup lang="ts">
/**
 * Hoe lang duurt het om een wachtwoord te raden door alles te proberen (brute force)? De leerling
 * kiest de lengte, de soorten tekens en hoe snel er geprobeerd kan worden. Het aantal mogelijkheden
 * is (aantal soorten tekens) tot de macht (lengte); de tijd is dat aantal gedeeld door het aantal
 * pogingen per seconde. Alles wordt berekend; onder het beeld staat een tabel voor andere lengtes.
 * Interactief, zonder klikken.
 *
 *   <Gokken />   <Gokken :lengte="10" tekens="letters" />
 */
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{ lengte?: number; tekens?: string; tempo?: string }>(), { lengte: 8, tekens: 'klein', tempo: 'snel' })

const TEKENS = [
  { id: 'cijfers', naam: 'Alleen cijfers', n: 10, voorbeeld: '0 t/m 9' },
  { id: 'klein', naam: 'Kleine letters', n: 26, voorbeeld: 'a t/m z' },
  { id: 'letters', naam: 'Kleine en hoofdletters', n: 52, voorbeeld: 'a t/m z en A t/m Z' },
  { id: 'letcijfers', naam: 'Letters en cijfers', n: 62, voorbeeld: 'a-z, A-Z, 0-9' },
  { id: 'alles', naam: 'Ook leestekens', n: 94, voorbeeld: 'letters, cijfers en tekens als ! en #' },
]
const TEMPOS = [
  { id: 'online', naam: 'Inloggen op een website', per: 10, uitleg: 'De website laat maar ongeveer 10 pogingen per seconde toe.' },
  { id: 'langzaam', naam: 'Gestolen database, trage hash', per: 10_000, uitleg: 'De aanvaller heeft de hashes en probeert op zijn eigen computer, tegen een hash die bewust traag is (zoals bcrypt).' },
  { id: 'snel', naam: 'Gestolen database, snelle hash', per: 10_000_000_000, uitleg: 'De aanvaller heeft de hashes, en een snelle hash als SHA-256 laat een videokaart 10 miljard pogingen per seconde doen.' },
]
const lengte = ref(props.lengte)
const tekens = ref(props.tekens)
const tempo = ref(props.tempo)
const set = computed(() => TEKENS.find((t) => t.id === tekens.value) ?? TEKENS[1])
const snelheid = computed(() => TEMPOS.find((t) => t.id === tempo.value) ?? TEMPOS[2])

const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'
const sup = (n: number) => String(n).split('').map((c) => SUP[+c]).join('')
const groot = (x: number) => {
  if (x < 1e9) return Math.round(x).toLocaleString('nl-NL')
  const e = Math.floor(Math.log10(x))
  return `${(x / 10 ** e).toLocaleString('nl-NL', { maximumFractionDigits: 1 })} × 10${sup(e)}`
}
const tijd = (s: number) => {
  if (s < 1) return 'minder dan een seconde'
  if (s < 60) return `${Math.round(s)} seconden`
  if (s < 3600) return `${Math.round(s / 60)} minuten`
  if (s < 86400) return `${Math.round(s / 3600)} uur`
  if (s < 365.25 * 86400) return `${Math.round(s / 86400)} dagen`
  const j = s / (365.25 * 86400)
  return j < 1e6 ? `${Math.round(j).toLocaleString('nl-NL')} jaar` : `${groot(j)} jaar`
}
const mogelijkheden = (l: number) => set.value.n ** l
const seconden = (l: number) => mogelijkheden(l) / snelheid.value.per
const oordeel = (s: number) => (s < 86400 ? 'zwak' : s < 365.25 * 86400 * 100 ? 'matig' : 'sterk')
const oordeelNu = computed(() => oordeel(seconden(lengte.value)))
const LENGTES = [4, 6, 8, 10, 12, 14, 16, 20]
const rijen = computed(() => LENGTES.map((l) => ({ l, aantal: groot(mogelijkheden(l)), tijd: tijd(seconden(l)), oordeel: oordeel(seconden(l)) })))
const zin = computed(() => {
  const l = lengte.value, n = set.value.n
  const o = oordeelNu.value
  const eind = o === 'zwak' ? 'Dat is zo snel dat dit wachtwoord geen bescherming biedt.' : o === 'matig' ? 'Dat is niet meteen te raden, maar met snellere computers of meer tijd lukt het wel.' : 'Zoveel tijd heeft niemand: dit wachtwoord is in de praktijk niet te raden door alles te proberen.'
  return `Elke plek in het wachtwoord kan ${n} waarden hebben, en er zijn ${l} plekken: ${n} keer zichzelf vermenigvuldigd, ${l} keer, geeft ${groot(mogelijkheden(l))} mogelijkheden. Bij ${groot(snelheid.value.per)} pogingen per seconde duurt alles proberen ${tijd(seconden(l))}; gemiddeld is het wachtwoord na de helft gevonden. ${eind}`
})
</script>

<template>
  <div class="gk">
    <div class="gk-bedien">
      <label class="gk-schuif">Lengte van het wachtwoord: <b>{{ lengte }} {{ lengte === 1 ? 'teken' : 'tekens' }}</b>
        <input v-model.number="lengte" type="range" min="1" max="20" aria-label="Lengte van het wachtwoord">
      </label>
      <div class="gk-keuze" role="group" aria-label="Soorten tekens">
        <div class="gk-kopje">Welke tekens kunnen erin zitten?</div>
        <button v-for="t in TEKENS" :key="t.id" type="button" :class="{ 'is-aan': t.id === tekens }" :aria-pressed="t.id === tekens" :title="t.voorbeeld" @click="tekens = t.id">{{ t.naam }} <small>({{ t.n }})</small></button>
      </div>
      <div class="gk-keuze" role="group" aria-label="Hoe snel er geprobeerd wordt">
        <div class="gk-kopje">Hoe snel probeert de aanvaller?</div>
        <button v-for="t in TEMPOS" :key="t.id" type="button" :class="{ 'is-aan': t.id === tempo }" :aria-pressed="t.id === tempo" @click="tempo = t.id">{{ t.naam }}</button>
        <p class="gk-uitleg">{{ snelheid.uitleg }}</p>
      </div>
    </div>
    <div class="gk-uit" :class="`is-${oordeelNu}`">
      <div><small>Mogelijkheden</small><b>{{ groot(mogelijkheden(lengte)) }}</b></div>
      <div><small>Alles proberen duurt</small><b>{{ tijd(seconden(lengte)) }}</b></div>
      <div><small>Oordeel</small><b>{{ oordeelNu }}</b></div>
    </div>
    <p class="gk-tekst" aria-live="polite">{{ zin }}</p>
    <table class="gk-tabel">
      <thead><tr><th>Lengte</th><th>Mogelijkheden</th><th>Alles proberen duurt</th></tr></thead>
      <tbody>
        <tr v-for="r in rijen" :key="r.l" :class="[`is-${r.oordeel}`, { 'is-nu': r.l === lengte }]"><td>{{ r.l }}</td><td>{{ r.aantal }}</td><td>{{ r.tijd }}</td></tr>
      </tbody>
    </table>
    <p class="gk-noot">Zwak: minder dan een dag. Matig: minder dan 100 jaar. Sterk: meer dan 100 jaar. Voor dezelfde tekens en dezelfde snelheid.</p>
  </div>
</template>

<style scoped>
.gk { width: 100%; max-width: 880px; }
.gk-bedien { display: flex; flex-direction: column; gap: 10px; }
.gk-schuif { font-weight: 700; font-size: 16px; display: flex; flex-direction: column; gap: 3px; }
.gk-schuif input { width: 100%; }
.gk-keuze { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
.gk-kopje { font-weight: 800; font-size: 14px; width: 100%; }
.gk-keuze button { font: inherit; font-weight: 700; font-size: 14px; padding: 4px 12px; border-radius: 999px; border: 2px solid var(--c-ink); background: #ffffff; color: var(--c-ink); cursor: pointer; }
.gk-keuze button.is-aan { background: var(--c-ink); color: var(--c-cream); }
.gk-keuze button small { opacity: 0.7; }
.gk-uitleg { margin: 2px 0 0; font-size: 14px; opacity: 0.85; width: 100%; }
.gk-uit { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 12px 0 6px; padding: 10px 12px; border-radius: 12px; }
.gk-uit div { display: flex; flex-direction: column; min-width: 0; }
.gk-uit small { font-size: 13px; opacity: 0.75; }
.gk-uit b { font-size: 21px; line-height: 1.2; overflow-wrap: anywhere; }
.is-zwak { background: rgb(214 40 40 / 0.15); }
.is-matig { background: color-mix(in srgb, var(--c-sunflower) 30%, transparent); }
.is-sterk { background: rgb(74 72 128 / 0.22); }
.gk-tekst { margin: 6px 0 8px; font-size: 18px; line-height: 1.4; }
.gk-tabel { width: 100%; border-collapse: collapse; font-size: 15px; }
.gk-tabel th { text-align: left; padding: 4px 8px; border-bottom: 2px solid var(--c-ink); font-size: 13px; }
.gk-tabel td { padding: 4px 8px; border-bottom: 1px solid color-mix(in srgb, var(--c-ink) 12%, transparent); }
.gk-tabel tr.is-nu td { font-weight: 800; box-shadow: inset 0 2px 0 var(--c-ink), inset 0 -2px 0 var(--c-ink); }
.gk-noot { margin: 6px 0 0; font-size: 13px; opacity: 0.7; }
@media (max-width: 640px) { .gk-uit { grid-template-columns: 1fr; } .gk-tekst { font-size: 16px; } }
@container dia (max-width: 700px) {
  .gk-schuif { font-size: 18px; }
  .gk-schuif input { height: 36px; }
  .gk-kopje { font-size: 16px; }
  .gk-keuze button { min-height: 36px; font-size: 16px; padding: 4px 14px; }
  .gk-uitleg, .gk-keuze button small { font-size: 16px; }
  .gk-uit small { font-size: 16px; }
  .gk-uit { grid-template-columns: 1fr; }
  .gk-tekst { font-size: 18px; }
  .gk-tabel { font-size: 16px; }
  .gk-tabel th { font-size: 16px; }
  .gk-noot { font-size: 16px; }
}
</style>
