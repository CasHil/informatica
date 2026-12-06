<script setup lang="ts">
/**
 * Een rooster van 5 bij 5 kaarten (zwart is 1, wit is 0) met een extra rij en een extra kolom
 * pariteitskaarten, zo gelegd dat elke rij en elke kolom een even aantal enen heeft.
 * Draai je één kaart om, dan hebben precies één rij en één kolom een oneven aantal: hun kruispunt is de fout.
 *
 *   <KaartTruc modus="vrij" />                        interactief: de docent of een leerling klikt een kaart, "Toon de controle"
 *   <KaartTruc modus="spoor" :fout="[2, 3]" />        klik 1: de kaart draait om; 2: rijen tellen; 3: kolommen tellen; 4: het kruispunt (zet `clicks: 4`)
 *   <KaartTruc modus="vast" :fout="[1, 2]" :at="1" /> een rooster met één omgedraaide kaart; het kruispunt verschijnt op klik `at`
 *
 * `fout` is [rij, kolom] vanaf 0. `data` zijn vijf rijen van vijf bits. De eerste rij en kolom heten 1, de laatste P (pariteit).
 */
import { computed, ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  modus?: 'vrij' | 'spoor' | 'vast'
  data?: string[]
  fout?: [number, number]
  at?: number
  /** Aantal rijen en kolommen met data (zonder pariteit). */
  n?: number
}>(), {
  modus: 'vrij',
  data: () => ['10110', '01001', '11100', '00111', '10010'],
  fout: () => [2, 3],
  at: 1,
  n: 5,
})

const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)

// Voor de vrije stand: een ander rooster met een eenvoudige teller.
const reeks = ref(0)
const andere = [
  ['10110', '01001', '11100', '00111', '10010'],
  ['01100', '11010', '00101', '10001', '01110'],
  ['11001', '00110', '10101', '01011', '11100'],
]
const bron = computed(() => (props.modus === 'vrij' ? andere[reeks.value % andere.length].slice(0, props.n).map(r => r.slice(0, props.n)) : props.data))

// Het volledige rooster met pariteit (even).
const rooster = computed(() => {
  const g = bron.value.map(r => [...r].map(Number))
  const n = g.length
  for (const rij of g) rij.push(rij.reduce((s, b) => s + b, 0) % 2)
  g.push(Array.from({ length: n + 1 }, (_, c) => g.reduce((s, rij) => s + rij[c], 0) % 2))
  return g
})
const N = computed(() => rooster.value.length)

const omgedraaid = ref<string[]>([])
const toonControle = ref(false)
const sleutel = (r: number, c: number) => `${r}-${c}`
function klikKaart(r: number, c: number) {
  if (props.modus !== 'vrij') return
  const s = sleutel(r, c)
  omgedraaid.value = omgedraaid.value.includes(s) ? omgedraaid.value.filter(x => x !== s) : [...omgedraaid.value, s]
}
function nieuw() { reeks.value++; omgedraaid.value = []; toonControle.value = false }
function herstel() { omgedraaid.value = []; toonControle.value = false }

const gedraaid = computed<string[]>(() => {
  if (props.modus === 'vrij') return omgedraaid.value
  if (props.modus === 'spoor') return klik.value >= 1 ? [sleutel(...props.fout)] : []
  return [sleutel(...props.fout)]
})
const waarde = (r: number, c: number) => (gedraaid.value.includes(sleutel(r, c)) ? 1 - rooster.value[r][c] : rooster.value[r][c])
const rijTotaal = computed(() => rooster.value.map((_, r) => rooster.value[r].reduce((s, _b, c) => s + waarde(r, c), 0)))
const kolTotaal = computed(() => rooster.value[0].map((_, c) => rooster.value.reduce((s, _r, r) => s + waarde(r, c), 0)))

const toonRijen = computed(() => props.modus === 'vrij' ? toonControle.value : props.modus === 'spoor' ? klik.value >= 2 : klik.value >= props.at)
const toonKolommen = computed(() => props.modus === 'vrij' ? toonControle.value : props.modus === 'spoor' ? klik.value >= 3 : klik.value >= props.at)
const toonKruis = computed(() => props.modus === 'vrij' ? toonControle.value : props.modus === 'spoor' ? klik.value >= 4 : klik.value >= props.at)

const oneven = (t: number[]) => t.map((x, i) => (x % 2 === 1 ? i : -1)).filter(i => i >= 0)
const onevenRijen = computed(() => oneven(rijTotaal.value))
const onevenKolommen = computed(() => oneven(kolTotaal.value))
const naam = (i: number) => (i === N.value - 1 ? 'P' : String(i + 1))
const kruis = computed(() => (onevenRijen.value.length === 1 && onevenKolommen.value.length === 1 ? [onevenRijen.value[0], onevenKolommen.value[0]] : null))
const uitslag = computed(() => {
  const r = onevenRijen.value
  const k = onevenKolommen.value
  if (!r.length && !k.length) return 'Alle rijen en kolommen kloppen.'
  if (kruis.value) return `Fout in rij ${naam(r[0])}, kolom ${naam(k[0])}. Draai die kaart terug.`
  return 'Meer dan één fout: ontdekt, niet te herstellen.'
})
const status = computed(() => {
  if (props.modus === 'spoor') {
    return ['Alles klopt: elke rij en kolom heeft een even aantal zwarte kaarten.',
      'Eén kaart draait om. Je ziet niet welke.',
      `Rijen tellen: rij ${naam(onevenRijen.value[0] ?? 0)} is oneven.`,
      `Kolommen tellen: kolom ${naam(onevenKolommen.value[0] ?? 0)} is oneven.`,
      uitslag.value][Math.min(klik.value, 4)]
  }
  if (props.modus === 'vast') return klik.value >= props.at ? uitslag.value : ''
  return toonControle.value ? uitslag.value : ''
})
</script>

<template>
  <div class="kt">
    <div class="kt-links">
      <div class="kt-kop" :style="{ gridTemplateColumns: `repeat(${N}, 52px) 40px` }">
        <span v-for="c in N" :key="c" class="kt-label">{{ c === N ? 'P' : c }}</span>
        <span />
      </div>
      <div class="kt-rooster" :style="{ gridTemplateColumns: `repeat(${N}, 52px) 40px` }">
        <template v-for="(rij, r) in rooster" :key="r">
          <button
            v-for="(_b, c) in rij"
            :key="r + '-' + c"
            class="kt-kaart"
            :class="{
              'is-zwart': waarde(r, c) === 1,
              'is-pariteit': r === N - 1 || c === N - 1,
              'is-kruis': toonKruis && kruis && kruis[0] === r && kruis[1] === c,
              'is-vrij': modus === 'vrij',
            }"
            @click="klikKaart(r, c)"
          >{{ waarde(r, c) }}</button>
          <span class="kt-totaal" :class="{ 'is-uit': !toonRijen, 'is-oneven': rijTotaal[r] % 2 === 1 }">{{ rijTotaal[r] }}</span>
        </template>
      </div>
      <div class="kt-kop" :style="{ gridTemplateColumns: `repeat(${N}, 52px) 40px` }">
        <span v-for="(t, c) in kolTotaal" :key="c" class="kt-totaal" :class="{ 'is-uit': !toonKolommen, 'is-oneven': t % 2 === 1 }">{{ t }}</span>
        <span />
      </div>
    </div>
    <div class="kt-rechts">
      <p class="kt-status">{{ status }}</p>
      <div v-if="modus === 'vrij'" class="kt-knoppen">
        <button class="les-knop" @click="toonControle = !toonControle">{{ toonControle ? 'Verberg de controle' : 'Toon de controle' }}</button>
        <button class="les-knop is-stil" @click="herstel">Draai alles terug</button>
        <button class="les-knop is-stil" @click="nieuw">Nieuw rooster</button>
      </div>
      <p class="les-bijschrift">P is de pariteitskaart van die rij of kolom.</p>
    </div>
  </div>
</template>

<style>
.kt { display: flex; gap: 40px; align-items: flex-start; margin-top: 2px; }
.kt-links { flex: none; }
.kt-kop { display: grid; column-gap: 4px; margin: 0 0 3px; text-align: center; }
.kt-label { font-size: 18px; color: var(--c-moss); font-weight: 700; }
.kt-rooster { display: grid; gap: 4px; align-items: center; }
.slidev-layout .kt-kaart { width: 52px; height: 46px; border: 0; border-radius: var(--r-sm); font-family: var(--f-mono); font-size: 24px; font-weight: 900; background: var(--c-cream); color: var(--c-ink); box-shadow: inset 0 0 0 2px var(--c-sage); padding: 0; cursor: default; }
.slidev-layout .kt-kaart.is-vrij { cursor: pointer; }
.slidev-layout .kt-kaart.is-zwart { background: var(--c-forest-deep); color: var(--c-cream); box-shadow: none; }
.slidev-layout .kt-kaart.is-pariteit { box-shadow: inset 0 0 0 3px var(--c-moss); }
.slidev-layout .kt-kaart.is-pariteit.is-zwart { box-shadow: 0 0 0 3px var(--c-moss); }
.slidev-layout .kt-kaart.is-kruis { outline: 5px solid var(--c-sunflower); outline-offset: 1px; }
.kt-totaal { font-family: var(--f-mono); font-size: 22px; text-align: center; color: var(--c-moss); transition: opacity 0.3s ease; padding-left: 6px; }
.kt-kop .kt-totaal { padding-left: 0; }
.kt-totaal.is-uit { opacity: 0; }
.kt-totaal.is-oneven { color: var(--c-ink); background: var(--c-sunflower); border-radius: 4px; font-weight: 900; }
.kt-rechts { max-width: 380px; }
.kt-status { font-size: 26px; font-weight: 700; margin: 0 0 18px; min-height: 100px; }
.kt-knoppen { display: flex; flex-direction: column; gap: 10px; align-items: flex-start; margin-bottom: 14px; }
</style>
