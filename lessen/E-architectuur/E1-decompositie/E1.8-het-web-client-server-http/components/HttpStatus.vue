<script setup lang="ts">
/**
 * Een HTTP-verzoek en -antwoord als echte tekst, met de statuscode als keuze. De leerling kiest 200,
 * 301, 404 of 500, ziet het verzoek van de browser en het antwoord van de server regel voor regel
 * en leest wat de browser met die code doet. Bij 301 volgt de browser het adres uit `Location` en
 * stuurt hij zelf een tweede verzoek. De lengte van de inhoud (`Content-Length`) wordt berekend uit
 * de tekst. Interactief, zonder klikken.
 *
 *   <HttpStatus />   <HttpStatus start="404" />
 */
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{ start?: string }>(), { start: '200' })
const HOST = 'www.voorbeeld.nl'
const lengte = (s: string) => new TextEncoder().encode(s).length

interface Verzoek { pad: string }
interface Antwoord { code: number; tekst: string; kopregels: string[]; inhoud: string }
interface Gesprek { verzoek: Verzoek; antwoord: Antwoord }
interface Geval { code: string; groep: string; uitleg: string; browser: string; gesprekken: Gesprek[] }

const kop = (type: string, inhoud: string) => [`Content-Type: ${type}`, `Content-Length: ${lengte(inhoud)}`]
const pagina = (titel: string) => `<html><body><h1>${titel}</h1></body></html>`

const GEVALLEN = computed<Geval[]>(() => {
  const rooster = pagina('Rooster')
  const nieuw = pagina('Nieuw rooster')
  const weg = pagina('Pagina niet gevonden')
  const stuk = pagina('Er ging iets mis op de server')
  return [
    { code: '200', groep: '2xx: gelukt', uitleg: 'De server heeft gedaan wat je vroeg. De inhoud van de pagina staat na de kopregels.',
      browser: 'De browser leest de inhoud (hier HTML) en laat de pagina zien. Er gebeurt verder niets.',
      gesprekken: [{ verzoek: { pad: '/rooster.html' }, antwoord: { code: 200, tekst: 'OK', kopregels: kop('text/html', rooster), inhoud: rooster } }] },
    { code: '301', groep: '3xx: doorverwezen', uitleg: 'De pagina staat hier niet meer, maar ergens anders. Het nieuwe adres staat in de kopregel Location.',
      browser: 'De browser doet zelf, zonder dat je iets merkt, een nieuw verzoek naar het adres in Location en laat die pagina zien. In de adresbalk staat daarna het nieuwe adres.',
      gesprekken: [
        { verzoek: { pad: '/oud-rooster.html' }, antwoord: { code: 301, tekst: 'Moved Permanently', kopregels: [`Location: https://${HOST}/rooster.html`, 'Content-Length: 0'], inhoud: '' } },
        { verzoek: { pad: '/rooster.html' }, antwoord: { code: 200, tekst: 'OK', kopregels: kop('text/html', nieuw), inhoud: nieuw } },
      ] },
    { code: '404', groep: '4xx: fout in het verzoek', uitleg: 'De server is er, maar kent de gevraagde pagina niet. Het adres klopt niet, of de pagina is weg.',
      browser: 'De browser laat de inhoud zien die de server meestuurt: meestal een mededeling dat de pagina niet bestaat. Opnieuw proberen met hetzelfde adres helpt niet.',
      gesprekken: [{ verzoek: { pad: '/roostr.html' }, antwoord: { code: 404, tekst: 'Not Found', kopregels: kop('text/html', weg), inhoud: weg } }] },
    { code: '500', groep: '5xx: fout bij de server', uitleg: 'Het verzoek was in orde, maar de server liep zelf vast bij het maken van het antwoord.',
      browser: 'De browser laat de foutpagina zien. Jij kunt er niets aan veranderen: later opnieuw proberen kan werken als de beheerder het heeft hersteld.',
      gesprekken: [{ verzoek: { pad: '/rooster.html' }, antwoord: { code: 500, tekst: 'Internal Server Error', kopregels: kop('text/html', stuk), inhoud: stuk } }] },
  ]
})
const gekozen = ref(props.start)
const geval = computed(() => GEVALLEN.value.find((g) => g.code === gekozen.value) ?? GEVALLEN.value[0])
</script>

<template>
  <div class="hs">
    <div class="hs-knoppen" role="group" aria-label="Kies een statuscode">
      <button v-for="g in GEVALLEN" :key="g.code" type="button" :class="{ 'is-aan': g.code === gekozen, [`is-${g.code[0]}`]: true }" :aria-pressed="g.code === gekozen" @click="gekozen = g.code">
        <b>{{ g.code }}</b><span>{{ g.groep }}</span>
      </button>
    </div>
    <div v-for="(gs, i) in geval.gesprekken" :key="`${geval.code}-${i}`" class="hs-gesprek">
      <div v-if="geval.gesprekken.length > 1" class="hs-nr">{{ i === 0 ? 'Eerste verzoek' : 'Tweede verzoek, door de browser zelf gedaan' }}</div>
      <div class="hs-kolommen">
        <div class="hs-kolom">
          <div class="hs-kopje">Verzoek van de browser</div>
          <pre class="hs-blok"><span class="hs-regel">GET {{ gs.verzoek.pad }} HTTP/1.1</span>
Host: {{ HOST }}
Accept: text/html
</pre>
          <p class="hs-leg"><b>GET</b> is de vraag "geef mij", dan het pad van de pagina, dan de versie van het protocol. Onder die eerste regel staan kopregels met extra informatie.</p>
        </div>
        <div class="hs-kolom">
          <div class="hs-kopje">Antwoord van de server</div>
          <pre class="hs-blok"><span class="hs-status" :class="`is-${gs.antwoord.code.toString()[0]}`">HTTP/1.1 {{ gs.antwoord.code }} {{ gs.antwoord.tekst }}</span>
<template v-for="k in gs.antwoord.kopregels" :key="k">{{ k }}
</template><template v-if="gs.antwoord.inhoud">
{{ gs.antwoord.inhoud }}</template></pre>
          <p class="hs-leg">De eerste regel is de <b>statusregel</b>: de code en wat die betekent. Dan kopregels, een lege regel, en de inhoud.</p>
        </div>
      </div>
    </div>
    <div class="hs-uitleg">
      <p><b>{{ geval.code }}: {{ geval.groep }}.</b> {{ geval.uitleg }}</p>
      <p class="hs-browser"><b>Wat de browser doet:</b> {{ geval.browser }}</p>
    </div>
  </div>
</template>

<style scoped>
.hs { width: 100%; max-width: 880px; }
.hs-knoppen { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
.hs-knoppen button { font: inherit; display: flex; flex-direction: column; align-items: flex-start; gap: 0; padding: 6px 14px; border-radius: 12px; border: 3px solid #1e3a2b; background: #fffdf6; color: #1b1f1c; cursor: pointer; text-align: left; line-height: 1.2; }
.hs-knoppen button b { font-size: 20px; }
.hs-knoppen button span { font-size: 13px; }
.hs-knoppen button.is-aan { background: #1e3a2b; color: #f5efe0; }
.hs-gesprek { margin-bottom: 10px; }
.hs-nr { font-weight: 800; font-size: 14px; margin-bottom: 4px; }
.hs-kolommen { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.hs-kolom { min-width: 0; }
.hs-kopje { font-weight: 800; font-size: 15px; margin-bottom: 4px; }
.hs-blok { margin: 0; padding: 10px 12px; border-radius: 10px; background: #1e3a2b; color: #f5efe0; font: 600 13.5px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; word-break: break-word; min-height: 9em; }
.hs-regel { background: #f2b705; color: #1b1f1c; padding: 0 4px; border-radius: 4px; }
.hs-status { background: #f2b705; color: #1b1f1c; padding: 0 4px; border-radius: 4px; }
.hs-status.is-4, .hs-status.is-5 { background: #f08080; }
.hs-status.is-3 { background: #b8cfb0; }
.hs-leg { margin: 6px 0 0; font-size: 14px; line-height: 1.35; opacity: 0.85; }
.hs-uitleg { padding: 8px 12px; border-radius: 10px; background: rgb(242 183 5 / 0.2); font-size: 18px; line-height: 1.4; }
.hs-uitleg p { margin: 4px 0; }
@media (max-width: 640px) { .hs-kolommen { grid-template-columns: 1fr; } .hs-uitleg { font-size: 16px; } }
</style>
