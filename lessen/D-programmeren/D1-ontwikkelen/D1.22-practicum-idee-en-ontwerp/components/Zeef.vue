<script setup lang="ts">
/**
 * Zeven wensen voor één programma (de uitleenlijst). Per klik verhuist een groep wensen
 * naar de kolom waar hij hoort: wat je het eerst bouwt, wat later kan, wat afvalt.
 * Bij de laatste klik krijgen de kolommen hun naam: kern en uitbreidingen.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <Zeef />        zet `clicks: 4` op de slide
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })

type Bak = 'eerst' | 'later' | 'niet'
const wensen: { letter: string; tekst: string; bak: Bak }[] = [
  { letter: 'A', tekst: 'Een spul toevoegen', bak: 'eerst' },
  { letter: 'B', tekst: 'Alle spullen tonen', bak: 'eerst' },
  { letter: 'C', tekst: 'Bewaren in een bestand', bak: 'later' },
  { letter: 'D', tekst: 'Tellen per persoon', bak: 'eerst' },
  { letter: 'E', tekst: 'Afvinken wat terug is', bak: 'later' },
  { letter: 'F', tekst: 'Een herinnering sturen', bak: 'niet' },
  { letter: 'G', tekst: 'Hoofdletters negeren', bak: 'later' },
]
const zinnen = [
  'Een programma dat bijhoudt wie welke spullen van je heeft. Eén les: welke drie wensen eerst?',
  'Toevoegen, tonen en tellen: klein, en het doet al iets nuttigs.',
  'Dit maakt het beter, maar het programma werkt ook zonder.',
  'Dit kan niet met wat we kennen. Wegstrepen is ook kiezen.',
  'Wat je als eerste bouwt, heet de kern. De rest zijn uitbreidingen.',
]

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 4))

const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => breedte.value < 700)
// 960 geeft de oude maten; op een smalle stage delen drie kolommen de beschikbare breedte
const KOLOM = computed(() => (smal.value ? Math.floor((breedte.value - 40) / 3) : 289))
const RIJ = computed(() => (smal.value ? 70 : 43))
const BREED = computed(() => (smal.value ? KOLOM.value - 8 : 272))
const HOOG = computed(() => (smal.value ? 64 : 36))
function plek(i: number) {
  const w = wensen[i]
  const verhuisd = (w.bak === 'eerst' && stap.value >= 1) || (w.bak === 'later' && stap.value >= 2)
  if (!verhuisd) return { x: 0, y: i * RIJ.value }
  const rang = wensen.slice(0, i).filter(v => v.bak === w.bak).length
  return { x: (w.bak === 'eerst' ? 1 : 2) * KOLOM.value, y: rang * RIJ.value }
}
const koppen = computed(() => [
  { tekst: 'Wensen', aan: true },
  { tekst: stap.value >= 4 ? 'Kern' : 'Eerst', aan: stap.value >= 1, naam: stap.value >= 4 },
  { tekst: stap.value >= 4 ? 'Uitbreidingen' : 'Later', aan: stap.value >= 2, naam: stap.value >= 4 },
])
</script>

<template>
  <div class="zf">
    <div class="zf-koppen" :style="{ gridTemplateColumns: `repeat(3, ${KOLOM}px)` }">
      <div v-for="(k, i) in koppen" :key="i" class="zf-kop" :class="{ 'is-aan': k.aan, 'is-naam': k.naam }">{{ k.tekst }}</div>
    </div>
    <div class="zf-veld" :style="smal ? { height: `${wensen.length * RIJ}px` } : undefined">
      <div
        v-for="(w, i) in wensen" :key="w.letter" class="zf-wens"
        :class="{
          'is-eerst': w.bak === 'eerst' && stap >= 1,
          'is-later': w.bak === 'later' && stap >= 2,
          'is-weg': w.bak === 'niet' && stap >= 3,
        }"
        :style="{ transform: `translate(${plek(i).x}px, ${plek(i).y}px)`, width: `${BREED}px`, height: `${HOOG}px` }"
      >
        <b>{{ w.letter }}</b><span>{{ w.tekst }}</span>
      </div>
    </div>
    <p class="zf-zeg">{{ zinnen[stap] }}</p>
  </div>
</template>

<style>
.zf { margin-top: 4px; }
.zf-koppen { display: grid; grid-template-columns: repeat(3, 289px); }
.zf-kop {
  font-size: 18px;
  font-weight: 900;
  color: var(--c-moss);
  opacity: 0;
  transition: opacity 0.3s ease;
  padding-bottom: 6px;
}
.zf-kop.is-aan { opacity: 1; }
.zf-kop.is-naam { color: var(--c-ink); }
.zf-kop.is-naam::after {
  content: '';
  display: block;
  width: 64px;
  height: 5px;
  margin-top: 2px;
  background: var(--c-sunflower);
  border-radius: 3px;
}
.zf-veld { position: relative; height: 300px; }
.zf-wens {
  position: absolute;
  left: 0;
  top: 0;
  width: 272px;
  height: 36px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 12px;
  border-radius: var(--r-sm);
  background: var(--c-sage);
  color: var(--c-ink);
  font-size: 19px;
  white-space: nowrap;
  transition: transform 0.5s ease, background-color 0.3s ease, opacity 0.3s ease;
}
.zf-wens b { font-weight: 900; }
.zf-wens.is-eerst { background: var(--c-forest); color: var(--c-cream); }
.zf-wens.is-later { background: transparent; box-shadow: inset 0 0 0 2px var(--c-moss); }
.zf-wens.is-weg { background: transparent; color: #5f5d84; box-shadow: inset 0 0 0 2px #5f5d84; text-decoration: line-through; }
.slidev-layout p.zf-zeg {
  font-size: 22px;
  line-height: 1.3;
  margin: 0;
  max-width: none;
  min-height: 1.4em;
}
</style>
<style>
@container dia (max-width: 700px) {
  .zf-kop { font-size: 16px; }
  .zf-wens { box-sizing: border-box; font-size: 16px; line-height: 1.15; white-space: normal; gap: 6px; padding: 0 8px; }
}
</style>
