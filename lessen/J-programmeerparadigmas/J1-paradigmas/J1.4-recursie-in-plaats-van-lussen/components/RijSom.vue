<script setup lang="ts">
/**
 * De rij van het ontdek-spel: vier leerlingen met een getal en een lege stoel aan het eind.
 * Niemand mag iets doorkrassen en niemand kijkt verder dan zijn buur. De vraag "wat is de som
 * van de rest?" gaat naar rechts, de antwoorden komen naar links terug.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <RijSom />    clicks: 9 (bij vier leerlingen: 2 * aantal + 1)
 *
 * Klik 1 tot en met 4: leerling 1 tot en met 4 stelt de vraag (geel: wacht op de buur).
 * Klik 5: de lege stoel: de som van niemand is 0. Klik 6 tot en met 9: de antwoorden komen terug.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  getallen?: number[]
  namen?: string[]
  at?: number
}>(), {
  getallen: () => [3, 1, 4, 2],
  namen: () => ['Sam', 'Noor', 'Daan', 'Yara'],
  at: 1,
})

const { $clicks } = useSlideContext()
const n = computed(() => props.getallen.length)
const k = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 2 * n.value + 1))

// Het antwoord van leerling i (0 is de eerste): zijn getal plus de som van de rest.
const antwoord = computed(() => {
  const uit: number[] = Array(n.value).fill(0)
  let rest = 0
  for (let i = n.value - 1; i >= 0; i--) {
    rest += props.getallen[i]
    uit[i] = rest
  }
  return uit
})

type Staat = 'stil' | 'wacht' | 'klaar'
const leerlingen = computed(() => props.getallen.map((g, i) => {
  const gevraagd = i + 1
  const klaarOp = 2 * n.value + 1 - i
  let staat: Staat = 'stil'
  let tekst = ''
  if (k.value >= klaarOp) {
    staat = 'klaar'
    const rest = i === n.value - 1 ? 0 : antwoord.value[i + 1]
    tekst = `${g} + ${rest} = ${antwoord.value[i]}`
  }
  else if (k.value >= gevraagd) {
    staat = 'wacht'
    tekst = 'wat is de som van de rest?'
  }
  return { naam: props.namen[i], g, staat, tekst, nieuw: k.value === (staat === 'klaar' ? klaarOp : gevraagd) }
}))
const stoelKlaar = computed(() => k.value >= n.value + 1)
</script>

<template>
  <div class="rs">
    <div v-for="(l, i) in leerlingen" :key="i" class="rs-plek">
      <div class="rs-kaart" :class="[`is-${l.staat}`, { 'is-nieuw': l.nieuw }]">
        <span class="rs-getal">{{ l.g }}</span>
      </div>
      <p class="rs-naam">{{ l.naam }}</p>
      <p class="rs-tekst" :class="`is-${l.staat}`">{{ l.tekst }}&nbsp;</p>
    </div>
    <div class="rs-plek">
      <div class="rs-kaart rs-stoel" :class="{ 'is-klaar': stoelKlaar, 'is-nieuw': k === n + 1 }">
        <span class="rs-getal">{{ stoelKlaar ? 0 : '' }}</span>
      </div>
      <p class="rs-naam">lege stoel</p>
      <p class="rs-tekst" :class="stoelKlaar ? 'is-klaar' : ''">{{ stoelKlaar ? 'niemand: 0' : '' }}&nbsp;</p>
    </div>
  </div>
</template>

<style>
.rs { display: flex; gap: 16px; margin-top: 26px; align-items: flex-start; }
.rs-plek { width: 168px; display: flex; flex-direction: column; align-items: center; }
.rs-kaart {
  width: 120px; height: 120px; box-sizing: border-box;
  display: flex; align-items: center; justify-content: center;
  border-radius: var(--r-sm);
  background: var(--c-sage);
  transition: background-color 0.35s ease, box-shadow 0.35s ease;
}
.rs-kaart.is-wacht { background: var(--c-sunflower); }
.rs-kaart.is-klaar { background: var(--c-forest); }
.rs-kaart.is-klaar .rs-getal { color: var(--c-cream); }
.rs-kaart.is-nieuw { box-shadow: 0 0 0 4px var(--c-sunflower); }
.rs-stoel { background: transparent; box-shadow: inset 0 0 0 3px var(--c-sage); }
.rs-stoel.is-klaar { box-shadow: none; }
.rs-getal { font-family: var(--f-mono); font-size: 64px; font-weight: 700; color: var(--c-ink); line-height: 1; }
.rs-naam { margin: 10px 0 0; font-size: 22px; font-weight: 700; color: var(--c-forest); }
.rs-tekst { margin: 6px 0 0; font-size: 19px; line-height: 1.25; text-align: center; color: var(--c-moss); min-height: 48px; }
.rs-tekst.is-klaar { white-space: nowrap; font-family: var(--f-mono); font-size: 21px; font-weight: 700; color: var(--c-ink); }
@container dia (max-width: 700px) {
  .rs { flex-wrap: wrap; gap: 14px 12px; margin-top: 12px; }
  .rs-plek { width: 130px; }
  .rs-kaart { width: 100px; height: 100px; }
  .rs-getal { font-size: 48px; }
  .rs-naam { font-size: 18px; margin-top: 6px; }
  .rs-tekst { font-size: 16px; min-height: 40px; }
  .rs-tekst.is-klaar { font-size: 18px; }
}
</style>
