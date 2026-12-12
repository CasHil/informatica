<script setup lang="ts">
/**
 * Een programma stap voor stap uitvoeren: links de code met de regel die nu draait,
 * rechts het geheugen (één vakje per variabele) en daaronder de uitvoer.
 * Eén klik per stap. Het beeld hangt alleen af van het kliknummer.
 *
 * In de slide:
 *
 *   <script setup>
 *   const code = `leeftijd = 15
 *   leeftijd = leeftijd + 1
 *   print(leeftijd)`
 *   const stappen = [
 *     { regel: 1, vars: { leeftijd: 15 }, zeg: 'Maak een vakje leeftijd en stop er 15 in.' },
 *     { regel: 2, vars: { leeftijd: 16 }, zeg: 'Reken eerst rechts uit: 15 + 1. Stop 16 in het vakje.' },
 *     { regel: 3, uit: '16', zeg: 'Kijk in het vakje en laat de waarde zien.' },
 *   ]
 *   <\/script>
 *
 *   <CodeSpoor :code="code" :stappen="stappen" />
 *
 * Zet `clicks:` op de slide gelijk aan het aantal stappen.
 * - `regel`: de regel die in deze stap wordt uitgevoerd (vanaf 1).
 * - `vars`: variabelen die in deze stap een (nieuwe) waarde krijgen. Tekst schrijf je
 *   met aanhalingstekens erin: { naam: '"Sam"' }. Een variabele weghalen: waarde null.
 * - `uit`: tekst die in deze stap op het scherm komt (één of meer regels).
 * - `in`: wat de gebruiker in deze stap intypt (wordt in de uitvoer getoond).
 * - `zeg`: de gedachte die de docent hardop uitspreekt.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Stap {
  regel?: number
  vars?: Record<string, string | number | boolean | null>
  uit?: string
  in?: string
  zeg?: string
}

const props = withDefaults(defineProps<{
  code: string
  stappen: Stap[]
  at?: number
  /** Verberg het geheugen (voor de allereerste lessen zonder variabelen). */
  zonderGeheugen?: boolean
  /** Verberg de uitvoer. */
  zonderUitvoer?: boolean
}>(), { at: 1 })

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.stappen.length))

const regels = computed(() => props.code.replace(/\n$/, '').split('\n'))
/** Langste coderegel: bepaalt (met de breedte van het paneel) hoe groot de code mag zijn. */
const langste = computed(() => Math.max(1, ...regels.value.map((r) => r.length)))
const huidig = computed(() => (stap.value ? props.stappen[stap.value - 1] : undefined))

/** Alle variabelen die ooit voorkomen, in volgorde van eerste gebruik: vakjes verspringen niet. */
const namen = computed(() => {
  const uit: string[] = []
  for (const s of props.stappen) {
    for (const n of Object.keys(s.vars ?? {})) if (!uit.includes(n)) uit.push(n)
  }
  return uit
})
const geheugen = computed(() => {
  const nu: Record<string, string | number | boolean | null> = {}
  for (const s of props.stappen.slice(0, stap.value)) Object.assign(nu, s.vars ?? {})
  return nu
})
const netVeranderd = computed(() => Object.keys(huidig.value?.vars ?? {}))

const uitvoer = computed(() => {
  const uit: { tekst: string; invoer: string; nieuw: boolean }[] = []
  props.stappen.slice(0, stap.value).forEach((s, i) => {
    const nieuw = i === stap.value - 1
    if (s.uit !== undefined) for (const t of String(s.uit).split('\n')) uit.push({ tekst: t, invoer: '', nieuw })
    if (s.in !== undefined) {
      // Wat de gebruiker typt, staat net als in een echt venster achter de vraag.
      if (s.uit !== undefined) uit[uit.length - 1].invoer = String(s.in)
      else uit.push({ tekst: '', invoer: String(s.in), nieuw })
    }
  })
  return uit
})

const WOORDEN = /\b(def|return|if|elif|else|while|for|in|not|and|or|True|False|None|import|from|break|continue|class|pass)\b/g
function kleur(regel: string) {
  const veilig = regel.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  // Splits in tekst tussen aanhalingstekens en de rest; een # telt alleen buiten tekst.
  const delen = veilig.split(/("[^"]*"|'[^']*')/)
  let uit = ''
  for (let i = 0; i < delen.length; i++) {
    if (i % 2) {
      uit += `<span class="cs-tekst">${delen[i]}</span>`
      continue
    }
    const hek = delen[i].indexOf('#')
    if (hek >= 0) {
      uit += delen[i].slice(0, hek).replace(WOORDEN, '<b>$1</b>')
      return `${uit}<span class="cs-commentaar">${delen[i].slice(hek)}${delen.slice(i + 1).join('')}</span>`
    }
    uit += delen[i].replace(WOORDEN, '<b>$1</b>')
  }
  return uit
}
function toon(w: string | number | boolean | null | undefined) {
  if (w === true) return 'True'
  if (w === false) return 'False'
  return String(w)
}
</script>

<template>
  <div class="cs" :class="{ 'is-smal': zonderGeheugen }">
    <div class="cs-code" :style="{ '--n': langste }">
      <div
        v-for="(r, i) in regels"
        :key="i"
        class="cs-regel"
        :class="{ 'is-nu': huidig?.regel === i + 1 }"
      >
        <span class="cs-nr">{{ i + 1 }}</span>
        <span class="cs-bron" v-html="kleur(r) || '&nbsp;'" />
      </div>
    </div>
    <div class="cs-rechts">
      <div v-if="!zonderGeheugen" class="cs-blok">
        <div class="cs-kop">Geheugen</div>
        <div class="cs-vakjes">
          <div
            v-for="n in namen"
            :key="n"
            class="cs-vak"
            :class="{
              'is-aan': geheugen[n] !== undefined && geheugen[n] !== null,
              'is-nieuw': netVeranderd.includes(n),
            }"
          >
            <span class="cs-naam">{{ n }}</span>
            <span class="cs-waarde">{{ geheugen[n] === undefined || geheugen[n] === null ? '' : toon(geheugen[n]) }}</span>
          </div>
        </div>
      </div>
      <div v-if="!zonderUitvoer" class="cs-blok">
        <div class="cs-kop">Uitvoer</div>
        <div class="cs-scherm">
          <div
            v-for="(u, i) in uitvoer"
            :key="i"
            class="cs-uit"
            :class="{ 'is-nieuw': u.nieuw }"
          >{{ u.tekst }}<span v-if="u.invoer" class="cs-invoer">{{ u.tekst ? ' ' : '' }}{{ u.invoer }}</span>{{ u.tekst || u.invoer ? '' : '&nbsp;' }}</div>
          <div v-if="!uitvoer.length" class="cs-uit">&nbsp;</div>
        </div>
      </div>
    </div>
    <p class="cs-zeg">{{ huidig?.zeg ?? '&nbsp;' }}</p>
  </div>
</template>

<style>
.cs {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 14px 32px;
  margin-top: 2px;
  align-items: start;
  container-type: inline-size;
}
/* Past de langste regel niet op 19px in het paneel, dan wordt de code iets kleiner (minimaal 14px). */
.cs-code {
  --paneel: calc((100cqw - 32px) * 0.535);
  font-family: var(--f-mono);
  font-size: min(19px, max(14px, calc((var(--paneel) - 28px) / (0.62 * var(--n) + 2.2))));
  line-height: 1.5;
  background: #F3EDDD;
  border-radius: var(--r-sm);
  padding: 12px 0;
}
.cs-regel {
  display: flex;
  padding: 0 16px 0 0;
  white-space: pre;
  border-left: 5px solid transparent;
  transition: background-color 0.25s ease, border-color 0.25s ease;
}
.cs-regel.is-nu {
  background: var(--c-sage);
  border-left-color: var(--c-forest);
}
.cs-nr {
  width: 2.2em;
  text-align: right;
  padding-right: 0.8em;
  color: var(--c-moss);
  flex: none;
  user-select: none;
}
.cs-bron b { font-weight: 700; color: var(--c-forest); }
.cs-tekst { color: var(--c-moss); }
.cs-commentaar { color: var(--c-moss); }
.cs-rechts { display: flex; flex-direction: column; gap: 14px; }
.cs-kop {
  font-size: 16px;
  font-weight: 700;
  color: var(--c-moss);
  margin-bottom: 6px;
}
.cs-vakjes { display: flex; flex-wrap: wrap; gap: 10px 12px; min-height: 66px; }
.cs-vak {
  display: flex;
  flex-direction: column;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.cs-vak.is-aan { opacity: 1; transform: none; }
.cs-naam {
  font-family: var(--f-mono);
  font-size: 15px;
  color: var(--c-forest);
  margin-bottom: 2px;
}
.cs-waarde {
  font-family: var(--f-mono);
  font-size: 22px;
  font-weight: 700;
  min-width: 64px;
  height: 42px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sage);
  color: var(--c-ink);
  border-radius: var(--r-sm);
  white-space: pre;
  transition: background-color 0.35s ease;
}
.cs-vak.is-nieuw .cs-waarde { background: var(--c-sunflower); }
.cs-scherm {
  font-family: var(--f-mono);
  font-size: 18px;
  line-height: 1.45;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm);
  padding: 10px 14px;
  min-height: 46px;
  white-space: pre-wrap;
}
.cs-invoer { color: var(--c-sunflower); }
.cs-uit.is-nieuw { font-weight: 700; }
.slidev-layout p.cs-zeg {
  grid-column: 1 / -1;
  font-size: 22px;
  line-height: 1.3;
  min-height: 2.6em;
  margin: 0;
  max-width: none;
}
.cs.is-smal { grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); }
.cs.is-smal .cs-code { --paneel: calc((100cqw - 32px) * 0.565); }

/* WCAG AA: moss haalt 4,5:1 op de codeachtergrond, niet op sage; op de huidige regel dus forest. */
.cs-regel.is-nu .cs-nr, .cs-regel.is-nu .cs-tekst, .cs-regel.is-nu .cs-commentaar { color: var(--c-forest); }

/* Telefoon (smalle stage op /vis/): code boven, variabelen eronder; code minstens 16px, en een
   lange regel schuift binnen het codepaneel in plaats van de hele dia breder te maken. */
@container dia (max-width: 700px) {
  .cs, .cs.is-smal { grid-template-columns: minmax(0, 1fr); gap: 14px; }
  .cs-code, .cs.is-smal .cs-code { --paneel: 100cqw; font-size: max(16px, min(19px, calc((var(--paneel) - 28px) / (0.62 * var(--n) + 2.2)))); overflow-x: auto; }
  .cs-naam { font-size: 16px; }
  /* een lange waarde (lijst, dictionary) loopt door op de volgende regel */
  .cs-vak { max-width: 100%; }
  .cs-waarde { white-space: pre-wrap; overflow-wrap: anywhere; height: auto; min-height: 42px; padding: 4px 12px; }
}
</style>
