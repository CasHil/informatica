<script setup lang="ts">
/**
 * Eén rit langs vijf stoplichten, stap voor stap. Links de functie `rit`, rechts een
 * balk van 0 tot 1: het deel links van de kans is "rood". Elke klik trekt één getal
 * van `random.random()` en zet er een stip voor op de balk. Het beeld hangt alleen af
 * van het kliknummer, dus terugstappen en direct naar de slide springen werkt.
 *
 * Zet `clicks:` op de slide gelijk aan het aantal getallen plus één (standaard 6).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  /** De getallen die random.random() achter elkaar geeft. */
  getallen?: number[]
  kans?: number
  kansTekst?: string
}>(), {
  getallen: () => [0.134, 0.847, 0.764, 0.255, 0.495],
  kans: 1 / 3,
  kansTekst: '1/3',
})

const code = [
  'def rit():',
  '    wachten = 0',
  '    for licht in range(LICHTEN):',
  '        if random.random() < KANS_ROOD:',
  '            wachten = wachten + 1',
  '    return wachten',
]

const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), props.getallen.length + 1))
const getrokken = computed(() => Math.min(klik.value, props.getallen.length))
const klaar = computed(() => klik.value > props.getallen.length)
const rood = computed(() => props.getallen.map(x => x < props.kans))
const wachten = computed(() => rood.value.slice(0, getrokken.value).filter(Boolean).length)
const nu = computed(() => (getrokken.value > 0 && !klaar.value ? getrokken.value - 1 : -1))

const actief = computed<number[]>(() => {
  if (klik.value === 0) return []
  if (klaar.value) return [5]
  return rood.value[nu.value] ? [3, 4] : [3]
})

const fmt = (x: number) => x.toFixed(3).replace('.', ',')
const gedachte = computed(() => {
  if (klik.value === 0) return 'Sam fietst weg. Hij heeft nog niet gewacht: wachten = 0.'
  if (klaar.value) return `Alle lichten gehad. De functie geeft ${wachten.value} terug.`
  const i = nu.value
  const x = props.getallen[i]
  return rood.value[i]
    ? `Licht ${i + 1}: ${fmt(x)} is kleiner dan ${props.kansTekst}. Rood, dus wachten wordt ${wachten.value}.`
    : `Licht ${i + 1}: ${fmt(x)} is niet kleiner dan ${props.kansTekst}. Groen, door.`
})
</script>

<template>
  <div class="rs">
    <div class="rs-code">
      <div v-for="(r, i) in code" :key="i" class="rs-regel" :class="{ 'is-aan': actief.includes(i) }">
        <pre tabindex="0">{{ r }}</pre>
      </div>
    </div>
    <div class="rs-beeld">
      <div class="rs-balk">
        <div class="rs-rood" :style="{ width: `${kans * 100}%` }"><span class="rs-naam">rood</span></div>
        <div class="rs-groen"><span class="rs-naam">groen</span></div>
        <div
          v-for="(x, i) in getallen"
          :key="i"
          class="rs-stip"
          :class="{ 'is-zichtbaar': i < getrokken, 'is-nu': i === nu }"
          :style="{ left: `${x * 100}%` }"
        >
          <span>{{ i + 1 }}</span>
        </div>
      </div>
      <div class="rs-schaal"><span>0</span><span>{{ kansTekst }}</span><span>1</span></div>
      <div class="rs-lichten">
        <div
          v-for="(r, i) in rood"
          :key="i"
          class="rs-licht"
          :class="{ 'is-gedaan': i < getrokken, 'is-rood': i < getrokken && r }"
        >
          {{ i < getrokken ? (r ? 'rood' : 'groen') : '?' }}
        </div>
      </div>
      <p class="rs-teller">wachten = <strong>{{ wachten }}</strong></p>
    </div>
  </div>
  <p class="les-bijschrift rs-gedachte">{{ gedachte }}</p>
</template>

<style>
.rs { display: grid; grid-template-columns: 470px 1fr; column-gap: 24px; margin-top: 6px; align-items: start; }
.rs-code { background: var(--c-track); border-radius: var(--r-sm); padding: 12px 0; }
.rs-regel { padding: 3px 18px; border-left: 6px solid transparent; transition: background-color 0.3s ease; }
.rs-regel pre { margin: 0; font-family: var(--f-mono); font-size: 18px; line-height: 1.4; color: var(--c-ink); }
.rs-regel.is-aan { background: var(--c-sunflower); border-left-color: var(--c-forest); }
.rs-balk { position: relative; height: 56px; margin-top: 30px; display: flex; border-radius: var(--r-sm); overflow: visible; }
.rs-rood, .rs-groen {
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 20px; height: 100%;
}
.rs-rood .rs-naam { background: #A4161A; }
.rs-groen .rs-naam { background: #CDE8C8; }
.rs-rood { background: #A4161A; color: var(--c-cream); border-radius: var(--r-sm) 0 0 var(--r-sm); }
.rs-groen { flex: 1; background: #CDE8C8; color: var(--c-ink); border-radius: 0 var(--r-sm) var(--r-sm) 0; }
.rs-naam { position: relative; z-index: 1; background: inherit; padding: 0 6px; }
.rs-stip {
  position: absolute; top: -26px; width: 0; opacity: 0;
  transition: opacity 0.3s ease, left 0.3s ease;
}
.rs-stip span {
  position: absolute; left: -14px; top: 0; width: 28px; height: 28px; border-radius: 50%;
  background: var(--c-moss); color: var(--c-cream); font-weight: 700; font-size: 17px;
  display: flex; align-items: center; justify-content: center;
}
.rs-stip::after {
  content: ''; position: absolute; left: -1px; top: 28px; width: 2px; height: 54px; background: var(--c-moss);
}
.rs-stip.is-zichtbaar { opacity: 1; }
.rs-stip.is-nu { opacity: 1; }
.rs-stip.is-nu span { background: var(--c-sunflower); color: var(--c-ink); }
.rs-stip.is-nu::after { background: var(--c-ink); }
.rs-schaal { display: flex; justify-content: space-between; font-size: 18px; color: var(--c-moss); margin-top: 4px; }
.rs-lichten { display: flex; gap: 8px; margin-top: 18px; }
.rs-licht {
  flex: 1; text-align: center; padding: 8px 0; border-radius: var(--r-sm);
  font-weight: 700; font-size: 18px; color: var(--c-moss); box-shadow: inset 0 0 0 2px var(--c-sage);
  transition: background-color 0.3s ease;
}
.rs-licht.is-gedaan { background: #CDE8C8; color: var(--c-ink); box-shadow: none; }
.rs-licht.is-rood { background: #A4161A; color: var(--c-cream); }
.slidev-layout p.rs-teller { font-size: 28px; margin: 14px 0 0; }
.slidev-layout p.rs-gedachte { font-size: 24px; color: var(--c-ink); min-height: 2.6em; margin-top: 16px; max-width: 860px; }
@container dia (max-width: 700px) {
.rs { grid-template-columns: minmax(0, 1fr); row-gap: 14px; }
.rs-code { overflow-x: auto; }
.rs-regel { padding: 0 12px; }
.rs-regel pre { min-height: 34px; display: flex; align-items: center; font-size: 16px; }
}
</style>
