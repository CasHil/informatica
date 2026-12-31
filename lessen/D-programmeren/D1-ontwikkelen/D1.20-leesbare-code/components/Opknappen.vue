<script setup lang="ts">
/**
 * Eén programma wordt in vijf stappen leesbaar, zonder dat de uitvoer verandert.
 * Links de code, met geel wat in deze stap is veranderd. Rechts de regel van de stap
 * en de controle: dezelfde invoer geeft dezelfde uitvoer.
 * Het beeld hangt alleen af van het kliknummer.
 *
 * Standen:
 *   0  het onleesbare programma
 *   1  de variabelen hebben een naam die zegt wat erin zit
 *   2  de functie heeft een naam die zegt wat hij doet
 *   3  de getallen met een betekenis zijn constanten, bovenaan
 *   4  commentaar: wat de functie doet, en één keer waarom
 *   5  vaste opbouw: constanten, functies, hoofdprogramma, met witregels
 *
 *   <Opknappen :vast="0" />     alleen de code van stand 0, zonder uitleg ernaast
 *   <Opknappen />               clicks: 2   (stand 0, 1, 2)
 *   <Opknappen :start="2" />    clicks: 1   (stand 2, 3)
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ start?: number; vast?: number }>(), { start: 0 })
const { $clicks } = useSlideContext()
const stand = computed(() =>
  props.vast !== undefined ? props.vast : Math.min(5, Math.max(0, props.start + ($clicks.value ?? 0))))

// «…» markeert wat in deze stand nieuw is. Het deel (c, f of h) is alleen in stand 5 zichtbaar.
type Regel = [string, string?]
const standen: Regel[][] = [
  [
    ['def f(a, b):'],
    ['    c = a * b'],
    ['    if a >= 10:'],
    ['        c = c - 15'],
    ['    return c'],
    ['x = int(input("Aantal: "))'],
    ['y = f(x, 12.5)'],
    ['print(y)'],
  ],
  [
    ['def f(«aantal», «prijs»):'],
    ['    «totaal» = «aantal» * «prijs»'],
    ['    if «aantal» >= 10:'],
    ['        «totaal» = «totaal» - 15'],
    ['    return «totaal»'],
    ['«aantal» = int(input("Aantal: "))'],
    ['«bedrag» = f(«aantal», 12.5)'],
    ['print(«bedrag»)'],
  ],
  [
    ['def «bereken_totaal»(aantal, prijs):'],
    ['    totaal = aantal * prijs'],
    ['    if aantal >= 10:'],
    ['        totaal = totaal - 15'],
    ['    return totaal'],
    ['aantal = int(input("Aantal: "))'],
    ['bedrag = «bereken_totaal»(aantal, 12.5)'],
    ['print(bedrag)'],
  ],
  [
    ['«PRIJS_PER_KAARTJE = 12.50»'],
    ['«GROEP_VANAF = 10»'],
    ['«GROEPSKORTING = 15»'],
    ['def bereken_totaal(aantal, prijs):'],
    ['    totaal = aantal * prijs'],
    ['    if aantal >= «GROEP_VANAF»:'],
    ['        totaal = totaal - «GROEPSKORTING»'],
    ['    return totaal'],
    ['aantal = int(input("Aantal: "))'],
    ['bedrag = bereken_totaal(aantal, «PRIJS_PER_KAARTJE»)'],
    ['print(bedrag)'],
  ],
  [
    ['PRIJS_PER_KAARTJE = 12.50'],
    ['GROEP_VANAF = 10'],
    ['GROEPSKORTING = 15'],
    ['«# Geeft terug wat een bestelling kost, in euro\'s.»'],
    ['def bereken_totaal(aantal, prijs):'],
    ['    totaal = aantal * prijs'],
    ['    if aantal >= GROEP_VANAF:'],
    ['        «# één korting per groep, niet per kaartje»'],
    ['        totaal = totaal - GROEPSKORTING'],
    ['    return totaal'],
    ['aantal = int(input("Aantal: "))'],
    ['bedrag = bereken_totaal(aantal, PRIJS_PER_KAARTJE)'],
    ['print(bedrag)'],
  ],
  [
    ['PRIJS_PER_KAARTJE = 12.50', 'c'],
    ['GROEP_VANAF = 10', 'c'],
    ['GROEPSKORTING = 15', 'c'],
    [''],
    ['# Geeft terug wat een bestelling kost, in euro\'s.', 'f'],
    ['def bereken_totaal(aantal, prijs):', 'f'],
    ['    totaal = aantal * prijs', 'f'],
    ['    if aantal >= GROEP_VANAF:', 'f'],
    ['        # één korting per groep, niet per kaartje', 'f'],
    ['        totaal = totaal - GROEPSKORTING', 'f'],
    ['    return totaal', 'f'],
    [''],
    ['aantal = int(input("Aantal: "))', 'h'],
    ['bedrag = bereken_totaal(aantal, PRIJS_PER_KAARTJE)', 'h'],
    ['print(bedrag)', 'h'],
  ],
]
const regels = computed(() => standen[stand.value])
const metDelen = computed(() => stand.value === 5 && props.vast === undefined)

function stukken(tekst: string) {
  return tekst.split(/[«»]/).map((t, i) => ({ t, nieuw: i % 2 === 1 }))
}
function isCommentaar(tekst: string) {
  return tekst.replace(/[«»]/g, '').trim().startsWith('#')
}

const uitleg = computed(() => [
  { kop: 'Wat doet dit?', tekst: 'De computer snapt het. Jij ook?' },
  { kop: 'Variabelen', tekst: 'De naam zegt wat er in het vakje zit.' },
  { kop: 'Functies', tekst: 'De naam zegt wat de functie doet. Begin met een werkwoord.' },
  { kop: 'Constanten', tekst: 'Een getal met een betekenis krijgt een naam in hoofdletters, bovenaan.' },
  { kop: 'Commentaar', tekst: 'Zegt wat een functie doet, of waarom iets zo moet. Niet wat er al staat.' },
  { kop: 'Opbouw', tekst: 'Altijd dezelfde volgorde, met een witregel ertussen.' },
][stand.value])
const delen = [
  { id: 'c', naam: 'constanten' },
  { id: 'f', naam: 'functies' },
  { id: 'h', naam: 'hoofdprogramma' },
]
</script>

<template>
  <div class="ok" :class="{ 'is-kaal': vast !== undefined }">
    <div class="ok-code" :class="`is-stand-${stand}`">
      <div
        v-for="(r, i) in regels"
        :key="`${stand}-${i}`"
        class="ok-regel"
        :class="[{ 'is-commentaar': isCommentaar(r[0]) }, metDelen && r[1] ? `is-deel-${r[1]}` : '']"
      >
        <span class="ok-nr">{{ i + 1 }}</span>
        <span class="ok-tekst"><template v-for="(s, j) in stukken(r[0])" :key="j"><mark v-if="s.nieuw">{{ s.t }}</mark><template v-else>{{ s.t }}</template></template>&nbsp;</span>
      </div>
    </div>
    <div v-if="vast === undefined" class="ok-zij">
      <div class="ok-kop">{{ uitleg.kop }}</div>
      <p class="ok-uitleg">{{ uitleg.tekst }}</p>
      <ul v-if="stand === 5" class="ok-delen">
        <li v-for="d in delen" :key="d.id" :class="`is-deel-${d.id}`">{{ d.naam }}</li>
      </ul>
      <div class="ok-test">
        <span class="ok-test-kop">Invoer 12</span>
        <span class="ok-test-uit">135.0</span>
        <span class="ok-test-bij">{{ stand === 0 ? 'de uitvoer nu' : 'nog steeds dezelfde uitvoer' }}</span>
      </div>
    </div>
  </div>
</template>

<style>
.ok {
  display: grid;
  grid-template-columns: minmax(0, 2.3fr) minmax(0, 1fr);
  gap: 28px;
  align-items: start;
  margin-top: 4px;
}
.ok.is-kaal { grid-template-columns: minmax(0, 1fr); max-width: 760px; }
.ok-code {
  font-family: var(--f-mono);
  font-size: 17px;
  line-height: 1.42;
  overflow: hidden;
  background: var(--c-track);
  border-radius: var(--r-sm);
  padding: 10px 0;
}
.ok.is-kaal .ok-code { font-size: 23px; }
.ok.is-kaal .ok-code.is-stand-5 { font-size: 18px; line-height: 1.38; }
.ok-regel { display: flex; white-space: pre; border-left: 6px solid transparent; }
.ok-nr { width: 2.1em; text-align: right; padding-right: 0.7em; color: var(--c-forest); flex: none; }
.ok-regel.is-commentaar .ok-tekst { color: var(--c-moss); }
.slidev-layout .ok-code mark {
  background: var(--c-sunflower);
  color: var(--c-ink);
  border-radius: 3px;
  padding: 0 1px;
  font-weight: 700;
}
.ok-regel.is-deel-c { border-left-color: var(--c-sunflower); }
.ok-regel.is-deel-f { border-left-color: var(--c-moss); }
.ok-regel.is-deel-h { border-left-color: var(--c-forest); }
.ok-kop { font-size: 28px; font-weight: 900; color: var(--c-forest); line-height: 1.1; }
.slidev-layout p.ok-uitleg { font-size: 21px; line-height: 1.3; margin: 10px 0 0; }
.slidev-layout ul.ok-delen { margin: 14px 0 0; padding: 0; }
.slidev-layout ul.ok-delen > li {
  padding: 2px 0 2px 12px;
  margin: 0 0 6px;
  font-size: 20px;
  font-weight: 700;
  border-left: 6px solid transparent;
}
.slidev-layout ul.ok-delen > li::before { content: none; display: none; }
.slidev-layout ul.ok-delen > li.is-deel-c { border-left-color: var(--c-sunflower); }
.slidev-layout ul.ok-delen > li.is-deel-f { border-left-color: var(--c-moss); }
.slidev-layout ul.ok-delen > li.is-deel-h { border-left-color: var(--c-forest); }
.ok-test {
  display: grid;
  grid-template-columns: auto 1fr;
  column-gap: 12px;
  align-items: baseline;
  margin-top: 22px;
  padding-top: 12px;
  border-top: 2px solid var(--c-sage);
}
.ok-test-kop { font-size: 18px; font-weight: 700; color: var(--c-moss); }
.ok-test-uit { font-family: var(--f-mono); font-size: 24px; font-weight: 700; color: var(--c-ink); }
.ok-test-bij { grid-column: 1 / -1; font-size: 18px; color: var(--c-moss); }
@container dia (max-width: 700px) {
  .ok { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .ok-code, .ok.is-kaal .ok-code, .ok.is-kaal .ok-code.is-stand-5 { overflow-x: auto; font-size: 17px; }
  .ok-nr { font-size: 16px; }
}
</style>
