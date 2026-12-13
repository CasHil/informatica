<script setup lang="ts">
/**
 * Een vraag stellen aan een feitenlijst, stap voor stap. Links de feiten, rechts de antwoorden.
 * De onderdelen rekenen het spoor zelf uit met hetzelfde zoekalgoritme als de Python-motor van
 * de les (past en zoek), dus het beeld klopt altijd met de code. Het beeld hangt alleen af van
 * het kliknummer, dus terugstappen en direct naar de slide springen werkt.
 *
 *   <VraagSpoor :doelen="[['ouder', 'sam', 'X']]" perFeit />
 *   <VraagSpoor :doelen="[['ouder', 'X', 'Y'], ['ouder', 'Y', 'Z']]" />
 *
 * Zet `clicks:` op de slide gelijk aan `aantalKlikken`: zonder `perFeit` één klik per ronde
 * (een ronde is: één doel aan alle feiten voorleggen), met `perFeit` één klik per feit.
 * Een woord met een hoofdletter is een variabele, een woord met een kleine letter is een vaste naam.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Antwoord = Record<string, string>

const props = withDefaults(defineProps<{
  /** Standaard: de stamboom van de les (acht feiten). */
  feiten?: string[][]
  doelen: string[][]
  perFeit?: boolean
  at?: number
}>(), { at: 1, feiten: () => [
    ['ouder', 'sam', 'noor'],
    ['ouder', 'sam', 'yara'],
    ['ouder', 'noor', 'daan'],
    ['ouder', 'noor', 'fenna'],
    ['ouder', 'yara', 'mees'],
    ['vrouw', 'noor'],
    ['vrouw', 'yara'],
    ['vrouw', 'fenna'],
  ] })

const { $clicks } = useSlideContext()

const isVariabele = (woord: string) => woord[0] === woord[0].toUpperCase()

function past(patroon: string[], feit: string[], antwoord: Antwoord): Antwoord | null {
  if (patroon.length !== feit.length) return null
  const nieuw: Antwoord = { ...antwoord }
  for (let i = 0; i < patroon.length; i++) {
    if (isVariabele(patroon[i])) {
      if (patroon[i] in nieuw) {
        if (nieuw[patroon[i]] !== feit[i]) return null
      }
      else {
        nieuw[patroon[i]] = feit[i]
      }
    }
    else if (patroon[i] !== feit[i]) {
      return null
    }
  }
  return nieuw
}

const tekst = (rij: string[]) => `${rij[0]}(${rij.slice(1).join(', ')})`

interface Rij { feit: string[]; nieuw: Antwoord | null; wijzigingen: string }
interface Ronde { n: number; antwoord: Antwoord; rijen: Rij[] }

const rondes = computed<Ronde[]>(() => {
  const uit: Ronde[] = []
  function zoek(n: number, antwoord: Antwoord) {
    if (n === props.doelen.length) return
    const rijen: Rij[] = props.feiten.map((feit) => {
      const nieuw = past(props.doelen[n], feit, antwoord)
      const wijzigingen = nieuw
        ? Object.keys(nieuw).filter(s => !(s in antwoord)).map(s => `${s} = ${nieuw[s]}`).join(', ')
        : ''
      return { feit, nieuw, wijzigingen }
    })
    uit.push({ n, antwoord, rijen })
    for (const rij of rijen) {
      if (rij.nieuw) zoek(n + 1, rij.nieuw)
    }
  }
  zoek(0, {})
  return uit
})

const stappen = computed(() => {
  const uit: { r: number; k: number }[] = [{ r: 0, k: 0 }]
  rondes.value.forEach((ronde, r) => {
    if (props.perFeit) {
      for (let k = 1; k <= ronde.rijen.length; k++) uit.push({ r, k })
    }
    else {
      uit.push({ r, k: ronde.rijen.length })
    }
  })
  return uit
})

/** Het aantal klikken dat de slide nodig heeft (voor `clicks:` in de frontmatter). */
const aantalKlikken = computed(() => stappen.value.length - 1)
defineExpose({ aantalKlikken })

const stap = computed(() => {
  const s = ($clicks.value ?? 0) - props.at + 1
  return stappen.value[Math.min(Math.max(0, s), stappen.value.length - 1)]
})
const ronde = computed(() => rondes.value[stap.value.r])

const vult = (woord: string, antwoord: Antwoord) =>
  woord in antwoord ? antwoord[woord] : woord

const zoeknu = computed(() =>
  tekst(props.doelen[ronde.value.n].map(w => vult(w, ronde.value.antwoord))))

const bekend = computed(() => Object.entries(ronde.value.antwoord).map(([s, w]) => `${s} = ${w}`).join(', '))

/** Antwoorden die klaar zijn: van afgeronde rondes en van het deel van deze ronde dat al getoond is. */
const antwoorden = computed(() => {
  const uit: string[] = []
  const laatste = props.doelen.length - 1
  rondes.value.forEach((r, i) => {
    if (r.n !== laatste || i > stap.value.r) return
    const tot = i < stap.value.r ? r.rijen.length : stap.value.k
    for (let j = 0; j < tot; j++) {
      const nieuw = r.rijen[j].nieuw
      if (nieuw) uit.push(Object.entries(nieuw).map(([s, w]) => `${s} = ${w}`).join(', '))
    }
  })
  return uit
})

const klaar = computed(() => stap.value.r === rondes.value.length - 1
  && stap.value.k === rondes.value[rondes.value.length - 1].rijen.length)
</script>

<template>
  <div class="vq">
    <div class="vq-vraag">
      <span
        v-for="(doel, i) in doelen"
        :key="i"
        class="vq-doel"
        :class="{ 'is-nu': i === ronde.n }"
      >{{ tekst(doel) }}<span v-if="i < doelen.length - 1" class="vq-komma">,</span></span>
    </div>
    <div v-if="doelen.length > 1" class="vq-nu">
      <template v-if="bekend">Bekend: <b>{{ bekend }}</b>. </template>
      Zoek nu: <b>{{ zoeknu }}</b>
    </div>
    <div class="vq-kolommen">
      <div class="vq-feiten">
        <div
          v-for="(rij, i) in ronde.rijen"
          :key="i"
          class="vq-feit"
          :class="{
            'is-open': i >= stap.k,
            'is-past': i < stap.k && rij.nieuw,
            'is-niet': i < stap.k && !rij.nieuw,
            'is-nu': perFeit && i === stap.k - 1,
          }"
        >
          <span class="vq-tekst">{{ tekst(rij.feit) }}</span>
          <span v-if="i < stap.k" class="vq-uitslag">
            <template v-if="rij.nieuw">past<template v-if="rij.wijzigingen">: {{ rij.wijzigingen }}</template></template>
            <template v-else>past niet</template>
          </span>
        </div>
      </div>
      <div class="vq-antwoorden">
        <div class="vq-kop">Antwoorden</div>
        <div v-for="(a, i) in antwoorden" :key="i" class="vq-antwoord">{{ a }}</div>
        <div v-if="!antwoorden.length" class="vq-leeg">{{ klaar ? 'geen antwoord' : 'nog geen' }}</div>
        <div v-else-if="klaar" class="vq-klaar">klaar: {{ antwoorden.length }} {{ antwoorden.length === 1 ? 'antwoord' : 'antwoorden' }}</div>
      </div>
    </div>
  </div>
</template>

<style>
.vq { margin-top: 12px; font-family: var(--f-mono); color: var(--c-ink); }
.vq-vraag { font-size: 26px; font-weight: 700; display: flex; gap: 10px; flex-wrap: wrap; }
.vq-doel { padding: 2px 10px; border-radius: var(--r-sm); color: var(--c-moss); }
.vq-doel.is-nu { background: var(--c-sunflower); color: var(--c-ink); }
.vq-komma { color: var(--c-moss); margin-left: 2px; }
.vq-nu { font-family: var(--f-sans); font-size: 22px; margin-top: 8px; min-height: 30px; }
.vq-kolommen { display: flex; gap: 40px; margin-top: 12px; align-items: flex-start; }
.vq-feiten { display: flex; flex-direction: column; gap: 3px; min-width: 430px; }
.vq-feit {
  display: flex; align-items: center; justify-content: space-between; gap: 18px;
  font-size: 20px; line-height: 1; padding: 5px 12px; border-radius: var(--r-sm);
  border-left: 6px solid var(--c-sage); background: #F3EDDD;
  transition: background-color 0.3s ease, opacity 0.3s ease;
}
.vq-feit.is-past { background: var(--c-sage); border-left-color: var(--c-forest); font-weight: 700; }
.vq-feit.is-niet { color: #5f5d84; border-left-style: dashed; border-left-color: #5f5d84; }
.vq-feit.is-niet .vq-tekst { color: #5f5d84; }
.vq-feit.is-nu { box-shadow: 0 0 0 3px var(--c-sunflower); }
.vq-uitslag { font-family: var(--f-sans); font-size: 18px; font-weight: 700; color: var(--c-forest); }
.vq-feit.is-niet .vq-uitslag { color: var(--c-moss); font-weight: 400; }
.vq-antwoorden { flex: 1; display: flex; flex-direction: column; gap: 6px; }
.vq-kop { font-family: var(--f-sans); font-size: 18px; font-weight: 700; color: var(--c-moss); }
.vq-antwoord {
  font-size: 20px; padding: 5px 12px; border-radius: var(--r-sm); white-space: nowrap;
  background: var(--c-forest); color: var(--c-cream); animation: vq-in 0.3s ease;
}
.vq-leeg { font-family: var(--f-sans); font-size: 20px; color: var(--c-moss); }
.vq-klaar { font-family: var(--f-sans); font-size: 20px; font-weight: 700; color: var(--c-forest); margin-top: 4px; }
@keyframes vq-in { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
@container dia (max-width: 700px) {
  .vq { margin-top: 6px; }
  .vq-vraag { font-size: 22px; }
  .vq-nu { font-size: 20px; }
  .vq-kolommen { flex-direction: column; gap: 14px; align-items: stretch; }
  .vq-feiten { min-width: 0; }
  .vq-feit { flex-wrap: wrap; gap: 4px 12px; font-size: 18px; line-height: 1.2; }
  .vq-uitslag { font-size: 16px; }
  .vq-antwoord { white-space: normal; overflow-wrap: anywhere; font-size: 18px; }
  .vq-kop { font-size: 16px; }
  .vq-leeg, .vq-klaar { font-size: 18px; }
}
</style>
