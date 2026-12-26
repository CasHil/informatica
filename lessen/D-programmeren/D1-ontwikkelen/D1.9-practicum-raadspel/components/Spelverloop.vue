<script setup lang="ts">
/**
 * Het raadspel als stroomschema. Links het schema, rechts een voorbeeldspel. Per klik
 * doet de computer één stap: het blokje dat aan de beurt is licht op, en de pijl terug
 * naar "Vraag een gok" licht op als de lus een nieuwe ronde begint.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <Spelverloop />                                   geheim 37, gokken 50, 25, 37
 *   <Spelverloop :geheim="60" :gokken="[50, 75, 60]" />
 *
 * Aantal klikken: 1 + 3 per gok. Voor het standaardspel: 10. Zet `clicks:` daaraan gelijk.
 * De laatste gok moet het geheime getal zijn.
 */
import { computed, useId } from 'vue'
import { useStap } from '../../../../../addon/gedeeld/stap'

const pijlId = `sv-pijl-${useId()}`
const pijlAanId = `sv-pijl-aan-${useId()}`

const props = withDefaults(defineProps<{
  geheim?: number
  gokken?: number[]
  at?: number
}>(), { geheim: 37, gokken: () => [50, 25, 37], at: 1 })

type Blok = 'kies' | 'vraag' | 'vergelijk' | 'lager' | 'hoger' | 'goed'
interface Beeld {
  blok: Blok | null
  /** De pijl terug naar "Vraag een gok" is net genomen. */
  terug: boolean
  /** Aantal gokken dat al ingetypt is. */
  gokken: number
  /** Aantal antwoorden van de computer dat al op het scherm staat. */
  antwoorden: number
  geheimBekend: boolean
  zeg: string
}

function antwoord(gok: number) {
  if (gok > props.geheim) return 'Lager'
  if (gok < props.geheim) return 'Hoger'
  return 'Goed geraden!'
}

const beelden = computed<Beeld[]>(() => {
  const uit: Beeld[] = [{ blok: null, terug: false, gokken: 0, antwoorden: 0, geheimBekend: false,
    zeg: 'Het spel begint. Wat doet de computer als eerste?' }]
  uit.push({ blok: 'kies', terug: false, gokken: 0, antwoorden: 0, geheimBekend: true,
    zeg: `Ik kies een geheim getal: ${props.geheim}. Dat doe ik één keer.` })
  props.gokken.forEach((gok, i) => {
    uit.push({ blok: 'vraag', terug: i > 0, gokken: i + 1, antwoorden: i, geheimBekend: true,
      zeg: i === 0 ? `Ik vraag een gok. De speler typt ${gok}.` : `Terug naar boven: ik vraag opnieuw een gok. De speler typt ${gok}.` })
    const teken = gok > props.geheim ? 'groter dan' : gok < props.geheim ? 'kleiner dan' : 'gelijk aan'
    uit.push({ blok: 'vergelijk', terug: false, gokken: i + 1, antwoorden: i, geheimBekend: true,
      zeg: `Ik vergelijk: ${gok} is ${teken} ${props.geheim}.` })
    const a = antwoord(gok)
    uit.push({ blok: a === 'Lager' ? 'lager' : a === 'Hoger' ? 'hoger' : 'goed', terug: false, gokken: i + 1, antwoorden: i + 1, geheimBekend: true,
      zeg: a === 'Goed geraden!'
        ? `Ik zeg "Goed geraden!". Het spel is klaar na ${i + 1} gokken.`
        : `Ik zeg "${a}". Het getal is nog niet geraden, dus ik ga terug.` })
  })
  return uit
})

const stap = useStap(props, () => beelden.value.length - 1)
const beeld = computed(() => beelden.value[stap.value])
const regels = computed(() =>
  props.gokken.slice(0, beeld.value.gokken).map((gok, i) => ({
    gok,
    antwoord: i < beeld.value.antwoorden ? antwoord(gok) : '',
    nieuw: i === beeld.value.gokken - 1,
  })))
const nu = (b: Blok) => beeld.value.blok === b
</script>

<template>
  <div class="sv">
    <svg class="sv-schema" viewBox="0 0 548 372" role="img" aria-label="stroomschema van het raadspel">
      <defs>
        <marker :id="pijlId" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" class="sv-punt" />
        </marker>
        <marker :id="pijlAanId" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" class="sv-punt is-aan" />
        </marker>
      </defs>

      <!-- pijlen omlaag -->
      <path d="M 289 46 V 74" class="sv-lijn" :marker-end="`url(#${pijlId})`" />
      <path d="M 289 124 V 150" class="sv-lijn" :marker-end="`url(#${pijlId})`" />
      <path d="M 199 208 L 115 262" class="sv-lijn" :marker-end="`url(#${pijlId})`" />
      <path d="M 289 222 V 262" class="sv-lijn" :marker-end="`url(#${pijlId})`" />
      <path d="M 379 208 L 463 262" class="sv-lijn" :marker-end="`url(#${pijlId})`" />
      <!-- de lus: terug naar "Vraag een gok" -->
      <path
        d="M 289 310 V 346 H 14 V 100 H 165"
        class="sv-lijn is-lus" :class="{ 'is-aan': beeld.terug }"
        :marker-end="beeld.terug ? `url(#${pijlAanId})` : `url(#${pijlId})`"
      />
      <path d="M 115 310 V 346" class="sv-lijn is-lus" :class="{ 'is-aan': beeld.terug }" />
      <text x="32" y="226" class="sv-bij" :class="{ 'is-aan': beeld.terug }" transform="rotate(-90 32 226)">nog niet geraden</text>

      <g class="sv-blok" :class="{ 'is-nu': nu('kies') }">
        <rect x="169" y="2" width="240" height="44" rx="6" />
        <text x="289" y="31">Kies een geheim getal</text>
      </g>
      <g class="sv-blok" :class="{ 'is-nu': nu('vraag') }">
        <rect x="169" y="78" width="240" height="46" rx="6" />
        <text x="289" y="108">Vraag een gok</text>
      </g>
      <g class="sv-blok is-vraag" :class="{ 'is-nu': nu('vergelijk') }">
        <path d="M 289 152 L 439 187 L 289 222 L 139 187 Z" />
        <text x="289" y="194">Vergelijk gok en geheim</text>
      </g>
      <text x="118" y="232" class="sv-tak">te hoog</text>
      <text x="300" y="248" class="sv-tak is-links">te laag</text>
      <text x="460" y="232" class="sv-tak">gelijk</text>

      <g class="sv-blok" :class="{ 'is-nu': nu('lager') }">
        <rect x="40" y="266" width="150" height="44" rx="6" />
        <text x="115" y="295">Zeg "Lager"</text>
      </g>
      <g class="sv-blok" :class="{ 'is-nu': nu('hoger') }">
        <rect x="214" y="266" width="150" height="44" rx="6" />
        <text x="289" y="295">Zeg "Hoger"</text>
      </g>
      <g class="sv-blok is-eind" :class="{ 'is-nu': nu('goed') }">
        <rect x="388" y="266" width="156" height="44" rx="6" />
        <text x="466" y="295">Zeg "Goed!"</text>
      </g>
      <path d="M 466 310 V 338" class="sv-lijn" :marker-end="`url(#${pijlId})`" />
      <text x="466" y="362" class="sv-einde">klaar</text>
    </svg>

    <div class="sv-rechts">
      <div class="sv-kop">Geheim getal</div>
      <div class="sv-geheim" :class="{ 'is-aan': beeld.geheimBekend }">{{ beeld.geheimBekend ? geheim : '?' }}</div>
      <div class="sv-kop">Het spel</div>
      <div class="sv-scherm">
        <div v-for="(r, i) in regels" :key="i" class="sv-regel" :class="{ 'is-nieuw': r.nieuw }">
          <span>Gok: <b>{{ r.gok }}</b></span><span class="sv-antwoord">{{ r.antwoord }}</span>
        </div>
        <div v-if="!regels.length" class="sv-regel">&nbsp;</div>
      </div>
      <div class="sv-rondes">Gokken: <b>{{ beeld.gokken }}</b></div>
    </div>
    <p class="sv-zeg">{{ beeld.zeg }}</p>
  </div>
</template>

<style>
.sv {
  display: grid;
  grid-template-columns: 504px minmax(0, 1fr);
  gap: 6px 36px;
  align-items: start;
  margin-top: 2px;
}
.sv-schema { display: block; width: 504px; height: 342px; overflow: visible; }
.sv-lijn {
  fill: none;
  stroke: var(--c-moss);
  stroke-width: 2.5;
  transition: stroke 0.3s ease, stroke-width 0.3s ease;
}
.sv-lijn.is-aan { stroke: var(--c-sunflower); stroke-width: 6; }
.sv-punt { fill: var(--c-moss); }
.sv-punt.is-aan { fill: var(--c-sunflower); }
.sv-blok rect, .sv-blok path {
  fill: var(--c-sage);
  stroke: var(--c-sage);
  stroke-width: 3;
  transition: fill 0.3s ease, stroke 0.3s ease;
}
.sv-blok.is-vraag path { fill: var(--c-cream); stroke: var(--c-moss); }
.sv-blok text {
  font-family: var(--f-sans);
  font-size: 19px;
  font-weight: 700;
  text-anchor: middle;
  fill: var(--c-ink);
  transition: fill 0.3s ease;
}
.sv-blok.is-nu rect, .sv-blok.is-nu path { fill: var(--c-forest); stroke: var(--c-forest); }
.sv-blok.is-nu text { fill: var(--c-cream); }
.sv-blok.is-eind.is-nu rect { fill: var(--c-sunflower); stroke: var(--c-sunflower); }
.sv-blok.is-eind.is-nu text { fill: var(--c-ink); }
.sv-tak, .sv-bij, .sv-einde {
  font-family: var(--f-sans);
  font-size: 16px;
  font-weight: 700;
  fill: var(--c-moss);
  text-anchor: middle;
}
.sv-tak.is-links { text-anchor: start; }
.sv-bij.is-aan { fill: var(--c-ink); }
.sv-rechts { display: flex; flex-direction: column; }
.sv-kop { font-size: 16px; font-weight: 700; color: var(--c-moss); margin-bottom: 6px; }
.sv-geheim {
  font-family: var(--f-mono);
  font-size: 30px;
  font-weight: 700;
  width: 84px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--r-sm);
  background: var(--c-sage);
  color: var(--c-moss);
  margin-bottom: 16px;
  transition: background-color 0.3s ease;
}
.sv-geheim.is-aan { background: var(--c-sunflower); color: var(--c-ink); }
.sv-scherm {
  font-family: var(--f-mono);
  font-size: 18px;
  line-height: 1.5;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm);
  padding: 10px 14px;
  min-height: 104px;
}
.sv-regel { display: flex; justify-content: space-between; gap: 12px; }
.sv-regel.is-nieuw { font-weight: 700; }
.sv-antwoord { color: var(--c-sunflower); }
.sv-rondes { font-size: 20px; margin-top: 12px; }
.sv-rondes b { font-weight: 900; color: var(--c-forest); }
.slidev-layout p.sv-zeg {
  grid-column: 1 / -1;
  font-size: 22px;
  line-height: 1.3;
  min-height: 1.4em;
  margin: 0;
  max-width: none;
}

/* Telefoon: schema boven, voorbeeldspel eronder. Het schema wordt ~0,8 verkleind, dus de tekst
   erin is in viewBox-eenheden groter (21 wordt ruim 16px op het scherm). */
@container dia (max-width: 700px) {
  .sv { grid-template-columns: minmax(0, 1fr); gap: 12px 0; }
  .sv-schema { width: 100%; height: auto; }
  .sv-blok text { font-size: 21px; }
  .sv-tak, .sv-bij, .sv-einde { font-size: 21px; }
}
</style>
