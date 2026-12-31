<script setup lang="ts">
/**
 * Een verwarringsmatrix (confusion matrix) die zich vult. Twaalf testmails die het spamfilter
 * nog nooit zag: per mail staat vast wat hij echt is en wat het filter zei. Elke klik
 * beoordeelt één mail en telt hem in een van de vier vakjes. Daaronder staan de score (goed
 * van het totaal), de valse alarmen en de gemiste spammails, berekend uit de tellingen.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <VerwarringsTabel />        zet `clicks: 12` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()

interface Mail { onderwerp: string; spam: boolean; zegtSpam: boolean }
const MAILS: Mail[] = [
  { onderwerp: 'Huiswerk wiskunde morgen', spam: false, zegtSpam: false },
  { onderwerp: 'Rooster voor volgende week', spam: false, zegtSpam: false },
  { onderwerp: 'Je hebt een prijs gewonnen!!!', spam: true, zegtSpam: true },
  { onderwerp: 'Foto’s van het schoolfeest', spam: false, zegtSpam: false },
  { onderwerp: 'Gratis cadeaubon, klik snel', spam: true, zegtSpam: false },
  { onderwerp: 'Kortingscode van je favoriete webwinkel', spam: false, zegtSpam: true },
  { onderwerp: 'Afspraak tandarts donderdag', spam: false, zegtSpam: false },
  { onderwerp: 'Verdien snel geld thuis', spam: true, zegtSpam: true },
  { onderwerp: 'Bedankt voor je hulp', spam: false, zegtSpam: false },
  { onderwerp: 'Vraag over de groepsopdracht', spam: false, zegtSpam: false },
  { onderwerp: 'Uw account wordt geblokkeerd, log in', spam: true, zegtSpam: false },
  { onderwerp: 'Zin om zaterdag te voetballen?', spam: false, zegtSpam: false },
]
const STAPPEN = MAILS.length
const stap = computed(() => Math.min(STAPPEN, Math.max(0, $clicks.value ?? 0)))
const klaar = computed(() => MAILS.slice(0, stap.value))
const huidig = computed(() => (stap.value > 0 ? MAILS[stap.value - 1] : null))

const vak = (m: Mail) => (m.spam ? (m.zegtSpam ? 'TP' : 'FN') : (m.zegtSpam ? 'FP' : 'TN'))
const tel = computed(() => {
  const t = { TP: 0, FN: 0, FP: 0, TN: 0 }
  for (const m of klaar.value) t[vak(m)]++
  return t
})
const goed = computed(() => tel.value.TP + tel.value.TN)
const proc = computed(() => (stap.value ? Math.round((goed.value / stap.value) * 100) : 0))
const echteSpam = computed(() => tel.value.TP + tel.value.FN)

const VAKTEKST: Record<string, string> = {
  TP: 'spam gevangen',
  FN: 'spam gemist',
  FP: 'valse alarm',
  TN: 'goede mail doorgelaten',
}
const tekst = computed(() => {
  const m = huidig.value
  if (!m) return `Een spamfilter krijgt ${MAILS.length} mails die hij nog nooit zag. Wij weten bij elke mail of het spam is, en kijken of het filter dat ook zegt. Elk antwoord komt in een van vier vakjes van de tabel.`
  const v = vak(m)
  const echt = m.spam ? 'spam' : 'geen spam'
  const zegt = m.zegtSpam ? 'spam' : 'geen spam'
  const gevolg: Record<string, string> = {
    TP: 'Goed gedaan: een spammail is tegengehouden.',
    TN: 'Goed gedaan: een gewone mail komt gewoon aan.',
    FP: 'Een vals alarm: een mail die je wilde lezen, belandt bij de spam.',
    FN: 'Een gemiste spammail: die komt gewoon in je inbox terecht.',
  }
  let uit = `Mail ${stap.value}, „${m.onderwerp}”, is ${echt}. Het filter zegt ${zegt}. ${gevolg[v]}`
  if (stap.value === STAPPEN) {
    uit += ` Eindscore: ${goed.value} van ${STAPPEN} goed, ${proc.value}%. Maar van de ${echteSpam.value} spammails zijn er ${tel.value.FN} gemist, en dat zie je aan één percentage niet.`
  }
  return uit
})
const html = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;')
</script>

<template>
  <div class="vt">
    <div class="vt-rij">
      <div class="vt-mails" aria-label="De testmails">
        <div
          v-for="(m, i) in MAILS" :key="i" class="vt-mail"
          :class="{ 'is-klaar': i < stap, 'is-nu': i === stap - 1 }"
        >
          <span class="vt-nr">{{ i + 1 }}</span>
          <span class="vt-ond">{{ m.onderwerp }}</span>
          <span v-if="i < stap" class="vt-chip" :class="vak(m)">{{ vak(m) === 'TP' || vak(m) === 'TN' ? 'goed' : 'fout' }}</span>
        </div>
      </div>
      <div class="vt-tabelkolom">
        <table class="vt-tabel">
          <thead>
            <tr><th></th><th colspan="2" class="vt-kop">Het filter zegt</th></tr>
            <tr><th></th><th>spam</th><th>geen spam</th></tr>
          </thead>
          <tbody>
            <tr>
              <th class="vt-rijkop">Echt spam</th>
              <td class="vt-vak TP" :class="{ 'is-nu': huidig && vak(huidig) === 'TP' }"><b>{{ tel.TP }}</b><span>{{ VAKTEKST.TP }}</span></td>
              <td class="vt-vak FN" :class="{ 'is-nu': huidig && vak(huidig) === 'FN' }"><b>{{ tel.FN }}</b><span>{{ VAKTEKST.FN }}</span></td>
            </tr>
            <tr>
              <th class="vt-rijkop">Echt geen spam</th>
              <td class="vt-vak FP" :class="{ 'is-nu': huidig && vak(huidig) === 'FP' }"><b>{{ tel.FP }}</b><span>{{ VAKTEKST.FP }}</span></td>
              <td class="vt-vak TN" :class="{ 'is-nu': huidig && vak(huidig) === 'TN' }"><b>{{ tel.TN }}</b><span>{{ VAKTEKST.TN }}</span></td>
            </tr>
          </tbody>
        </table>
        <dl class="vt-cijfers">
          <div><dt>Goed</dt><dd>{{ stap ? `${goed} van ${stap} (${proc}%)` : 'nog niets' }}</dd></div>
          <div><dt>Valse alarmen</dt><dd>{{ tel.FP }}</dd></div>
          <div><dt>Gemiste spam</dt><dd>{{ tel.FN }}</dd></div>
        </dl>
      </div>
    </div>
    <p class="vt-tekst" v-html="html(tekst)" />
  </div>
</template>

<style scoped>
.vt { width: 100%; max-width: 880px; margin: 0 auto; font-family: var(--f-sans, system-ui, sans-serif); color: var(--c-ink); }
.vt-rij { display: flex; gap: 22px; flex-wrap: wrap; align-items: flex-start; }
.vt-mails { flex: 1 1 280px; display: flex; flex-direction: column; gap: 3px; }
.vt-mail { display: flex; align-items: center; gap: 8px; padding: 3px 8px; border-radius: 6px; font-size: 14px; border: 1px solid color-mix(in srgb, var(--c-ink) 12%, transparent); transition: background-color 0.25s ease; }
.vt-mail:not(.is-klaar):not(.is-nu) { color: var(--c-muted); border: 1px dashed var(--c-muted); }
.vt-mail.is-nu { background: color-mix(in srgb, var(--c-sunflower) 35%, transparent); border-color: var(--c-sunflower); }
.vt-nr { font-weight: 800; width: 1.4em; text-align: right; }
.vt-ond { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.vt-chip { font-size: 12px; font-weight: 800; padding: 0 6px; border-radius: 8px; color: #fff; }
.vt-chip.TP, .vt-chip.TN { background: var(--c-moss); }
.vt-chip.FP, .vt-chip.FN { background: #b3261e; }
.vt-tabelkolom { flex: 1 1 340px; }
.vt-tabel { border-collapse: separate; border-spacing: 6px; width: 100%; table-layout: fixed; font-size: 14px; }
.vt-tabel th { font-weight: 700; font-size: 13px; text-align: center; }
.vt-kop { font-size: 14px; }
.vt-rijkop { text-align: right; width: 22%; }
.vt-vak { border-radius: 10px; text-align: center; padding: 10px 6px; transition: box-shadow 0.25s ease; }
.vt-vak b { display: block; font-size: 34px; line-height: 1; font-variant-numeric: tabular-nums; }
.vt-vak span { display: block; font-size: 12px; margin-top: 4px; }
.vt-vak.TP, .vt-vak.TN { background: var(--c-sage); }
.vt-vak.FP, .vt-vak.FN { background: #f1c9c5; }
.vt-vak.is-nu { box-shadow: 0 0 0 3px #fffdf6, 0 0 0 5px #d62828; }
.vt-cijfers { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 10px 0 0; }
.vt-cijfers div { background: color-mix(in srgb, var(--c-ink) 5%, transparent); border-radius: 8px; padding: 6px 8px; }
.vt-cijfers dt { font-size: 12px; color: var(--c-muted); }
.vt-cijfers dd { margin: 0; font-weight: 800; font-size: 16px; }
.vt-tekst { margin: 14px 0 0; font-size: 17px; line-height: 1.45; min-height: 4.4em; }
@media (prefers-reduced-motion: reduce) { .vt-mail, .vt-vak { transition: none; } }
@container dia (max-width: 700px) {
  .vt-rij { flex-direction: column; gap: 12px; }
  .vt-mails, .vt-tabelkolom { flex: none; width: 100%; }
  .vt-mail { font-size: 16px; }
  .vt-chip { font-size: 16px; }
  .vt-tabel { font-size: 16px; }
  .vt-tabel th, .vt-kop { font-size: 16px; }
  .vt-vak span { font-size: 16px; }
  .vt-cijfers dt { font-size: 16px; }
  .vt-cijfers dd { font-size: 18px; }
  .vt-tekst { font-size: 18px; }
}
</style>
