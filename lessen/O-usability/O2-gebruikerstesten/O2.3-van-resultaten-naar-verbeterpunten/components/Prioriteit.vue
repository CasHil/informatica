<script setup lang="ts">
/**
 * De probleemmatrix van de test van Leenbox: van twaalf notities naar een volgorde.
 * Vijf toestanden. Het beeld hangt alleen af van `start` plus het kliknummer.
 *
 *   0  de twaalf notities
 *   1  de matrix: per probleem een rij, een stip bij elke tester die het probleem tegenkwam
 *   2  het aantal testers per probleem ("4 van 5")
 *   3  de ernst (1 tot 4)
 *   4  de score (ernst keer aantal testers); de rijen schuiven op volgorde van de score
 *   5  de bovenste drie plus de ramp (ernst 4) gaan mee; wat we aanpakken licht op, de rest wordt grijs
 *
 *   <Prioriteit :start="2" />    slide met `clicks: 2`: toestand 2, 3, 4
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'
import { vind } from '../../../../../addon/gedeeld/vind'

const stageB = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960)) // 960 in the deck
const smal = computed(() => stageB.value < 700)
const props = withDefaults(defineProps<{ start?: number }>(), { start: 0 })
const { $clicks } = useSlideContext()
const toestand = computed(() => Math.max(0, Math.min(5, props.start + ($clicks.value ?? 0))))

const testers = ['Sam', 'Noor', 'Daan', 'Yara', 'Mo']
const notities = [
  'Sam, taak 1: zoekt 40 s naar Reserveer',
  'Daan, taak 1: zoekt 90 s, geeft op',
  'Yara, taak 1: zoekt 35 s naar Reserveer',
  'Mo, taak 1: zoekt 30 s naar Reserveer',
  'Sam, taak 1: tikt twee keer, ziet niets',
  'Yara, taak 1: tikt twee keer, krijgt er twee',
  'Sam, taak 2: de klok? "Vast een wekker", geeft op',
  'Daan, taak 2: tikt niet op de klok, geeft op',
  'Mo, taak 2: "De klok is de tijd", geeft op',
  'Noor, taak 3: "Wat een lelijke kleur"',
  'Mo, taak 3: verkeerde reservering meteen weg',
  'Alle vijf: zoeken 2 tot 3 s naar Mijn leningen',
]
const problemen = [
  { l: 'A', naam: 'Reserveerknop staat buiten beeld, onder aan de pagina', wie: [0, 2, 3, 4], ernst: 3 },
  { l: 'B', naam: 'Klok betekent "verlengen" niet', wie: [0, 2, 4], ernst: 3 },
  { l: 'C', naam: 'Reserveren geeft geen teken', wie: [0, 3], ernst: 2 },
  { l: 'D', naam: 'Kleur is lelijk', wie: [1], ernst: 1 },
  { l: 'E', naam: 'Afzeggen zonder vraag vooraf', wie: [4], ernst: 4 },
  { l: 'F', naam: 'Tabblad Mijn leningen valt niet op', wie: [0, 1, 2, 3, 4], ernst: 1 },
].map((p) => ({ ...p, score: p.ernst * p.wie.length }))

// Volgorde op score, bij gelijke score gaat de ernst voor (zoals in P.10).
const volgorde = problemen.toSorted((a, b) => b.score - a.score || b.ernst - a.ernst).map((p) => p.l)
const plek = (l: string) => (toestand.value >= 4 ? volgorde.indexOf(l) : problemen.findIndex((p) => p.l === l))
// De bovenste drie, plus elke ramp (ernst 4) die daar niet in staat.
const aanpakken = (l: string) => volgorde.indexOf(l) < 3 || vind(problemen, (p) => p.l === l).ernst === 4
const RIJ = computed(() => (smal.value ? 86 : 46)) // narrow: every row is a card of two lines
</script>

<template>
  <div class="pr">
    <div v-if="toestand === 0" class="pr-notities">
      <div v-for="(n, i) in notities" :key="i" class="pr-notitie"><b>{{ i + 1 }}</b><span>{{ n }}</span></div>
    </div>
    <div v-else class="pr-matrix" :style="{ height: 34 + problemen.length * RIJ + 'px' }">
      <div class="pr-kop">
        <span v-for="t in testers" :key="t" class="pr-tester">{{ t }}</span>
        <span class="pr-k" :class="{ 'is-zicht': toestand >= 2 }">Testers</span>
        <span class="pr-k" :class="{ 'is-zicht': toestand >= 3 }">Ernst</span>
        <span class="pr-k" :class="{ 'is-zicht': toestand >= 4 }">Score</span>
      </div>
      <div
        v-for="p in problemen" :key="p.l" class="pr-rij"
        :class="{ 'is-ramp': toestand >= 5 && p.ernst === 4, 'is-grijs': toestand >= 5 && !aanpakken(p.l) }"
        :style="{ top: 34 + plek(p.l) * RIJ + 'px', height: RIJ - 6 + 'px' }"
      >
        <span class="pr-letter">{{ p.l }}</span>
        <span class="pr-naam">{{ p.naam }}</span>
        <span v-for="(t, i) in testers" :key="t" class="pr-cel"><i :class="{ 'is-aan': p.wie.includes(i) }" /></span>
        <span class="pr-k" :class="{ 'is-zicht': toestand >= 2 }">{{ p.wie.length }} van 5</span>
        <span class="pr-k pr-ernst" :class="{ 'is-zicht': toestand >= 3 }">{{ p.ernst }}</span>
        <span class="pr-k pr-score" :class="{ 'is-zicht': toestand >= 4 }">{{ p.score }}</span>
      </div>
    </div>
  </div>
</template>

<style>
.pr { margin-top: 6px; }
.pr-notities { display: grid; grid-template-columns: 1fr 1fr; gap: 5px 14px; }
.pr-notitie { display: flex; gap: 10px; align-items: baseline; padding: 5px 10px; border-radius: var(--r-sm); background: var(--c-track); font-size: 18px; line-height: 1.2; min-height: 40px; }
.pr-notitie b { color: var(--c-forest); min-width: 1.4em; }
.pr-matrix { position: relative; width: 846px; }
.pr-kop, .pr-rij { position: absolute; left: 0; right: 0; display: grid; grid-template-columns: 34px 296px repeat(5, 54px) 84px 62px 62px; align-items: center; }
.pr-kop { top: 0; height: 30px; font-size: 16px; font-weight: 700; color: var(--c-forest); border-bottom: 2px solid var(--c-forest); }
.pr-kop .pr-tester:first-child { grid-column: 3; }
.pr-tester { text-align: center; }
.pr-rij { border-radius: var(--r-sm); background: var(--c-track); transition: top 0.7s ease, opacity 0.4s, box-shadow 0.4s; }
.pr-rij.is-grijs { color: var(--c-muted); background: transparent; box-shadow: inset 0 0 0 2px var(--c-muted); border-style: dashed; }
.pr-rij.is-grijs .pr-letter, .pr-rij.is-grijs .pr-ernst, .pr-rij.is-grijs .pr-score { color: var(--c-muted); }
.pr-rij.is-grijs .pr-naam { text-decoration: line-through; }
.pr-rij.is-grijs .pr-cel i { border-color: var(--c-muted); }
.pr-rij.is-grijs .pr-cel i.is-aan { background: var(--c-muted); }
.pr-rij.is-ramp { box-shadow: 0 0 0 3px var(--c-sunflower); }
.pr-letter { font-weight: 900; color: var(--c-forest); text-align: center; font-size: 22px; }
.pr-naam { font-size: 18.5px; line-height: 1.15; padding-right: 6px; }
.pr-cel { display: flex; justify-content: center; }
.pr-cel i { display: block; width: 22px; height: 22px; border-radius: 50%; border: 2px solid var(--c-sage); }
.pr-cel i.is-aan { background: var(--c-forest); border-color: var(--c-forest); }
.pr-k { opacity: 0; transition: opacity 0.4s; text-align: center; font-size: 18px; }
.pr-k.is-zicht { opacity: 1; }
.pr-ernst, .pr-score { font-weight: 900; font-size: 24px; color: var(--c-forest); }
@media (prefers-reduced-motion: reduce) { .pr-rij, .pr-k { transition: none; } }
@container dia (max-width: 700px) {
  .pr-notities { grid-template-columns: minmax(0, 1fr); }
  .pr-matrix { width: 100%; }
  .pr-kop, .pr-rij { grid-template-columns: 30px repeat(5, minmax(0, 1fr)) 66px 48px 50px; }
  .pr-kop { font-size: 16px; }
  .pr-kop > * { grid-row: 1; }
  .pr-kop .pr-tester:first-child { grid-column: 2; }
  .pr-kop > :nth-child(2) { grid-column: 3; }
  .pr-kop > :nth-child(3) { grid-column: 4; }
  .pr-kop > :nth-child(4) { grid-column: 5; }
  .pr-kop > :nth-child(5) { grid-column: 6; }
  .pr-kop > :nth-child(6) { grid-column: 7; }
  .pr-kop > :nth-child(7) { grid-column: 8; }
  .pr-kop > :nth-child(8) { grid-column: 9; }
  .pr-rij > :nth-child(3) { grid-column: 2; }
  .pr-rij > :nth-child(4) { grid-column: 3; }
  .pr-rij > :nth-child(5) { grid-column: 4; }
  .pr-rij > :nth-child(6) { grid-column: 5; }
  .pr-rij > :nth-child(7) { grid-column: 6; }
  .pr-rij > :nth-child(8) { grid-column: 7; white-space: nowrap; }
  .pr-rij > :nth-child(9) { grid-column: 8; }
  .pr-rij > :nth-child(10) { grid-column: 9; }
  .pr-rij { grid-template-rows: 1fr 1fr; row-gap: 0; }
  .pr-letter { grid-column: 1; grid-row: 1; }
  .pr-naam { grid-column: 2 / -1; grid-row: 1; font-size: 18px; align-self: end; }
  .pr-rij .pr-cel, .pr-rij .pr-k { grid-row: 2; }
  .pr-k { font-size: 16px; }
  .pr-ernst, .pr-score { font-size: 22px; }
}
</style>
