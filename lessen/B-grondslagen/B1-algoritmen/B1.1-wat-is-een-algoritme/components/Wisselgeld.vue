<script setup lang="ts">
/**
 * Het wisselgeld-algoritme stap voor stap, één klik per denkstap. Links het algoritme in
 * woorden met de stap die nu wordt uitgevoerd. Rechts het bedrag dat nog terug moet, de
 * munten met de munt die de kassa nu vasthoudt, en de munten die al gegeven zijn.
 * Het beeld hangt alleen af van het kliknummer: terugstappen en direct naar de slide
 * springen geven hetzelfde beeld.
 *
 *   <Wisselgeld :bedrag="140" />        zet `clicks:` op het aantal stappen (140 cent: 8)
 *   <Wisselgeld :bedrag="85" stil />    alleen de munten en het bedrag, zonder algoritme
 *
 * Het aantal stappen is 2 + het aantal keer dat de kassa een munt bekijkt.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  bedrag?: number
  munten?: number[]
  at?: number
  /** Toon alleen de munten en het bedrag: geen algoritme, geen stappen. */
  stil?: boolean
}>(), {
  bedrag: 140,
  munten: () => [200, 100, 50, 20, 10, 5],
  at: 1,
  stil: false,
})

const plan = [
  'Neem de grootste munt.',
  'Zolang er nog iets terug moet:',
  'Past de munt? Geef hem en trek hem af.',
  'Past hij niet? Neem de volgende munt.',
]

interface Beeld {
  regel: number | null
  rest: number
  munt: number | null
  gegeven: number[]
  gedachte: string
}

function naam(m: number) {
  return m >= 100 ? `${m / 100} euro` : `${m} cent`
}

const beelden = computed<Beeld[]>(() => {
  const m = props.munten
  let rest = props.bedrag
  let i = 0
  const gegeven: number[] = []
  const uit: Beeld[] = [{ regel: null, rest, munt: null, gegeven: [], gedachte: `Ik moet ${rest} cent teruggeven.` }]
  uit.push({ regel: 1, rest, munt: 0, gegeven: [], gedachte: `Ik neem de grootste munt: ${naam(m[0])}.` })
  let veilig = 0
  while (rest > 0 && i < m.length && veilig++ < 60) {
    if (m[i] <= rest) {
      gegeven.push(m[i])
      rest -= m[i]
      uit.push({ regel: 3, rest, munt: i, gegeven: [...gegeven],
        gedachte: `Nog ${rest + m[i]} terug. Past ${naam(m[i])}? Ja: ik geef hem. Nog ${rest} terug.` })
    }
    else {
      const was = i
      i++
      uit.push({ regel: 4, rest, munt: i < m.length ? i : null, gegeven: [...gegeven],
        gedachte: `Nog ${rest} terug. Past ${naam(m[was])}? Nee: ik neem ${i < m.length ? naam(m[i]) : 'een volgende munt, maar die is er niet'}.` })
    }
  }
  uit.push({ regel: 2, rest, munt: null, gegeven: [...gegeven],
    gedachte: rest === 0
      ? `Er hoeft niets meer terug: klaar. Uitvoer: ${gegeven.join(', ')}.`
      : `Er moet nog ${rest} terug, maar er is geen munt meer over.` })
  return uit
})

const { $clicks } = useSlideContext()
const stap = computed(() => props.stil
  ? 0
  : Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), beelden.value.length - 1))
const beeld = computed(() => beelden.value[stap.value])
/** Munten links van de munt in de hand zijn al afgevallen: te groot. */
const voorbij = computed(() => {
  for (let s = stap.value; s >= 0; s--) {
    const m = beelden.value[s].munt
    if (m !== null) return m
  }
  return 0
})
const klaar = computed(() => !props.stil && stap.value === beelden.value.length - 1)

function cijfer(m: number) {
  return m >= 100 ? String(m / 100) : String(m)
}
function eenheid(m: number) {
  return m >= 100 ? 'euro' : 'cent'
}
</script>

<template>
  <div class="wg" :class="{ 'is-stil': stil }">
    <ol v-if="!stil" class="wg-plan">
      <li v-for="(r, i) in plan" :key="i" :class="{ 'is-nu': beeld.regel === i + 1, 'is-in': i >= 2 }">
        {{ r }}
      </li>
    </ol>
    <div class="wg-rechts">
      <div class="wg-rest">
        <span class="wg-label">Nog terug</span>
        <span class="wg-bedrag">{{ beeld.rest }}<small> cent</small></span>
      </div>
      <div class="wg-label">Munten in de la</div>
      <div class="wg-munten">
        <div
          v-for="(m, i) in munten"
          :key="m"
          class="wg-munt"
          :class="{
            'is-hand': beeld.munt === i,
            'is-voorbij': !stil && stap > 0 && i < voorbij && !klaar,
          }"
        >
          <b>{{ cijfer(m) }}</b><small>{{ eenheid(m) }}</small>
        </div>
      </div>
      <div class="wg-label">Gegeven</div>
      <div class="wg-gegeven">
        <div v-for="(m, i) in beeld.gegeven" :key="i" class="wg-munt is-gegeven">
          <b>{{ cijfer(m) }}</b><small>{{ eenheid(m) }}</small>
        </div>
        <span v-if="!beeld.gegeven.length" class="wg-leeg">nog niets</span>
      </div>
    </div>
    <p v-if="!stil" class="wg-gedachte">{{ beeld.gedachte }}</p>
  </div>
</template>

<style>
.wg {
  display: grid;
  grid-template-columns: 360px 1fr;
  gap: 8px 36px;
  margin-top: 6px;
  align-items: start;
}
.wg.is-stil { grid-template-columns: 1fr; }
.slidev-layout ol.wg-plan {
  list-style: decimal;
  margin: 0;
  padding: 10px 12px 10px 2.2em;
  background: #EDE5D0;
  border-radius: var(--r-sm);
  font-size: 20px;
  line-height: 1.35;
}
.slidev-layout ol.wg-plan > li {
  margin: 4px 0;
  padding: 4px 8px;
  border-left: 5px solid transparent;
  border-radius: 0 var(--r-sm) var(--r-sm) 0;
  transition: background-color 0.25s ease, border-color 0.25s ease;
}
.slidev-layout ol.wg-plan > li.is-in { margin-left: 22px; }
.slidev-layout ol.wg-plan > li.is-nu {
  background: var(--c-sage);
  border-left-color: var(--c-forest);
}
.wg-rechts { display: flex; flex-direction: column; gap: 4px; }
.wg-label { font-size: 16px; font-weight: 700; color: var(--c-moss); }
.wg-rest { display: flex; align-items: baseline; gap: 14px; margin-bottom: 6px; }
.wg-bedrag {
  font-size: 44px;
  font-weight: 900;
  color: var(--c-forest);
  font-variant-numeric: tabular-nums;
}
.wg-bedrag small { font-size: 20px; font-weight: 700; }
.wg-munten, .wg-gegeven { display: flex; gap: 8px; min-height: 64px; align-items: center; margin-bottom: 4px; }
.wg-munt {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: var(--c-sage);
  color: var(--c-ink);
  line-height: 1;
  transition: background-color 0.3s ease, color 0.3s ease, opacity 0.3s ease, transform 0.3s ease;
}
.wg-munt b { font-size: 22px; font-weight: 900; }
.wg-munt small { font-size: 12px; font-weight: 700; margin-top: 2px; }
.wg-munt.is-hand {
  background: var(--c-forest);
  color: var(--c-cream);
  transform: translateY(-5px);
}
.wg-munt.is-voorbij { background: transparent; color: #625F55; outline: 2px dashed #625F55; outline-offset: -2px; }
.wg-munt.is-gegeven { background: var(--c-sunflower); }
.wg-leeg { font-size: 18px; color: var(--c-moss); }
.slidev-layout p.wg-gedachte {
  grid-column: 1 / -1;
  font-size: 22px;
  line-height: 1.3;
  min-height: 2.6em;
  margin: 4px 0 0;
  max-width: none;
}
@container dia (max-width: 700px) {
  .wg { grid-template-columns: 1fr; }
  .wg-munten, .wg-gegeven { flex-wrap: wrap; }
  .wg-munt small { font-size: 16px; }
  .wg-munt { width: 64px; height: 64px; }
}
</style>
