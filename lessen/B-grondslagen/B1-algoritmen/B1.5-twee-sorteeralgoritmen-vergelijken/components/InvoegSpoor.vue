<script setup lang="ts">
/**
 * Insertion sort stap voor stap, één klik per denkstap. Elke kaart is een staaf
 * met zijn getal erop; hoe groter het getal, hoe hoger de staaf. Eén klik pakt de
 * volgende kaart, of doet één vergelijking (met de wissel die erbij hoort).
 * Onder de rij staat de gedachte bij die stap en de tellers.
 * Het beeld hangt alleen af van het kliknummer, dus terugstappen en direct naar
 * de slide springen werkt.
 *
 * Zet `clicks:` op de slide op het aantal beelden min één. Voor de standaardrij
 * 5 3 8 1 6 zijn dat er 12: één voor "eerste kaart", vier rondes, zeven vergelijkingen.
 */
import { computed } from 'vue'
import { useStap } from '../../../../../addon/gedeeld/stap'

const props = withDefaults(defineProps<{
  rij?: number[]
  at?: number
}>(), {
  rij: () => [5, 3, 8, 1, 6],
  at: 1,
})

interface Kaart { id: number; waarde: number }
interface Beeld {
  kaarten: Kaart[]
  /** Plekken 0 tot en met `gesorteerdTot` vormen het gesorteerde deel. */
  gesorteerdTot: number
  /** Plek van de kaart die we nu invoegen, of null. */
  hand: number | null
  /** Plek van de buurman waarmee we vergelijken, of null. */
  buur: number | null
  vergelijkingen: number
  wissels: number
  gedachte: string
}

type Snap = (b: Omit<Beeld, 'kaarten' | 'vergelijkingen' | 'wissels'>) => void

function voegIn(i: number, kaarten: Kaart[], telling: { vergelijkingen: number; wissels: number }, snap: Snap) {
  for (let j = i; j > 0; j--) {
    const links = kaarten[j - 1].waarde
    const ik = kaarten[j].waarde
    telling.vergelijkingen++
    if (links <= ik) {
      snap({ gesorteerdTot: i, hand: null, buur: null,
        gedachte: `Is ${links} groter dan ${ik}? Nee: de ${ik} ligt goed. Ronde klaar.` })
      return
    }
    [kaarten[j - 1], kaarten[j]] = [kaarten[j], kaarten[j - 1]]
    telling.wissels++
    const gedachte = `Is ${links} groter dan ${ik}? Ja: wissel.`
    snap(j === 1
      ? { gesorteerdTot: i, hand: null, buur: null, gedachte: `${gedachte} Hij staat nu vooraan: ronde klaar.` }
      : { gesorteerdTot: i - 1, hand: j - 1, buur: j, gedachte })
  }
}

const beelden = computed<Beeld[]>(() => {
  const kaarten: Kaart[] = props.rij.map((waarde, id) => ({ id, waarde }))
  const uit: Beeld[] = []
  const telling = { vergelijkingen: 0, wissels: 0 }
  const snap: Snap = b => uit.push({ ...b, kaarten: kaarten.map(k => ({ ...k })), ...telling })

  snap({ gesorteerdTot: -1, hand: null, buur: null,
    gedachte: `Ik sorteer ${props.rij.join(' ')}. Ik begin links.` })
  snap({ gesorteerdTot: 0, hand: null, buur: null,
    gedachte: `Eén kaart alleen is altijd gesorteerd. Het gesorteerde deel is de ${kaarten[0].waarde}.` })
  for (let i = 1; i < kaarten.length; i++) {
    snap({ gesorteerdTot: i - 1, hand: i, buur: null,
      gedachte: `Ronde ${i}. Ik pak de volgende kaart: de ${kaarten[i].waarde}.` })
    voegIn(i, kaarten, telling, snap)
  }
  uit[uit.length - 1].gedachte += ' Alles is gesorteerd.'
  return uit
})

const stap = useStap(props, () => beelden.value.length - 1)
const beeld = computed(() => beelden.value[stap.value])
const hoogste = computed(() => Math.max(...props.rij))
const n = computed(() => props.rij.length)

/** Plek van elke kaart (op id), zodat een kaart naar zijn nieuwe plek schuift. */
function plekVan(id: number) {
  return beeld.value.kaarten.findIndex(k => k.id === id)
}
</script>

<template>
  <div class="inv">
    <div class="inv-rij" :style="{ width: `${n * 92}px` }">
      <div
        v-for="(waarde, id) in rij"
        :key="id"
        class="inv-kaart"
        :class="{
          'is-gesorteerd': plekVan(id) <= beeld.gesorteerdTot && beeld.hand !== plekVan(id),
          'is-hand': beeld.hand === plekVan(id),
          'is-buur': beeld.buur === plekVan(id),
        }"
        :style="{ transform: `translateX(${plekVan(id) * 92}px)` }"
      >
        <div class="inv-staaf" :style="{ height: `${40 + (waarde / hoogste) * 110}px` }">
          {{ waarde }}
        </div>
        <span class="inv-index">{{ plekVan(id) }}</span>
      </div>
    </div>
    <p class="inv-gedachte">{{ beeld.gedachte }}</p>
    <p class="les-bijschrift inv-tel">
      Vergelijkingen: <strong>{{ beeld.vergelijkingen }}</strong>
      <span class="inv-tussen" />
      Wissels: <strong>{{ beeld.wissels }}</strong>
    </p>
  </div>
</template>

<style>
.inv { margin-top: 10px; }
.inv-rij { position: relative; height: 196px; }
.inv-kaart {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 80px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  height: 196px;
  transition: transform 0.5s cubic-bezier(0.65, 0, 0.35, 1);
}
.inv-staaf {
  width: 100%;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 8px;
  box-sizing: border-box;
  border-radius: var(--r-sm);
  background: var(--c-sage);
  color: var(--c-ink);
  font-size: 26px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  transition: background-color 0.3s ease, transform 0.3s ease;
}
.inv-index { font-size: 15px; color: var(--c-moss); margin-top: 4px; }
@container dia (max-width: 700px) {
  .inv-index { font-size: 16px; }
}
.inv-kaart.is-gesorteerd .inv-staaf { background: var(--c-forest); color: var(--c-cream); }
.inv-kaart.is-hand .inv-staaf { background: var(--c-sunflower); color: var(--c-ink); transform: translateY(-14px); }
.inv-kaart.is-buur .inv-staaf { box-shadow: inset 0 0 0 4px var(--c-sunflower); }
.slidev-layout p.inv-gedachte {
  font-size: var(--t-body);
  min-height: 2.7em;
  margin: 18px 0 0;
  max-width: 848px;
}
.slidev-layout p.inv-tel { margin-top: 6px; font-size: 24px; color: var(--c-ink); }
.inv-tel strong { color: var(--c-forest); font-variant-numeric: tabular-nums; }
.inv-tussen { display: inline-block; width: 32px; }
</style>
