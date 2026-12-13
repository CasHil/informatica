<script setup lang="ts">
/**
 * Hetzelfde algoritme in drie schrijfwijzen naast elkaar: het stappenplan in woorden, de
 * pseudocode en de flowchart (ISO 5807). Het is het wisselgeld-algoritme van de les. Bij elke
 * klik voert het algoritme één stap uit, en die stap licht in alle drie de vormen tegelijk op.
 * Onder de drie vormen staat een zin die zegt wat er gebeurt.
 * Het beeld hangt alleen af van het kliknummer: terugstappen en direct naar de slide springen
 * geven hetzelfde beeld.
 *
 *   <DrieVormen :bedrag="60" />      zet `clicks:` op het aantal stappen (60 cent: 8)
 *
 * Het aantal stappen is 2 + het aantal keer dat de kassa een munt bekijkt.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  bedrag?: number
  munten?: number[]
  at?: number
}>(), {
  bedrag: 60,
  munten: () => [200, 100, 50, 20, 10, 5],
  at: 1,
})

/** Stap 0 is de invoer; 1 tot en met 4 zijn de stappen van het stappenplan. */
const plan = [
  { stap: 1, tekst: 'Neem de grootste munt.', in: false },
  { stap: 2, tekst: 'Zolang er nog iets terug moet:', in: false },
  { stap: 3, tekst: 'Past de munt? Geef hem en trek hem af.', in: true },
  { stap: 4, tekst: 'Past hij niet? Neem de volgende munt.', in: true },
]

const pseudo = [
  { stap: 0, tekst: 'invoer: bedrag', niveau: 0 },
  { stap: 1, tekst: 'i ← 0', niveau: 0, noot: 'de grootste munt' },
  { stap: 2, tekst: 'ZOLANG bedrag > 0', niveau: 0 },
  { stap: 3, tekst: 'ALS munten[i] ≤ bedrag', niveau: 1 },
  { stap: 3, tekst: 'geef munten[i]', niveau: 2 },
  { stap: 3, tekst: 'bedrag ← bedrag − munten[i]', niveau: 2 },
  { stap: 4, tekst: 'ANDERS', niveau: 1 },
  { stap: 4, tekst: 'i ← i + 1', niveau: 2 },
  { stap: 5, tekst: 'uitvoer: de gegeven munten', niveau: 0 },
]

interface Beeld { stap: number; rest: number; munt: number | null; gegeven: number[]; zeg: string }

function naam(m: number) {
  return m >= 100 ? `${m / 100} euro` : `${m} cent`
}

const beelden = computed<Beeld[]>(() => {
  const m = props.munten
  let rest = props.bedrag
  let i = 0
  const gegeven: number[] = []
  const uit: Beeld[] = [{
    stap: 0, rest, munt: null, gegeven: [],
    zeg: `Invoer: ${rest} cent. Links het stappenplan, in het midden de pseudocode, rechts de flowchart. Het is drie keer hetzelfde algoritme.`,
  }]
  uit.push({
    stap: 1, rest, munt: 0, gegeven: [],
    zeg: `Stap 1: de grootste munt, ${naam(m[0])}. In de pseudocode is dat \`i ← 0\` (index 0 van de lijst), in de flowchart de eerste rechthoek.`,
  })
  let veilig = 0
  while (rest > 0 && i < m.length && veilig++ < 60) {
    if (m[i] <= rest) {
      gegeven.push(m[i])
      const was = rest
      rest -= m[i]
      uit.push({
        stap: 3, rest, munt: i, gegeven: [...gegeven],
        zeg: `Nog ${was} terug. Past ${naam(m[i])}? Ja: geef hem en trek hem af. Nog ${rest} terug.`,
      })
    }
    else {
      const was = i
      i++
      uit.push({
        stap: 4, rest, munt: i < m.length ? i : null, gegeven: [...gegeven],
        zeg: `Nog ${rest} terug. Past ${naam(m[was])}? Nee: neem de volgende munt${i < m.length ? `, ${naam(m[i])}` : ', maar die is er niet'}.`,
      })
    }
  }
  uit.push({
    stap: 2, rest, munt: null, gegeven: [...gegeven],
    zeg: rest === 0
      ? `Er hoeft niets meer terug: de vraag "bedrag > 0?" is nu nee. Het algoritme stopt. Uitvoer: ${gegeven.join(', ')}.`
      : `Er moet nog ${rest} terug, maar er is geen munt meer over.`,
  })
  return uit
})

const { $clicks } = useSlideContext()
const nr = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), beelden.value.length - 1))
const beeld = computed(() => beelden.value[nr.value])
const laatste = computed(() => nr.value === beelden.value.length - 1)

/** Een knoop van de flowchart licht op als zijn stap aan de beurt is. Stap 5 is de uitvoer: die komt aan het eind. */
function licht(s: number) {
  return beeld.value.stap === s || (laatste.value && s === 5)
}
function aan(...stappen: number[]) {
  return stappen.some(licht)
}
const zegStukken = computed(() => beeld.value.zeg.split('`').map((t, i) => ({ t, code: i % 2 === 1 })))
</script>

<template>
  <div class="dv">
    <div class="dv-kolom">
      <div class="dv-kop">Stappenplan</div>
      <ol class="dv-plan">
        <li v-for="p in plan" :key="p.stap" :class="{ 'is-in': p.in, 'is-nu': beeld.stap === p.stap }">{{ p.tekst }}</li>
      </ol>
    </div>

    <div class="dv-kolom">
      <div class="dv-kop">Pseudocode</div>
      <div class="dv-pseudo">
        <div
          v-for="(r, i) in pseudo"
          :key="i"
          class="dv-regel"
          :class="{ 'is-nu': licht(r.stap) }"
          :style="{ paddingLeft: `${r.niveau * 1.2 + 0.5}em` }"
        >{{ r.tekst }}<span v-if="r.noot" class="dv-noot"> // {{ r.noot }}</span></div>
      </div>
    </div>

    <div class="dv-kolom">
      <div class="dv-kop">Flowchart</div>
      <svg class="dv-flow" viewBox="0 0 320 366" role="img" aria-label="Flowchart van het wisselgeld-algoritme">
        <defs>
          <marker id="dv-pijl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#1F1D52" />
          </marker>
        </defs>
        <!-- pijlen -->
        <g class="dv-lijn" marker-end="url(#dv-pijl)">
          <path d="M120 30 V44" />
          <path d="M120 72 V84" />
          <path d="M120 110 V128" />
          <path d="M120 180 V210" />
          <path d="M120 266 V298" />
          <path d="M190 154 H229" />
          <path d="M268 188 V204" />
          <path d="M200 238 H262 V290" />
          <path d="M120 340 V356 H18 V154 H48" />
          <path d="M262 330 V356 H120" marker-end="none" />
        </g>
        <text class="dv-ja" x="126" y="198">ja</text>
        <text class="dv-ja" x="196" y="148">nee</text>
        <text class="dv-ja" x="126" y="286">ja</text>
        <text class="dv-ja" x="206" y="232">nee</text>

        <!-- begin -->
        <g class="dv-knoop">
          <rect x="85" y="6" width="70" height="24" rx="12" />
          <text x="120" y="22" text-anchor="middle">begin</text>
        </g>
        <!-- invoer -->
        <g class="dv-knoop" :class="{ 'is-nu': aan(0) }">
          <path d="M54 44 H156 L146 72 H44 Z" />
          <text x="100" y="62" text-anchor="middle">invoer: bedrag</text>
        </g>
        <!-- i <- 0 -->
        <g class="dv-knoop" :class="{ 'is-nu': aan(1) }">
          <rect x="70" y="84" width="100" height="26" />
          <text x="120" y="102" text-anchor="middle">i ← 0</text>
        </g>
        <!-- bedrag > 0 ? -->
        <g class="dv-knoop" :class="{ 'is-nu': aan(2) }">
          <path d="M120 128 L190 154 L120 180 L50 154 Z" />
          <text x="120" y="158" text-anchor="middle">bedrag &gt; 0 ?</text>
        </g>
        <!-- munten[i] <= bedrag ? -->
        <g class="dv-knoop" :class="{ 'is-nu': aan(3, 4) }">
          <path d="M120 210 L200 238 L120 266 L40 238 Z" />
          <text x="120" y="242" text-anchor="middle">munten[i] ≤ bedrag ?</text>
        </g>
        <!-- geef munt -->
        <g class="dv-knoop" :class="{ 'is-nu': aan(3) }">
          <rect x="30" y="298" width="180" height="42" />
          <text x="120" y="316" text-anchor="middle">geef munten[i]</text>
          <text x="120" y="332" text-anchor="middle">bedrag ← bedrag − munten[i]</text>
        </g>
        <!-- volgende munt -->
        <g class="dv-knoop" :class="{ 'is-nu': aan(4) }">
          <rect x="220" y="290" width="84" height="40" />
          <text x="262" y="314" text-anchor="middle">i ← i + 1</text>
        </g>
        <!-- uitvoer -->
        <g class="dv-knoop" :class="{ 'is-nu': aan(5) }">
          <path d="M232 154 H312 L304 190 H224 Z" transform="translate(0,-2)" />
          <text x="268" y="168" text-anchor="middle">uitvoer:</text>
          <text x="268" y="182" text-anchor="middle">munten</text>
        </g>
        <!-- einde -->
        <g class="dv-knoop">
          <rect x="233" y="204" width="70" height="22" rx="11" />
          <text x="268" y="219" text-anchor="middle">einde</text>
        </g>
      </svg>
    </div>

    <p class="dv-zeg"><template v-for="(s, i) in zegStukken" :key="i"><code v-if="s.code">{{ s.t }}</code><template v-else>{{ s.t }}</template></template></p>
  </div>
</template>

<style>
.dv {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.3fr) minmax(0, 1.1fr);
  gap: 6px 22px;
  align-items: start;
  margin-top: 4px;
}
.dv-kop { font-size: 17px; font-weight: 700; color: var(--c-moss); margin-bottom: 6px; }
.slidev-layout ol.dv-plan {
  list-style: decimal;
  margin: 0;
  padding: 8px 8px 8px 2em;
  background: #F3EDDD;
  border-radius: var(--r-sm);
  font-size: 16px;
  line-height: 1.25;
}
.slidev-layout ol.dv-plan > li {
  margin: 3px 0;
  padding: 3px 6px;
  border-left: 5px solid transparent;
  border-radius: 0 var(--r-sm) var(--r-sm) 0;
  transition: background-color 0.25s ease, border-color 0.25s ease;
}
.slidev-layout ol.dv-plan > li.is-in { margin-left: 16px; }
.slidev-layout ol.dv-plan > li.is-nu { background: var(--c-sage); border-left-color: var(--c-forest); }
.dv-pseudo {
  font-family: var(--f-mono);
  font-size: 14px;
  line-height: 1.45;
  background: #F3EDDD;
  border-radius: var(--r-sm);
  padding: 8px 0;
}
.dv-regel {
  white-space: pre;
  padding-right: 6px;
  border-left: 5px solid transparent;
  transition: background-color 0.25s ease, border-color 0.25s ease;
}
.dv-regel.is-nu { background: var(--c-sage); border-left-color: var(--c-forest); font-weight: 700; }
.dv-noot { color: var(--c-moss); font-weight: 400; }
.dv-flow { width: 100%; max-height: 285px; display: block; }
.dv-lijn path { fill: none; stroke: var(--c-ink); stroke-width: 1.6; }
.dv-knoop rect, .dv-knoop path { fill: var(--c-cream); stroke: var(--c-ink); stroke-width: 1.6; transition: fill 0.25s ease, stroke-width 0.25s ease; }
.dv-knoop text { font-family: var(--f-sans); font-size: 12px; fill: var(--c-ink); }
.dv-knoop.is-nu rect, .dv-knoop.is-nu path { fill: var(--c-sage); stroke: var(--c-forest); stroke-width: 3; }
.dv-knoop.is-nu text { font-weight: 700; }
.dv-ja { font-family: var(--f-sans); font-size: 11px; font-weight: 700; fill: var(--c-moss); }
.slidev-layout p.dv-zeg {
  grid-column: 1 / -1;
  font-size: 19px;
  line-height: 1.3;
  min-height: 2.6em;
  margin: 2px 0 0;
  max-width: none;
}
.dv-zeg code { font-family: var(--f-mono); font-size: 0.9em; }
@media (max-width: 720px) {
  .dv { grid-template-columns: 1fr; }
}
@container dia (max-width: 700px) {
  .dv { grid-template-columns: 1fr; }
  .dv-flow { max-height: none; }
  .dv-knoop text, .dv-ja { font-size: 12px; }
  .dv-pseudo { font-size: 16px; overflow-x: auto; }
}
</style>
