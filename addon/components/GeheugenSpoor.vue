<script setup lang="ts">
/**
 * Een programma met functies stap voor stap uitvoeren, met TWEE soorten geheugen:
 * de vakjes van het hoofdprogramma, en per aanroep een tijdelijk kader met eigen vakjes.
 * Het kader komt bij de aanroep en verdwijnt als de functie klaar is.
 * Uitbreiding van de gedeelde CodeSpoor (addon/components/CodeSpoor.vue); die is niet aangepast.
 * Eén klik per stap. Het beeld hangt alleen af van het kliknummer.
 *
 *   const stappen = [
 *     { regel: 5, vars: { score: 10 }, zeg: '...' },             // vakje in het hoofdprogramma
 *     { regel: 6, roep: 'verhoog()', zeg: '...' },               // aanroep: bladwijzer op regel 6, nieuw kader
 *     { regel: 1, vars: { x: 10 }, zeg: '...' },                 // vakje in het bovenste kader
 *     { regel: 3, geeft: '11', zeg: '...' },                     // return: de waarde die teruggaat
 *     { regel: 6, terug: true, geeft: '11', zeg: '...' },        // kader weg, verder bij de bladwijzer
 *     { regel: 6, vars: { score: 11 }, zeg: '...' },
 *   ]
 *   <GeheugenSpoor :code="code" :stappen="stappen" />
 *
 * Zet `clicks:` op de slide gelijk aan het aantal stappen.
 * - `regel`: de regel die in deze stap wordt uitgevoerd (vanaf 1).
 * - `roep`: deze regel roept een functie aan. De regel krijgt een bladwijzer en er komt een kader bij.
 * - `terug`: de functie is klaar. Het bovenste kader verdwijnt, de bladwijzer ook.
 * - `vars`: vakjes die een waarde krijgen. Ze komen in het bovenste kader, of in het hoofdprogramma
 *   als er geen functie bezig is. In één stap geldt de volgorde: eerst `terug`, dan `roep`, dan `vars`.
 * - `geeft`: de waarde die met return teruggaat (staat in deze stap naast de regel).
 * - `kent`: naam van een functie die Python vanaf deze stap kent (na de def).
 * - `uit`: tekst die op het scherm komt. `zeg`: de gedachte die de docent uitspreekt.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Waarde = string | number | boolean | null
interface Stap {
  regel?: number
  roep?: string
  terug?: boolean
  vars?: Record<string, Waarde>
  geeft?: string
  kent?: string
  uit?: string
  zeg?: string
}
interface Kader { naam: string; bladwijzer: number; vars: Record<string, Waarde>; nieuw: string[] }

const props = withDefaults(defineProps<{
  code: string
  stappen: Stap[]
  at?: number
  /** Verberg alle vakjes (voor programma's zonder variabelen). */
  zonderGeheugen?: boolean
  /** Toon de lijst met functies die Python kent. */
  metKent?: boolean
  /** Ruimte voor zoveel kaders onder elkaar (de hoogte verspringt dan niet). */
  diepte?: number
}>(), { at: 1, diepte: 1 })

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.stappen.length))
const regels = computed(() => props.code.replace(/\n$/, '').split('\n'))
const huidig = computed(() => (stap.value ? props.stappen[stap.value - 1] : undefined))

/** Speel alle stappen tot en met de huidige na. */
const toestand = computed(() => {
  const hoofd: Record<string, Waarde> = {}
  const kaders: Kader[] = []
  const kent: string[] = []
  let hoofdNieuw: string[] = []
  let vorigeRegel = 0
  props.stappen.slice(0, stap.value).forEach((s) => {
    hoofdNieuw = []
    kaders.forEach(k => (k.nieuw = []))
    if (s.terug) kaders.pop()
    if (s.roep) kaders.push({ naam: s.roep, bladwijzer: s.regel ?? vorigeRegel, vars: {}, nieuw: [] })
    const top = kaders[kaders.length - 1]
    for (const [n, w] of Object.entries(s.vars ?? {})) {
      if (top) { top.vars[n] = w; top.nieuw.push(n) }
      else { hoofd[n] = w; hoofdNieuw.push(n) }
    }
    if (s.kent && !kent.includes(s.kent)) kent.push(s.kent)
    if (s.regel) vorigeRegel = s.regel
  })
  return { hoofd, kaders, kent, hoofdNieuw }
})

/** Alle namen die het hoofdprogramma ooit krijgt: de vakjes verspringen niet. */
const hoofdNamen = computed(() => {
  const uit: string[] = []
  let diep = 0
  for (const s of props.stappen) {
    if (s.terug) diep--
    if (s.roep) diep++
    if (diep === 0) for (const n of Object.keys(s.vars ?? {})) if (!uit.includes(n)) uit.push(n)
  }
  return uit
})
const alleKent = computed(() => props.stappen.filter(s => s.kent).map(s => s.kent as string))
const bladwijzers = computed(() => toestand.value.kaders.map(k => k.bladwijzer))

const uitvoer = computed(() => {
  const uit: { tekst: string; nieuw: boolean }[] = []
  props.stappen.slice(0, stap.value).forEach((s, i) => {
    if (s.uit !== undefined)
      for (const t of String(s.uit).split('\n')) uit.push({ tekst: t, nieuw: i === stap.value - 1 })
  })
  return uit
})

const WOORDEN = /\b(def|return|if|elif|else|while|for|in|not|and|or|True|False|None|import|from|break|continue|global|pass)\b/g
function kleur(regel: string) {
  const veilig = regel.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const delen = veilig.split(/("[^"]*"|'[^']*')/)
  let uit = ''
  for (let i = 0; i < delen.length; i++) {
    if (i % 2) { uit += `<span class="gs-tekst">${delen[i]}</span>`; continue }
    const hek = delen[i].indexOf('#')
    if (hek >= 0) {
      uit += delen[i].slice(0, hek).replace(WOORDEN, '<b>$1</b>')
      return `${uit}<span class="gs-commentaar">${delen[i].slice(hek)}${delen.slice(i + 1).join('')}</span>`
    }
    uit += delen[i].replace(WOORDEN, '<b>$1</b>')
  }
  return uit
}
function toon(w: Waarde | undefined) {
  if (w === true) return 'True'
  if (w === false) return 'False'
  return String(w)
}
const bestaat = (w: Waarde | undefined) => w !== undefined && w !== null
</script>

<template>
  <div class="gs" :class="{ 'is-smal': zonderGeheugen }">
    <div class="gs-code">
      <div
        v-for="(r, i) in regels"
        :key="i"
        class="gs-regel"
        :class="{ 'is-nu': huidig?.regel === i + 1, 'is-bladwijzer': bladwijzers.includes(i + 1) }"
      >
        <span class="gs-nr">{{ bladwijzers.includes(i + 1) ? '↩' : i + 1 }}</span>
        <span class="gs-bron" v-html="kleur(r) || '&nbsp;'" />
        <span v-if="huidig?.regel === i + 1 && huidig?.geeft !== undefined" class="gs-geeft">{{ huidig.geeft }}</span>
      </div>
    </div>
    <div class="gs-rechts">
      <div v-if="metKent" class="gs-blok">
        <div class="gs-kop">Python kent</div>
        <div class="gs-kent">
          <span
            v-for="n in alleKent"
            :key="n"
            class="gs-kentnaam"
            :class="{ 'is-aan': toestand.kent.includes(n), 'is-nieuw': huidig?.kent === n }"
          >{{ n }}</span>
        </div>
      </div>
      <template v-if="!zonderGeheugen">
        <div class="gs-blok">
          <div class="gs-kop">Vakjes van het hoofdprogramma{{ hoofdNamen.length ? '' : ': geen' }}</div>
          <div v-if="hoofdNamen.length" class="gs-vakjes">
            <div
              v-for="n in hoofdNamen"
              :key="n"
              class="gs-vak"
              :class="{ 'is-aan': bestaat(toestand.hoofd[n]), 'is-nieuw': toestand.hoofdNieuw.includes(n) }"
            >
              <span class="gs-naam">{{ n }}</span>
              <span class="gs-waarde">{{ bestaat(toestand.hoofd[n]) ? toon(toestand.hoofd[n]) : '' }}</span>
            </div>
          </div>
        </div>
        <div class="gs-kaders" :style="{ minHeight: `${diepte * 92 + (diepte - 1) * 8}px` }">
          <div v-for="(k, i) in toestand.kaders" :key="i" class="gs-kader">
            <div class="gs-kop">Tijdelijke vakjes van {{ k.naam }}</div>
            <div class="gs-vakjes is-kader">
              <template v-for="(w, n) in k.vars" :key="n">
                <div v-if="bestaat(w)" class="gs-vak is-aan" :class="{ 'is-nieuw': k.nieuw.includes(String(n)) }">
                  <span class="gs-naam">{{ n }}</span>
                  <span class="gs-waarde">{{ toon(w) }}</span>
                </div>
              </template>
            </div>
          </div>
        </div>
      </template>
      <div class="gs-blok">
        <div class="gs-kop">Uitvoer</div>
        <div class="gs-scherm">
          <div v-for="(u, i) in uitvoer" :key="i" class="gs-uit" :class="{ 'is-nieuw': u.nieuw }">{{ u.tekst || '&nbsp;' }}</div>
          <div v-if="!uitvoer.length" class="gs-uit">&nbsp;</div>
        </div>
      </div>
    </div>
    <p class="gs-zeg">{{ huidig?.zeg ?? '&nbsp;' }}</p>
  </div>
</template>

<style>
.gs {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: 10px 28px;
  margin-top: 0;
  align-items: start;
}
.gs-code {
  font-family: var(--f-mono);
  font-size: 18px;
  line-height: 1.5;
  background: #EDE5D0;
  border-radius: var(--r-sm);
  padding: 10px 0;
}
.gs-regel {
  display: flex;
  align-items: center;
  padding: 0 12px 0 0;
  white-space: pre;
  border-left: 5px solid transparent;
  transition: background-color 0.25s ease, border-color 0.25s ease;
}
.gs-regel.is-bladwijzer { border-left-color: var(--c-sunflower); }
.gs-regel.is-nu { background: var(--c-sage); border-left-color: var(--c-forest); }
.gs-nr {
  width: 2.1em;
  text-align: right;
  padding-right: 0.7em;
  color: var(--c-moss);
  flex: none;
  user-select: none;
}
.gs-regel.is-bladwijzer .gs-nr { color: var(--c-ink); opacity: 1; font-weight: 700; }
.gs-regel.is-bladwijzer .gs-bron { box-shadow: inset 0 -3px 0 var(--c-sunflower); }
.gs-bron b { font-weight: 700; color: var(--c-forest); }
.gs-tekst { color: var(--c-moss); }
.gs-commentaar { color: var(--c-moss); }
.gs-geeft {
  margin-left: 0.8em;
  padding: 0 0.45em;
  background: var(--c-sunflower);
  color: var(--c-ink);
  font-weight: 700;
  border-radius: var(--r-sm);
  line-height: 1.3;
}
.gs-rechts { display: flex; flex-direction: column; gap: 8px; }
.gs-kop { font-size: 15px; font-weight: 700; color: var(--c-moss); margin-bottom: 3px; }
.gs-vakjes { display: flex; flex-wrap: wrap; gap: 6px 12px; min-height: 60px; }
.gs-vakjes.is-kader { min-height: 56px; }
.gs-vak {
  display: flex;
  flex-direction: column;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.gs-vak.is-aan { opacity: 1; transform: none; }
.gs-naam { font-family: var(--f-mono); font-size: 14px; color: var(--c-forest); margin-bottom: 1px; }
.gs-waarde {
  font-family: var(--f-mono);
  font-size: 20px;
  font-weight: 700;
  min-width: 60px;
  height: 36px;
  padding: 0 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sage);
  color: var(--c-ink);
  border-radius: var(--r-sm);
  white-space: pre;
  transition: background-color 0.35s ease;
}
.gs-vak.is-nieuw .gs-waarde { background: var(--c-sunflower); }
.gs-kaders { display: flex; flex-direction: column-reverse; justify-content: flex-end; gap: 8px; }
.gs-kader {
  border: 2px dashed var(--c-moss);
  border-radius: var(--r-sm);
  padding: 4px 10px 6px;
  animation: gs-in 0.3s ease;
}
@keyframes gs-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
.gs-kent { display: flex; flex-wrap: wrap; gap: 8px 12px; min-height: 34px; }
.gs-kentnaam {
  font-family: var(--f-mono);
  font-size: 20px;
  font-weight: 700;
  padding: 2px 10px;
  background: var(--c-sage);
  color: var(--c-ink);
  border-radius: var(--r-sm);
  opacity: 0;
  transition: opacity 0.3s ease, background-color 0.35s ease;
}
.gs-kentnaam.is-aan { opacity: 1; }
.gs-kentnaam.is-nieuw { background: var(--c-sunflower); }
.gs-scherm {
  font-family: var(--f-mono);
  font-size: 17px;
  line-height: 1.4;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm);
  padding: 8px 12px;
  min-height: 40px;
  white-space: pre-wrap;
}
.gs-uit.is-nieuw { font-weight: 700; }
.slidev-layout p.gs-zeg {
  grid-column: 1 / -1;
  font-size: 21px;
  line-height: 1.3;
  min-height: 2.6em;
  margin: 0;
  max-width: none;
}
.gs.is-smal { grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); }

/* WCAG AA: moss haalt 4,5:1 op de codeachtergrond, niet op sage; op de huidige regel dus forest. */
.gs-regel.is-nu .gs-nr, .gs-regel.is-nu .gs-tekst, .gs-regel.is-nu .gs-commentaar { color: var(--c-forest); }

/* Telefoon (smalle stage op /vis/): code boven, geheugen eronder; geen tekst onder 16px. */
@container dia (max-width: 700px) {
  .gs, .gs.is-smal { grid-template-columns: minmax(0, 1fr); gap: 14px; }
  .gs-code { overflow-x: auto; }
  .gs-kop, .gs-naam { font-size: 16px; }
}
</style>
