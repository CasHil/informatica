<script setup lang="ts">
/**
 * Eén processor, meerdere programma's: de beurten achter elkaar. Eén klik is één beurt.
 * Elke rij is een programma; een blok betekent: dit programma had de processor.
 * Het beeld hangt alleen af van het kliknummer, dus terugstappen en springen werkt.
 * Zet `clicks:` op de slide gelijk aan het aantal beurten (zie `volgorde`): 9 voor de standaardwaarden.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  /** Naam en aantal beurten dat het programma nodig heeft. */
  programmas?: { naam: string; nodig: number }[]
  at?: number
}>(), {
  programmas: () => [
    { naam: 'Muziek', nodig: 3 },
    { naam: 'Chat', nodig: 2 },
    { naam: 'Spel', nodig: 4 },
  ],
  at: 1,
})

/** Om de beurt: wie nog werk heeft, krijgt één beurt. */
const volgorde = computed(() => {
  const rest = props.programmas.map(p => p.nodig)
  const uit: number[] = []
  while (rest.some(r => r > 0)) {
    for (let i = 0; i < rest.length; i++) {
      if (rest[i] > 0) { uit.push(i); rest[i]-- }
    }
  }
  return uit
})

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), volgorde.value.length))
const nu = computed(() => (stap.value > 0 ? volgorde.value[stap.value - 1] : null))
function klaar(i: number) {
  return volgorde.value.slice(0, stap.value).filter(v => v === i).length >= props.programmas[i].nodig
}
function toestand(i: number) {
  if (klaar(i)) return 'klaar'
  return nu.value === i ? 'bezig' : 'wacht'
}
</script>

<template>
  <div class="bt">
    <div class="bt-kop">
      <span class="bt-naam">Processor</span>
      <div class="bt-rij" :style="{ gridTemplateColumns: `repeat(${volgorde.length}, 1fr)` }">
        <span v-for="(v, s) in volgorde" :key="s" class="bt-nr" :class="{ 'is-nu': s === stap - 1 }">{{ s + 1 }}</span>
      </div>
      <span class="bt-status" />
    </div>
    <div v-for="(p, i) in programmas" :key="i" class="bt-lijn">
      <span class="bt-naam">{{ p.naam }}</span>
      <div class="bt-rij" :style="{ gridTemplateColumns: `repeat(${volgorde.length}, 1fr)` }">
        <span
          v-for="(v, s) in volgorde"
          :key="s"
          class="bt-vak"
          :class="{ 'is-blok': v === i && s < stap, 'is-nu': v === i && s === stap - 1 }"
        />
      </div>
      <span class="bt-status" :class="`is-${toestand(i)}`">{{ toestand(i) === 'bezig' ? 'aan de beurt' : toestand(i) === 'klaar' ? 'klaar' : stap === 0 ? '' : 'wacht' }}</span>
    </div>
    <p class="les-bijschrift bt-tekst">
      <template v-if="stap === 0">Drie programma's hebben werk. De processor kan er maar één tegelijk doen.</template>
      <template v-else>Beurt {{ stap }}: {{ programmas[nu!].naam }}. De rest wacht.</template>
    </p>
  </div>
</template>

<style>
.bt { margin-top: 12px; max-width: 860px; }
.bt-kop, .bt-lijn { display: grid; grid-template-columns: 110px 1fr 150px; align-items: center; gap: 14px; margin-bottom: 12px; }
.bt-naam { font-size: 22px; font-weight: 700; color: var(--c-forest); }
.bt-rij { display: grid; gap: 5px; }
.bt-nr { text-align: center; font-size: 16px; color: var(--c-moss); font-variant-numeric: tabular-nums; }
.bt-nr.is-nu { font-weight: 900; color: var(--c-forest); }
.bt-vak { height: 44px; border-radius: var(--r-sm); background: var(--c-sage); opacity: 0.35; transition: background-color 0.3s ease, opacity 0.3s ease; }
.bt-vak.is-blok { background: var(--c-forest); opacity: 1; }
.bt-vak.is-nu { background: var(--c-sunflower); }
.bt-status { font-size: 18px; color: var(--c-moss); }
.bt-status.is-bezig { color: var(--c-ink); font-weight: 900; }
.bt-status.is-klaar { color: var(--c-forest); font-weight: 700; }
.slidev-layout p.bt-tekst { font-size: var(--t-body); color: var(--c-ink); min-height: 1.6em; margin-top: 22px; }
@container dia (max-width: 700px) {
  .bt { max-width: 100%; }
  .bt-kop, .bt-lijn { grid-template-columns: 92px 1fr; gap: 2px 10px; }
  .bt-naam { font-size: 20px; }
  .bt-status { grid-column: 2; font-size: 16px; }
  .bt-kop .bt-status { display: none; }
}
</style>
