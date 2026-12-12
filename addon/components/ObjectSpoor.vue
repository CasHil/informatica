<script setup lang="ts">
/**
 * Een programma met klassen stap voor stap uitvoeren. Links de code met de regel die nu draait,
 * rechts elk object als een kaart met zijn attributen. Aan een kaart hangen naamkaartjes:
 * de namen waarmee het programma bij dat object kan (het naamkaartje uit D1.13). Tijdens een
 * methode hangt er een geel kaartje `self` aan het object waar de methode voor werkt.
 * Eén klik per stap. Het beeld hangt alleen af van het kliknummer.
 * Dit onderdeel staat in D1.26 en D1.27 (zelfde bestand).
 *
 *   const stappen = [
 *     { regel: 1, zeg: 'class: Python onthoudt de mal.' },
 *     { regel: 6, maak: { id: 'a', klasse: 'Speler' }, hang: { self: 'a' }, wacht: [6], zeg: '...' },
 *     { regel: 3, zet: { a: { naam: '"Noor"' } }, wacht: [6], zeg: '...' },
 *     { regel: 6, hang: { self: null, noor: 'a' }, zeg: '...' },
 *     { regel: 7, uit: 'Noor', zeg: '...' },
 *   ]
 *   <ObjectSpoor :code="code" :stappen="stappen" />
 *
 * Zet `clicks:` op de slide gelijk aan het aantal stappen.
 * - `regel`: de regel die in deze stap wordt uitgevoerd (vanaf 1).
 * - `maak`: er komt een nieuw, leeg object bij: { id, klasse }.
 * - `zet`: attributen die een waarde krijgen, per object-id. Tekst schrijf je met aanhalingstekens
 *   erin. Een attribuut dat een ander object vasthoudt: { naar: 'b' }. Een lijst objecten:
 *   [{ naar: 'b' }, { naar: 'c' }]. Een lege lijst: [].
 * - `hang`: naamkaartjes die aan een object komen te hangen (naam: object-id) of verdwijnen (naam: null).
 *   Een naam die met `self` begint, is het gele kaartje van een methode (`self2` toont ook "self").
 * - `vars`: losse vakjes (parameters, gewone variabelen). Waarde null haalt het vakje weg.
 * - `wacht`: regels met een bladwijzer in deze stap (de aanroep die op een methode wacht).
 * - `geeft`: de waarde die met return teruggaat. `uit`: tekst op het scherm. `zeg`: de hardop-denkzin.
 * Prop `nummers`: geef elke kaart een nummer (nodig zodra een object een ander object vasthoudt).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Verwijzing = { naar: string }
type Waarde = string | number | boolean | Verwijzing | Verwijzing[]
interface Stap {
  regel?: number
  maak?: { id: string; klasse: string } | { id: string; klasse: string }[]
  zet?: Record<string, Record<string, Waarde>>
  hang?: Record<string, string | null>
  vars?: Record<string, string | number | boolean | null>
  wacht?: number[]
  geeft?: string
  uit?: string
  zeg?: string
}
interface Kaart { id: string; klasse: string; nr: number; attrs: Record<string, Waarde>; nieuw: string[]; vers: boolean }

const props = withDefaults(defineProps<{
  code: string
  stappen: Stap[]
  at?: number
  /** Toon een nummer op elke kaart. */
  nummers?: boolean
  /** Kleinere code, voor programma's van meer dan twaalf regels. */
  klein?: boolean
}>(), { at: 1 })

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.stappen.length))
const regels = computed(() => props.code.replace(/\n$/, '').split('\n'))
const huidig = computed(() => (stap.value ? props.stappen[stap.value - 1] : undefined))
const lijst = <T,>(x: T | T[] | undefined): T[] => (x === undefined ? [] : Array.isArray(x) ? x : [x])

/** Speel alle stappen tot en met de huidige na. */
const toestand = computed(() => {
  const kaarten: Kaart[] = []
  const kaartjes: Record<string, string> = {}
  const vars: Record<string, string | number | boolean> = {}
  let varsNieuw: string[] = []
  let kaartjesNieuw: string[] = []
  props.stappen.slice(0, stap.value).forEach((s) => {
    kaarten.forEach((k) => { k.nieuw = []; k.vers = false })
    varsNieuw = []
    kaartjesNieuw = []
    for (const m of lijst(s.maak))
      kaarten.push({ id: m.id, klasse: m.klasse, nr: kaarten.length + 1, attrs: {}, nieuw: [], vers: true })
    for (const [id, attrs] of Object.entries(s.zet ?? {})) {
      const k = kaarten.find(x => x.id === id)
      if (!k) continue
      for (const [n, w] of Object.entries(attrs)) { k.attrs[n] = w; k.nieuw.push(n) }
    }
    for (const [naam, id] of Object.entries(s.hang ?? {})) {
      if (id === null) delete kaartjes[naam]
      else { kaartjes[naam] = id; kaartjesNieuw.push(naam) }
    }
    for (const [n, w] of Object.entries(s.vars ?? {})) {
      if (w === null) delete vars[n]
      else { vars[n] = w; varsNieuw.push(n) }
    }
  })
  return { kaarten, kaartjes, vars, varsNieuw, kaartjesNieuw }
})

const heeftVars = computed(() => props.stappen.some(s => s.vars))
const uitvoer = computed(() => {
  const uit: { tekst: string; nieuw: boolean }[] = []
  props.stappen.slice(0, stap.value).forEach((s, i) => {
    if (s.uit !== undefined)
      for (const t of String(s.uit).split('\n')) uit.push({ tekst: t, nieuw: i === stap.value - 1 })
  })
  return uit
})

const isSelf = (naam: string) => naam.startsWith('self')
const toonNaam = (naam: string) => naam.replace(/\d+$/, '')
function kaartjesVan(id: string) {
  return Object.entries(toestand.value.kaartjes)
    .filter(([, doel]) => doel === id)
    .map(([naam]) => ({ naam, self: isSelf(naam), nieuw: toestand.value.kaartjesNieuw.includes(naam) }))
}
const nrVan = (id: string) => toestand.value.kaarten.find(k => k.id === id)?.nr ?? '?'
const isVerwijzing = (w: Waarde): w is Verwijzing => typeof w === 'object' && !Array.isArray(w)
function tekst(w: Waarde) {
  if (w === true) return 'True'
  if (w === false) return 'False'
  return String(w)
}

const WOORDEN = /\b(class|def|return|if|elif|else|while|for|in|not|and|or|True|False|None|import|from|pass)\b/g
function kleur(regel: string) {
  const veilig = regel.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const delen = veilig.split(/("[^"]*"|'[^']*')/)
  let uit = ''
  for (let i = 0; i < delen.length; i++) {
    if (i % 2) { uit += `<span class="os-tekst">${delen[i]}</span>`; continue }
    const hek = delen[i].indexOf('#')
    if (hek >= 0) {
      uit += delen[i].slice(0, hek).replace(WOORDEN, '<b>$1</b>')
      return `${uit}<span class="os-commentaar">${delen[i].slice(hek)}${delen.slice(i + 1).join('')}</span>`
    }
    uit += delen[i].replace(WOORDEN, '<b>$1</b>')
  }
  return uit
}
</script>

<template>
  <div class="os" :class="{ 'is-klein': klein }">
    <div class="os-code">
      <div
        v-for="(r, i) in regels"
        :key="i"
        class="os-regel"
        :class="{ 'is-nu': huidig?.regel === i + 1, 'is-bladwijzer': huidig?.wacht?.includes(i + 1) }"
      >
        <span class="os-nr">{{ huidig?.wacht?.includes(i + 1) ? '↩' : i + 1 }}</span>
        <span class="os-bron" v-html="kleur(r) || '&nbsp;'" />
        <span v-if="huidig?.regel === i + 1 && huidig?.geeft !== undefined" class="os-geeft">{{ huidig.geeft }}</span>
      </div>
    </div>
    <div class="os-rechts">
      <div class="os-blok">
        <div class="os-kop">Objecten{{ toestand.kaarten.length ? '' : ': nog geen' }}</div>
        <div class="os-kaarten">
          <div
            v-for="k in toestand.kaarten"
            :key="k.id"
            class="os-plek"
          >
            <div class="os-kaartjes">
              <span
                v-for="t in kaartjesVan(k.id)"
                :key="t.naam"
                class="os-kaartje"
                :class="{ 'is-self': t.self, 'is-nieuw': t.nieuw }"
              >{{ toonNaam(t.naam) }}</span>
            </div>
            <div class="os-kaart" :class="{ 'is-bezig': kaartjesVan(k.id).some(t => t.self), 'is-vers': k.vers }">
              <div class="os-klasse">
                <span>{{ k.klasse }}</span>
                <span v-if="nummers" class="os-nummer">{{ k.nr }}</span>
              </div>
              <div
                v-for="(w, n) in k.attrs"
                :key="n"
                class="os-attr"
                :class="{ 'is-nieuw': k.nieuw.includes(String(n)) }"
              >
                <span class="os-attrnaam">{{ n }}</span>
                <span class="os-attrwaarde">
                  <template v-if="Array.isArray(w)">
                    <span>[</span>
                    <template v-for="(v, j) in w" :key="j">
                      <span v-if="j">,&nbsp;</span>
                      <span class="os-nummer">{{ nrVan(v.naar) }}</span>
                    </template>
                    <span>]</span>
                  </template>
                  <span v-else-if="isVerwijzing(w)" class="os-nummer">{{ nrVan(w.naar) }}</span>
                  <template v-else>{{ tekst(w) }}</template>
                </span>
              </div>
              <div v-if="!Object.keys(k.attrs).length" class="os-attr is-leeg">nog leeg</div>
            </div>
          </div>
        </div>
      </div>
      <div class="os-onder" :class="{ 'is-twee': heeftVars }">
      <div v-if="heeftVars" class="os-blok">
        <div class="os-kop">Losse vakjes</div>
        <div class="os-vakjes">
          <div
            v-for="(w, n) in toestand.vars"
            :key="n"
            class="os-vak"
            :class="{ 'is-nieuw': toestand.varsNieuw.includes(String(n)) }"
          >
            <span class="os-vaknaam">{{ n }}</span>
            <span class="os-vakwaarde">{{ tekst(w) }}</span>
          </div>
        </div>
      </div>
      <div class="os-blok">
        <div class="os-kop">Uitvoer</div>
        <div class="os-scherm">
          <div v-for="(u, i) in uitvoer" :key="i" class="os-uit" :class="{ 'is-nieuw': u.nieuw }">{{ u.tekst || '&nbsp;' }}</div>
          <div v-if="!uitvoer.length" class="os-uit">&nbsp;</div>
        </div>
      </div>
      </div>
    </div>
    <p class="os-zeg">{{ huidig?.zeg ?? '&nbsp;' }}</p>
  </div>
</template>

<style>
.os {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: 10px 26px;
  align-items: start;
}
.os-code {
  font-family: var(--f-mono);
  font-size: 18px;
  line-height: 1.5;
  background: #F3EDDD;
  border-radius: var(--r-sm);
  padding: 10px 0;
}
.os.is-klein .os-code { font-size: 16px; line-height: 1.4; padding: 8px 0; }
.os-regel {
  display: flex;
  align-items: center;
  padding: 0 10px 0 0;
  white-space: pre;
  border-left: 5px solid transparent;
  transition: background-color 0.25s ease, border-color 0.25s ease;
}
.os-regel.is-bladwijzer { border-left-color: var(--c-sunflower); }
.os-regel.is-nu { background: var(--c-sage); border-left-color: var(--c-forest); }
.os-nr {
  width: 2em;
  text-align: right;
  padding-right: 0.6em;
  color: var(--c-moss);
  flex: none;
  user-select: none;
}
.os-regel.is-bladwijzer .os-nr { color: var(--c-ink); opacity: 1; font-weight: 700; }
.os-regel.is-bladwijzer .os-bron { box-shadow: inset 0 -3px 0 var(--c-sunflower); }
.os-bron b { font-weight: 700; color: var(--c-forest); }
.os-tekst { color: var(--c-moss); }
.os-commentaar { color: var(--c-moss); }
.os-geeft {
  margin-left: 0.8em;
  padding: 0 0.45em;
  background: var(--c-sunflower);
  color: var(--c-ink);
  font-weight: 700;
  border-radius: var(--r-sm);
  line-height: 1.3;
}
.os-rechts { display: flex; flex-direction: column; gap: 8px; }
.os-kop { font-size: 15px; font-weight: 700; color: var(--c-moss); margin-bottom: 3px; }
.os-kaarten { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px 12px; min-height: 124px; align-items: start; }
.os-plek { display: flex; flex-direction: column; animation: os-in 0.3s ease; }
@keyframes os-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
.os-kaartjes { display: flex; gap: 4px; min-height: 25px; align-items: flex-end; padding-left: 6px; white-space: nowrap; }
.os-kaartje {
  font-family: var(--f-mono);
  font-size: 15px;
  font-weight: 700;
  line-height: 1;
  padding: 4px 7px 5px;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm) var(--r-sm) 0 0;
}
.os-kaartje.is-self { background: var(--c-sunflower); color: var(--c-ink); }
.os-kaart {
  border: 2px solid var(--c-moss);
  border-radius: var(--r-sm);
  background: var(--c-cream);
  overflow: hidden;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}
.os-kaart.is-bezig { border-color: var(--c-sunflower); box-shadow: 0 0 0 2px var(--c-sunflower); }
.os-klasse {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 700;
  color: var(--c-forest);
  background: var(--c-sage);
  padding: 3px 9px;
}
.os-nummer {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 4px;
  border-radius: 10px;
  background: var(--c-forest);
  color: var(--c-cream);
  font-family: var(--f-mono);
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
}
.os-attr {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  font-family: var(--f-mono);
  font-size: 18px;
  line-height: 1.2;
  padding: 3px 9px;
  transition: background-color 0.35s ease;
}
.os-attr.is-nieuw { background: var(--c-sunflower); }
.os-attr.is-leeg { font-family: var(--f-sans); font-size: 14px; color: var(--c-moss); }
.os-attrnaam { color: var(--c-forest); }
.os-attrwaarde { font-weight: 700; color: var(--c-ink); display: inline-flex; align-items: center; white-space: pre; }
.os-vakjes { display: flex; flex-wrap: wrap; gap: 6px 12px; min-height: 45px; }
.os-vak { display: flex; flex-direction: column; }
.os-vaknaam { font-family: var(--f-mono); font-size: 13px; color: var(--c-forest); }
.os-vakwaarde {
  font-family: var(--f-mono);
  font-size: 17px;
  font-weight: 700;
  min-width: 52px;
  height: 28px;
  padding: 0 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sage);
  color: var(--c-ink);
  border-radius: var(--r-sm);
  white-space: pre;
  transition: background-color 0.35s ease;
}
.os-vak.is-nieuw .os-vakwaarde { background: var(--c-sunflower); }
.os-scherm {
  font-family: var(--f-mono);
  font-size: 17px;
  line-height: 1.4;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm);
  padding: 6px 12px;
  min-height: 36px;
  white-space: pre-wrap;
}
.os-uit.is-nieuw { font-weight: 700; }
.slidev-layout p.os-zeg {
  grid-column: 1 / -1;
  font-size: 20px;
  line-height: 1.3;
  min-height: 2.6em;
  margin: 0;
  max-width: none;
}
.os-onder { display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px 12px; }
.os-onder.is-twee { grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); }

/* WCAG AA: moss haalt 4,5:1 op de codeachtergrond, niet op sage; op de huidige regel dus forest. */
.os-regel.is-nu .os-nr, .os-regel.is-nu .os-tekst, .os-regel.is-nu .os-commentaar { color: var(--c-forest); }

/* Telefoon (smalle stage op /vis/): code boven, objecten eronder; geen tekst onder 16px. */
@container dia (max-width: 700px) {
  .os { grid-template-columns: minmax(0, 1fr); gap: 14px; }
  .os-code { overflow-x: auto; }
  .os-kop, .os-kaartje, .os-klasse, .os-nummer, .os-attr, .os-attr.is-leeg, .os-vaknaam { font-size: 16px; }
}
</style>
