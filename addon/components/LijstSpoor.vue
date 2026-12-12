<script setup lang="ts">
/**
 * Een programma met een lijst of een tekst stap voor stap uitvoeren. Links de code met
 * de regel die nu draait. Rechts het geheugen: een lijst is één naam met een rij vakjes,
 * onder elk vakje staat de index. Daaronder de gewone vakjes en de uitvoer.
 * Werkt als de gedeelde CodeSpoor, met rijen erbij. Eén klik per stap. Het beeld hangt
 * alleen af van het kliknummer, dus terugstappen en direct naar de slide springen werkt.
 *
 *   const stappen = [
 *     { regel: 1, rijen: { cijfers: [7, 5, 8] }, zeg: '...' },      // de lijst ontstaat
 *     { regel: 2, wijs: { cijfers: 1 }, uit: '5', zeg: '...' },     // kijken in vakje 1
 *     { regel: 3, rijen: { cijfers: [7, 6, 8] }, zeg: '...' },      // vakje 1 verandert
 *     { regel: 4, rijen: { cijfers: [7, 6, 8, 9] }, zeg: '...' },   // er komt een vakje bij
 *     { regel: 5, wijs: { cijfers: 4 }, fout: 'IndexError: ...' },  // vakje 4 bestaat niet
 *   ]
 *   <LijstSpoor :code="code" :stappen="stappen" />
 *
 * Zet `clicks:` op de slide gelijk aan het aantal stappen.
 * - `regel`: de regel die in deze stap wordt uitgevoerd (vanaf 1).
 * - `rijen`: de hele inhoud van een lijst na deze stap. Een vakje dat nieuw is of een andere
 *   waarde kreeg, licht op. Geef een tekst als string ('kaas'): dan krijgt elk teken een vakje.
 *   Tekst in een lijst schrijf je met aanhalingstekens erin: ['"Sam"', '"Noor"'].
 * - `wijs`: de index waar de computer in deze stap naar kijkt, per rij. Een index die niet
 *   bestaat, wordt een leeg vakje met een stippellijn.
 * - `vars`: gewone variabelen die in deze stap een (nieuwe) waarde krijgen.
 * - `uit`: tekst die op het scherm komt. `fout`: een foutmelding (komt ook op het scherm).
 * - `zeg`: de gedachte die de docent hardop uitspreekt.
 * Eigenschap `vak`: de breedte van één vakje in px (standaard 54).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Waarde = string | number | boolean | null
type Rij = Waarde[] | string
interface Stap {
  regel?: number
  rijen?: Record<string, Rij>
  wijs?: Record<string, number>
  vars?: Record<string, Waarde>
  uit?: string
  fout?: string
  zeg?: string
}

const props = withDefaults(defineProps<{
  code: string
  stappen: Stap[]
  at?: number
  /** Breedte van één vakje in px. */
  vak?: number
  /** Verberg de uitvoer. */
  zonderUitvoer?: boolean
}>(), { at: 1, vak: 54 })

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.stappen.length))
const regels = computed(() => props.code.replace(/\n$/, '').split('\n'))
const huidig = computed(() => (stap.value ? props.stappen[stap.value - 1] : undefined))

function cellen(r: Rij): Waarde[] {
  return typeof r === 'string' ? r.split('') : r
}

/** Alle rijen die ooit voorkomen, met de meeste vakjes die ze ooit hebben: het beeld verspringt niet. */
const rijNamen = computed(() => {
  const uit: { naam: string; breedte: number }[] = []
  const zet = (naam: string, n: number) => {
    const al = uit.find(u => u.naam === naam)
    if (al) al.breedte = Math.max(al.breedte, n)
    else uit.push({ naam, breedte: n })
  }
  for (const s of props.stappen) {
    for (const [naam, r] of Object.entries(s.rijen ?? {})) zet(naam, cellen(r).length)
    for (const [naam, i] of Object.entries(s.wijs ?? {})) zet(naam, i + 1)
  }
  return uit
})

/** De inhoud van elke rij na de huidige stap, en na de stap ervoor. */
function inhoud(tot: number) {
  const nu: Record<string, Waarde[]> = {}
  for (const s of props.stappen.slice(0, tot)) {
    for (const [naam, r] of Object.entries(s.rijen ?? {})) nu[naam] = cellen(r)
  }
  return nu
}
const rijen = computed(() => inhoud(stap.value))
const vorige = computed(() => inhoud(Math.max(0, stap.value - 1)))

function vakKlasse(naam: string, i: number) {
  const nu = rijen.value[naam]
  const bestaat = nu !== undefined && i < nu.length
  const wijst = huidig.value?.wijs?.[naam] === i
  const net = huidig.value?.rijen?.[naam] !== undefined
  const was = vorige.value[naam]
  return {
    'is-aan': bestaat,
    'is-nieuw': bestaat && net && (was === undefined || i >= was.length || was[i] !== nu[i]),
    'is-wijs': wijst && bestaat,
    'is-spook': wijst && nu !== undefined && !bestaat,
  }
}

const varNamen = computed(() => {
  const uit: string[] = []
  for (const s of props.stappen) {
    for (const n of Object.keys(s.vars ?? {})) if (!uit.includes(n)) uit.push(n)
  }
  return uit
})
const geheugen = computed(() => {
  const nu: Record<string, Waarde> = {}
  for (const s of props.stappen.slice(0, stap.value)) Object.assign(nu, s.vars ?? {})
  return nu
})
const netVeranderd = computed(() => Object.keys(huidig.value?.vars ?? {}))

const uitvoer = computed(() => {
  const uit: { tekst: string; nieuw: boolean; fout: boolean }[] = []
  props.stappen.slice(0, stap.value).forEach((s, i) => {
    const nieuw = i === stap.value - 1
    if (s.uit !== undefined) for (const t of String(s.uit).split('\n')) uit.push({ tekst: t, nieuw, fout: false })
    if (s.fout !== undefined) for (const t of String(s.fout).split('\n')) uit.push({ tekst: t, nieuw, fout: true })
  })
  return uit
})

const WOORDEN = /\b(def|return|if|elif|else|while|for|in|not|and|or|True|False|None|import|from|break|continue|class|pass)\b/g
function kleur(regel: string) {
  const veilig = regel.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const delen = veilig.split(/("[^"]*"|'[^']*')/)
  let uit = ''
  for (let i = 0; i < delen.length; i++) {
    if (i % 2) {
      uit += `<span class="ls-tekst">${delen[i]}</span>`
      continue
    }
    const hek = delen[i].indexOf('#')
    if (hek >= 0) {
      uit += delen[i].slice(0, hek).replace(WOORDEN, '<b>$1</b>')
      return `${uit}<span class="ls-commentaar">${delen[i].slice(hek)}${delen.slice(i + 1).join('')}</span>`
    }
    uit += delen[i].replace(WOORDEN, '<b>$1</b>')
  }
  return uit
}
function toon(w: Waarde | undefined) {
  if (w === true) return 'True'
  if (w === false) return 'False'
  if (w === undefined || w === null) return ''
  return String(w)
}
</script>

<template>
  <div class="ls" :style="{ '--ls-vak': `${vak}px` }">
    <div class="ls-code">
      <div
        v-for="(r, i) in regels"
        :key="i"
        class="ls-regel"
        :class="{ 'is-nu': huidig?.regel === i + 1 }"
      >
        <span class="ls-nr">{{ i + 1 }}</span>
        <span class="ls-bron" v-html="kleur(r) || '&nbsp;'" />
      </div>
    </div>
    <div class="ls-rechts">
      <div class="ls-blok">
        <div class="ls-kop">Geheugen</div>
        <div
          v-for="r in rijNamen"
          :key="r.naam"
          class="ls-rij"
          :class="{ 'is-aan': rijen[r.naam] !== undefined }"
        >
          <span class="ls-naam">{{ r.naam }}</span>
          <div class="ls-vakken">
            <div
              v-for="i in r.breedte"
              :key="i"
              class="ls-vak"
              :class="vakKlasse(r.naam, i - 1)"
            >
              <span class="ls-waarde">{{ toon(rijen[r.naam]?.[i - 1]) }}</span>
              <span class="ls-index">{{ i - 1 }}</span>
            </div>
            <span v-if="rijen[r.naam] !== undefined && rijen[r.naam].length === 0" class="ls-leeg">leeg</span>
          </div>
        </div>
        <div v-if="varNamen.length" class="ls-los">
          <div
            v-for="n in varNamen"
            :key="n"
            class="ls-var"
            :class="{
              'is-aan': geheugen[n] !== undefined && geheugen[n] !== null,
              'is-nieuw': netVeranderd.includes(n),
            }"
          >
            <span class="ls-naam">{{ n }}</span>
            <span class="ls-varwaarde">{{ toon(geheugen[n]) }}</span>
          </div>
        </div>
      </div>
      <div v-if="!zonderUitvoer" class="ls-blok">
        <div class="ls-kop">Uitvoer</div>
        <div class="ls-scherm">
          <div
            v-for="(u, i) in uitvoer"
            :key="i"
            class="ls-uit"
            :class="{ 'is-nieuw': u.nieuw, 'is-fout': u.fout }"
          >{{ u.tekst || '&nbsp;' }}</div>
          <div v-if="!uitvoer.length" class="ls-uit">&nbsp;</div>
        </div>
      </div>
    </div>
    <p class="ls-zeg">{{ huidig?.zeg ?? '&nbsp;' }}</p>
  </div>
</template>

<style>
.ls {
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr);
  gap: 12px 30px;
  margin-top: 2px;
  align-items: start;
}
.ls-code {
  font-family: var(--f-mono);
  font-size: 19px;
  line-height: 1.5;
  background: #EDE5D0;
  border-radius: var(--r-sm);
  padding: 12px 0;
}
.ls-regel {
  display: flex;
  padding: 0 12px 0 0;
  white-space: pre;
  border-left: 5px solid transparent;
  transition: background-color 0.25s ease, border-color 0.25s ease;
}
.ls-regel.is-nu {
  background: var(--c-sage);
  border-left-color: var(--c-forest);
}
.ls-nr {
  width: 2em;
  text-align: right;
  padding-right: 0.7em;
  color: var(--c-moss);
  flex: none;
  user-select: none;
}
.ls-bron b { font-weight: 700; color: var(--c-forest); }
.ls-tekst { color: var(--c-moss); }
.ls-commentaar { color: var(--c-moss); }
.ls-rechts { display: flex; flex-direction: column; gap: 12px; }
.ls-kop {
  font-size: 16px;
  font-weight: 700;
  color: var(--c-moss);
  margin-bottom: 4px;
}
.ls-rij {
  display: flex;
  flex-direction: column;
  margin-bottom: 6px;
  opacity: 0;
  transition: opacity 0.3s ease;
}
.ls-rij.is-aan { opacity: 1; }
.ls-naam {
  font-family: var(--f-mono);
  font-size: 15px;
  color: var(--c-forest);
  margin-bottom: 2px;
}
.ls-vakken { display: flex; gap: 4px; position: relative; }
.ls-vak {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: var(--ls-vak);
  flex: none;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.ls-vak.is-aan,
.ls-vak.is-spook { opacity: 1; transform: none; }
.ls-waarde {
  font-family: var(--f-mono);
  font-size: 20px;
  font-weight: 700;
  width: 100%;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sage);
  color: var(--c-ink);
  border-radius: var(--r-sm);
  white-space: pre;
  box-sizing: border-box;
  transition: background-color 0.35s ease, color 0.35s ease;
}
.ls-index {
  font-size: 15px;
  line-height: 1.2;
  color: var(--c-moss);
  margin-top: 2px;
  font-variant-numeric: tabular-nums;
}
.ls-vak.is-nieuw .ls-waarde { background: var(--c-sunflower); }
.ls-vak.is-wijs .ls-waarde { background: var(--c-forest); color: var(--c-cream); }
.ls-vak.is-wijs .ls-index { color: var(--c-forest); font-weight: 700; }
.ls-vak.is-spook .ls-waarde {
  background: transparent;
  border: 2px dashed var(--c-moss);
}
.ls-vak.is-spook .ls-index { color: var(--c-forest); font-weight: 700; }
.ls-leeg {
  position: absolute;
  left: 0;
  top: 0;
  height: 40px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  font-size: 16px;
  color: var(--c-moss);
  border: 2px dashed var(--c-sage);
  border-radius: var(--r-sm);
  box-sizing: border-box;
}
.ls-los { display: flex; flex-wrap: wrap; gap: 6px 12px; min-height: 60px; }
.ls-var {
  display: flex;
  flex-direction: column;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.ls-var.is-aan { opacity: 1; transform: none; }
.ls-varwaarde {
  font-family: var(--f-mono);
  font-size: 20px;
  font-weight: 700;
  min-width: 56px;
  height: 38px;
  padding: 0 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sage);
  color: var(--c-ink);
  border-radius: var(--r-sm);
  white-space: pre;
  box-sizing: border-box;
  transition: background-color 0.35s ease;
}
.ls-var.is-nieuw .ls-varwaarde { background: var(--c-sunflower); }
.ls-scherm {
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
.ls-uit.is-nieuw { font-weight: 700; }
.ls-uit.is-fout { color: var(--c-sunflower); }
.slidev-layout p.ls-zeg {
  grid-column: 1 / -1;
  font-size: 22px;
  line-height: 1.3;
  min-height: 2.6em;
  margin: 0;
  max-width: none;
}

/* WCAG AA: moss haalt 4,5:1 op de codeachtergrond, niet op sage; op de huidige regel dus forest. */
.ls-regel.is-nu .ls-nr, .ls-regel.is-nu .ls-tekst, .ls-regel.is-nu .ls-commentaar { color: var(--c-forest); }

/* Telefoon (smalle stage op /vis/): code boven, geheugen eronder; een lange lijst loopt door op de
   volgende regel (elk vakje houdt zijn index); geen tekst onder 16px. */
@container dia (max-width: 700px) {
  .ls { grid-template-columns: minmax(0, 1fr); gap: 14px; }
  .ls-code { overflow-x: auto; }
  .ls-vakken { flex-wrap: wrap; row-gap: 8px; }
  .ls-naam, .ls-index { font-size: 16px; }
}
</style>
