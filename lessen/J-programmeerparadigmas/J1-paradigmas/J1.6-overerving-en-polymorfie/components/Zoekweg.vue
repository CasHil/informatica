<script setup lang="ts">
/**
 * Waar zoekt Python een methode? Bovenaan de bovenklasse, eronder de subklassen, elk met de
 * methoden die ze zelf hebben. Elke klik is één aanroep: het object hangt als label aan zijn
 * klasse, Python zoekt eerst daar en gaat daarna naar boven. De klasse waar de methode wordt
 * gevonden kleurt donker, een klasse waar hij ontbreekt toont "nee". Het beeld hangt alleen af van
 * het kliknummer (klik 0 toont alleen de klassen).
 *
 *   <Zoekweg :klassen="[
 *     { naam: 'Rekening', methoden: ['__init__', 'storten', 'opnemen'] },
 *     { naam: 'Betaalrekening', van: 'Rekening', methoden: ['opnemen'] },
 *   ]" :aanroepen="[
 *     { tekst: 'noor.storten(10)', klasse: 'Betaalrekening', methode: 'storten', uit: 'saldo 30' },
 *   ]" />
 *
 * Zet `clicks:` op de slide gelijk aan het aantal aanroepen.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Klasse { naam: string; van?: string; methoden: string[] }
interface Aanroep { tekst: string; klasse: string; methode: string; uit?: string }

const props = withDefaults(defineProps<{
  klassen: Klasse[]
  aanroepen: Aanroep[]
  at?: number
}>(), { at: 1 })

const { $clicks } = useSlideContext()
const k = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.aanroepen.length))
const nu = computed(() => (k.value > 0 ? props.aanroepen[k.value - 1] : null))

const bovenaan = computed(() => props.klassen.filter(c => !c.van))
const onder = computed(() => props.klassen.filter(c => c.van))

const klasse = (naam?: string) => props.klassen.find(x => x.naam === naam)

// De zoekweg: van de klasse van het object omhoog tot de methode is gevonden.
const weg = computed(() => {
  const uit: { naam: string; gevonden: boolean }[] = []
  const aanroep = nu.value
  if (!aanroep) return uit
  let c = klasse(aanroep.klasse)
  while (c) {
    const gevonden = c.methoden.includes(aanroep.methode)
    uit.push({ naam: c.naam, gevonden })
    if (gevonden) break
    c = klasse(c.van)
  }
  return uit
})
const stand = (naam: string) => weg.value.find(w => w.naam === naam)
const zin = computed(() => {
  if (!nu.value || weg.value.length === 0) return ''
  const m = nu.value.methode
  const delen = weg.value.map(w => (w.gevonden ? `${w.naam} heeft ${m}.` : `${w.naam} heeft ${m} niet.`))
  return delen.join(' ') + (nu.value.uit ? ` Uitkomst: ${nu.value.uit}` : '')
})
</script>

<template>
  <div class="zw">
    <p class="zw-aanroep">{{ nu ? nu.tekst : '' }}&nbsp;</p>
    <div class="zw-rij">
      <div v-for="c in [...bovenaan, ...onder]" :key="c.naam" class="zw-klasse" :class="{ 'is-pad': stand(c.naam), 'is-vondst': stand(c.naam)?.gevonden }">
        <p class="zw-naam">{{ c.naam }}<span v-if="nu && nu.klasse === c.naam" class="zw-object">object</span></p>
        <p v-if="c.van" class="zw-van">erft van {{ c.van }}</p>
        <p v-for="m in c.methoden" :key="m" class="zw-methode" :class="{ 'is-aan': stand(c.naam)?.gevonden && nu?.methode === m }">{{ m }}</p>
        <p v-if="c.methoden.length === 0" class="zw-methode zw-leeg">geen eigen methoden</p>
        <p v-if="stand(c.naam) && !stand(c.naam)?.gevonden" class="zw-nee">{{ nu?.methode }}? nee</p>
      </div>
    </div>
    <p class="zw-zin">{{ zin }}&nbsp;</p>
  </div>
</template>

<style>
.zw { margin-top: 6px; }
.zw-aanroep { margin: 0 0 6px; font-family: var(--f-mono); font-size: 24px; font-weight: 700; color: var(--c-forest); min-height: 32px; }
.zw-rij { display: flex; gap: 14px; align-items: flex-start; }
.zw-klasse { flex: 1; min-width: 0; padding: 6px 12px; box-sizing: border-box; background: var(--c-sage); border-radius: var(--r-sm); border: 3px solid transparent; transition: background-color 0.3s ease, border-color 0.3s ease; }
.zw-klasse.is-pad { border-color: var(--c-sunflower); }
.zw-klasse.is-vondst { background: var(--c-forest); border-color: var(--c-sunflower); }
.zw-klasse.is-vondst .zw-naam, .zw-klasse.is-vondst .zw-methode, .zw-klasse.is-vondst .zw-van { color: var(--c-cream); }
.zw-klasse.is-vondst .zw-methode.is-aan { color: var(--c-ink); }
.zw-naam { margin: 0; font-size: 18px; font-weight: 700; color: var(--c-forest); display: flex; justify-content: space-between; gap: 8px; }
.zw-van { margin: 0 0 2px; font-size: 14px; color: var(--c-forest); }
.zw-object { font-size: 13px; background: var(--c-sunflower); color: var(--c-ink); border-radius: 4px; padding: 0 6px; }
.zw-methode { margin: 0; font-family: var(--f-mono); font-size: 16px; line-height: 1.4; color: var(--c-ink); padding: 0 4px; border-radius: 4px; }
.zw-methode.zw-leeg { font-family: var(--f-sans); font-size: 14px; color: var(--c-forest); }
.zw-methode.is-aan { background: var(--c-sunflower); color: var(--c-ink); font-weight: 700; }
.zw-nee { margin: 2px 0 0; font-size: 14px; font-weight: 700; color: var(--c-forest); }
.zw-zin { margin: 8px 0 0; font-size: 18px; font-weight: 700; color: var(--c-forest); min-height: 48px; }

.slidev-layout .zw p { margin: 0; padding-top: 0; padding-bottom: 0; }
.slidev-layout .zw .zw-methode { line-height: 1.3; }
.slidev-layout .zw .zw-zin { margin-top: 8px; }
@container dia (max-width: 700px) {
  .zw-rij { flex-direction: column; gap: 8px; align-items: stretch; }
  .zw-aanroep { font-size: 20px; }
  .zw-van, .zw-nee, .zw-object, .zw-methode.zw-leeg { font-size: 16px; }
  .zw-zin { font-size: 18px; }
}
</style>
