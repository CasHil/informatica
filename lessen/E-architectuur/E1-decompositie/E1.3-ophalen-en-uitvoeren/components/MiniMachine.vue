<script setup lang="ts">
/**
 * De oefenmachine van E1.3: een verzonnen processor met één accumulator (A), een
 * programmateller en zes opdrachten (LAAD, TEL, AFTREK, BEWAAR, SPRING, STOP).
 * Opdrachten en gegevens staan in hetzelfde geheugen (12 cellen).
 *
 * Standaard: één klik per stap. Elke opdracht kost drie klikken: ophalen, decoderen, uitvoeren.
 * Het beeld hangt alleen af van het kliknummer (de toestanden worden vooraf uitgerekend).
 * Zet `clicks:` op de slide gelijk aan het aantal toestanden min 1 (voor beide programma's: 15).
 *
 * Props:
 *  - programma: 'som' (7 + 5 - 3) of 'sprong' (met een SPRING die een opdracht overslaat)
 *  - modus: 'spoor' (standaard, met klikken), 'kaal' (alleen het geheugen), 'kaart' (de zes opdrachten)
 *  - namen: toont bij A en de teller een korte uitleg (voor de slide waar de namen komen)
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Cel = string | number | null
const props = withDefaults(defineProps<{
  programma?: 'som' | 'sprong'
  modus?: 'spoor' | 'kaal' | 'kaart'
  namen?: boolean
  at?: number
}>(), { programma: 'som', modus: 'spoor', namen: false, at: 1 })

const PROGRAMMAS: Record<string, Cel[]> = {
  som: ['LAAD 8', 'TEL 9', 'AFTREK 10', 'BEWAAR 11', 'STOP', null, null, null, 7, 5, 3, 0],
  sprong: ['LAAD 7', 'TEL 7', 'SPRING 4', 'LAAD 8', 'BEWAAR 9', 'STOP', null, 6, 50, 0, null, null],
}

interface Toestand {
  fase: 'rust' | 'ophalen' | 'decoderen' | 'uitvoeren'
  pc: number
  ir: string
  a: number | null
  mem: Cel[]
  /** Cel die nu in beeld wordt gehaald. */
  cel: number | null
  /** Wat net veranderd is. */
  nieuw: 'a' | 'pc' | 'ir' | 'cel' | null
  tekst: string
}

function rekenUit(start: Cel[]): Toestand[] {
  let mem = [...start]
  let pc = 0
  let a: number | null = 0
  let ir = ''
  const uit: Toestand[] = [{
    fase: 'rust', pc, ir, a, mem: [...mem], cel: null, nieuw: null,
    tekst: 'Het programma staat in het geheugen. De teller staat op 0.',
  }]
  for (let ronde = 0; ronde < 20; ronde++) {
    const oud = pc
    ir = String(mem[oud])
    pc = oud + 1
    uit.push({ fase: 'ophalen', pc, ir, a, mem: [...mem], cel: oud, nieuw: 'ir',
      tekst: `Ophalen: lees cel ${oud}. Zet de teller op ${pc}.` })
    const [naam, n] = ir.split(' ')
    const adres = n === undefined ? null : Number(n)
    const uitleg: Record<string, string> = {
      LAAD: `LAAD ${adres}: zet de inhoud van cel ${adres} in A.`,
      TEL: `TEL ${adres}: tel de inhoud van cel ${adres} bij A op.`,
      AFTREK: `AFTREK ${adres}: trek de inhoud van cel ${adres} van A af.`,
      BEWAAR: `BEWAAR ${adres}: zet A in cel ${adres}.`,
      SPRING: `SPRING ${adres}: de teller wordt ${adres}.`,
      STOP: 'STOP: de machine houdt op.',
    }
    uit.push({ fase: 'decoderen', pc, ir, a, mem: [...mem], cel: naam === 'SPRING' || naam === 'STOP' ? null : adres,
      nieuw: null, tekst: `Decoderen: ${uitleg[naam]}` })
    let nieuw: Toestand['nieuw'] = null
    let tekst = ''
    let cel: number | null = adres
    if (naam === 'LAAD') { a = mem[adres!] as number; nieuw = 'a'; tekst = `Uitvoeren: A wordt ${a}.` }
    else if (naam === 'TEL') { a = (a ?? 0) + (mem[adres!] as number); nieuw = 'a'; tekst = `Uitvoeren: A wordt ${a}.` }
    else if (naam === 'AFTREK') { a = (a ?? 0) - (mem[adres!] as number); nieuw = 'a'; tekst = `Uitvoeren: A wordt ${a}.` }
    else if (naam === 'BEWAAR') { mem[adres!] = a; nieuw = 'cel'; tekst = `Uitvoeren: cel ${adres} wordt ${a}.` }
    else if (naam === 'SPRING') { pc = adres!; nieuw = 'pc'; cel = null; tekst = `Uitvoeren: de teller wordt ${pc}.` }
    else { cel = null; tekst = 'Uitvoeren: klaar, de machine staat stil.' }
    uit.push({ fase: 'uitvoeren', pc, ir, a, mem: [...mem], cel, nieuw, tekst })
    if (naam === 'STOP') break
  }
  return uit
}

const { $clicks } = useSlideContext()
const toestanden = computed(() => rekenUit(PROGRAMMAS[props.programma]))
const n = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), toestanden.value.length - 1))
const nu = computed(() => props.modus === 'kaal'
  ? { ...toestanden.value[0], tekst: '' }
  : toestanden.value[n.value])
const fases = [['ophalen', 'Ophalen'], ['decoderen', 'Decoderen'], ['uitvoeren', 'Uitvoeren']] as const
const soort = (i: number) => (typeof nu.value.mem[i] === 'string' ? 'is-opdracht' : '')

const kaart = [
  ['LAAD n', 'A wordt de inhoud van cel n'],
  ['TEL n', 'A wordt A plus de inhoud van cel n'],
  ['AFTREK n', 'A wordt A min de inhoud van cel n'],
  ['BEWAAR n', 'cel n krijgt de inhoud van A'],
  ['SPRING n', 'de teller wordt n'],
  ['STOP', 'de machine houdt op'],
]
</script>

<template>
  <div v-if="modus === 'kaart'" class="mm-kaart">
    <div v-for="r in kaart" :key="r[0]" class="mm-kaartrij">
      <code>{{ r[0] }}</code><span>{{ r[1] }}</span>
    </div>
  </div>
  <div v-else class="mm">
    <div v-if="modus === 'spoor'" class="mm-proc">
      <div class="mm-blok" :class="{ 'is-nieuw': nu.nieuw === 'pc' || nu.fase === 'ophalen' }">
        <i>teller</i><span>{{ nu.pc }}</span>
        <small v-if="namen">de cel van de volgende opdracht</small>
      </div>
      <div class="mm-blok mm-breed" :class="{ 'is-nieuw': nu.nieuw === 'ir' }">
        <i>opdracht</i><span class="mm-ir">{{ nu.ir }}</span>
      </div>
      <div class="mm-blok" :class="{ 'is-nieuw': nu.nieuw === 'a' }">
        <i>A</i><span>{{ nu.a ?? '' }}</span>
        <small v-if="namen">accumulator: hier rekent de machine</small>
      </div>
      <div class="mm-fases">
        <b v-for="f in fases" :key="f[0]" :class="{ 'is-nu': nu.fase === f[0] }">{{ f[1] }}</b>
      </div>
    </div>
    <div class="mm-rij">
      <div v-for="(w, i) in nu.mem" :key="i" class="mm-kolom">
        <div class="mm-cel" :class="[soort(i), { 'is-cel': nu.cel === i, 'is-gevuld': nu.nieuw === 'cel' && nu.cel === i }]">{{ w ?? '' }}</div>
        <div class="mm-adres">{{ i }}</div>
      </div>
    </div>
    <p v-if="modus === 'spoor'" class="mm-tekst">{{ nu.tekst }}</p>
    <p v-else class="les-bijschrift">geheugen: de opdrachten en de getallen staan samen in cel 0 tot en met 11</p>
  </div>
</template>

<style>
.mm { width: 848px; margin-top: 4px; }
.mm-proc { display: flex; gap: 10px; align-items: stretch; background: var(--c-forest); border-radius: var(--r-sm); padding: 10px 14px; position: relative; }
.mm-blok { display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 4px 8px; color: var(--c-cream); }
.mm-blok i { font-style: normal; font-weight: 700; font-size: 20px; color: var(--c-sage); }
.mm-blok span { min-width: 56px; height: 46px; display: flex; align-items: center; justify-content: center; background: var(--c-cream); color: var(--c-ink); border-radius: var(--r-sm); font-size: 26px; font-weight: 700; padding: 0 8px; transition: background-color 0.3s ease; }
.mm-blok.is-nieuw span { background: var(--c-sunflower); }
.mm-blok small { grid-column: 1 / 3; font-size: 16px; color: var(--c-sage); }
.mm-breed { flex: 1; }
.mm-breed span.mm-ir { min-width: 190px; font-family: var(--f-mono); justify-content: flex-start; }
.mm-fases { position: absolute; right: 14px; bottom: -34px; display: flex; gap: 8px; }
.mm-fases b { font-size: 20px; padding: 2px 12px; border-radius: var(--r-sm); background: transparent; color: #5F5D84; outline: 2px dashed #5F5D84; outline-offset: -2px; }
.mm-fases b.is-nu { background: var(--c-sunflower); color: var(--c-ink); outline: none; }
.mm-rij { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; margin-top: 44px; }
.mm-kolom { display: flex; flex-direction: column; align-items: center; }
.mm-cel { box-sizing: border-box; width: 100%; height: 50px; display: flex; align-items: center; justify-content: center; background: var(--c-sage); border-radius: var(--r-sm); font-size: 22px; font-weight: 700; color: var(--c-ink); font-family: var(--f-mono); transition: background-color 0.3s ease; }
.mm-cel.is-opdracht { background: var(--c-forest); color: var(--c-cream); }
.mm-cel.is-cel { box-shadow: 0 0 0 4px var(--c-sunflower); }
.mm-cel.is-gevuld { background: var(--c-sunflower); color: var(--c-ink); }
.mm-adres { font-size: 18px; font-weight: 700; color: var(--c-moss); margin-top: 2px; margin-bottom: 8px; }
.slidev-layout p.mm-tekst { font-size: var(--t-body); margin-top: 4px; min-height: 1.6em; }
.mm-kaart { width: 848px; margin-top: 8px; display: grid; gap: 10px; }
.mm-kaartrij { display: grid; grid-template-columns: 200px 1fr; align-items: center; gap: 16px; font-size: 26px; }
.slidev-layout .mm-kaartrij code { font-size: 26px; font-weight: 700; background: var(--c-forest); color: var(--c-cream); border-radius: var(--r-sm); padding: 4px 12px; text-align: center; }
@container dia (max-width: 700px) {
  .mm, .mm-kaart { width: 100%; }
  .mm-proc { flex-wrap: wrap; row-gap: 8px; padding-bottom: 44px; }
  .mm-breed span.mm-ir { min-width: 0; }
  .mm-breed { flex: 1 1 150px; }
  .mm-fases { left: 14px; right: 14px; justify-content: flex-start; flex-wrap: wrap; }
  .mm-rij { grid-template-columns: repeat(4, 1fr); margin-top: 48px; }
  .mm-kaartrij { grid-template-columns: 130px 1fr; gap: 10px; font-size: 22px; }
  .slidev-layout .mm-kaartrij code { font-size: 22px; padding: 4px 6px; }
}
</style>
