<script setup lang="ts">
/**
 * Een regelmachine die de docent bedient: de klas zegt welke regel, de docent drukt.
 * Elke knop past één regel toe op het meest linkse symbool dat erbij hoort.
 * Is er geen nonterminal meer over, dan is het een woord van de taal.
 * Dit onderdeel hangt niet aan het kliknummer; bedien het in het venster dat de klas ziet.
 *
 * <Regelmachine :regels="[{ l: 'SOM', alt: ['CIJFER', 'CIJFER + SOM'] }]" start="SOM" />
 */
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{
  regels: { l: string; alt: string[] }[]
  start?: string
}>(), { start: 'SOM' })

const nt = computed(() => props.regels.map((r) => r.l))
const toestand = ref<string[][]>([[props.start]])
const regelLog = ref<string[]>([])

const nu = computed(() => toestand.value[toestand.value.length - 1])
const isNt = (s: string) => nt.value.includes(s)
const klaar = computed(() => !nu.value.some(isNt))
const woord = computed(() => nu.value.join(' '))

function kan(l: string) {
  return nu.value.includes(l)
}
function pas(l: string, alt: string) {
  const i = nu.value.indexOf(l)
  if (i < 0) return
  const nieuw = [...nu.value.slice(0, i), ...alt.split(/\s+/), ...nu.value.slice(i + 1)]
  toestand.value = [...toestand.value, nieuw]
  regelLog.value = [...regelLog.value, `${l} → ${alt}`]
}
function terug() {
  if (toestand.value.length > 1) {
    toestand.value = toestand.value.slice(0, -1)
    regelLog.value = regelLog.value.slice(0, -1)
  }
}
function opnieuw() {
  toestand.value = [[props.start]]
  regelLog.value = []
}
</script>

<template>
  <div class="rm">
    <div class="rm-regels">
      <div v-for="r in regels" :key="r.l" class="rm-regel">
        <span class="rm-links">{{ r.l }} →</span>
        <button
          v-for="a in r.alt"
          :key="a"
          class="les-knop rm-knop"
          :disabled="!kan(r.l) || klaar"
          @click.stop="pas(r.l, a)"
        >{{ a }}</button>
      </div>
    </div>
    <div class="rm-nu" :class="{ 'is-klaar': klaar }">
      <span
        v-for="(s, i) in nu"
        :key="i + s"
        :class="isNt(s) ? 'rm-nt' : 'rm-t'"
      >{{ s }}</span>
    </div>
    <p class="rm-melding">
      <template v-if="klaar">Geen nonterminal meer: <b>{{ woord.replace(/ /g, '') }}</b> is een woord van de taal.</template>
      <template v-else>Nog niet klaar: er staat nog een hoofdletterwoord.</template>
    </p>
    <div class="rm-knoppen">
      <button class="les-knop is-stil" :disabled="nu.length === 1 && toestand.length === 1" @click.stop="terug">Een stap terug</button>
      <button class="les-knop is-stil" @click.stop="opnieuw">Opnieuw</button>
      <span class="les-bijschrift rm-stappen">Stappen: {{ regelLog.length }}</span>
    </div>
  </div>
</template>

<style>
.rm { margin-top: 6px; }
.rm-regels { display: flex; flex-direction: column; gap: 10px; }
.rm-regel { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.rm-links { font-weight: 900; color: var(--c-forest); font-size: 26px; min-width: 150px; }
.rm-knop { font-family: var(--f-mono); font-size: 22px; padding: 4px 12px; }
.rm-nu {
  margin-top: 26px;
  min-height: 72px;
  display: flex;
  align-items: center;
  gap: 18px;
  font-size: 46px;
  padding: 6px 18px;
  border-radius: var(--r-sm);
  box-shadow: inset 0 0 0 2px var(--c-sage);
}
.rm-nu.is-klaar { background: var(--c-sunflower); box-shadow: none; }
.rm-nt { font-weight: 900; color: var(--c-forest); }
.rm-t { font-family: var(--f-mono); font-weight: 700; }
.slidev-layout p.rm-melding { font-size: 24px; margin: 12px 0 0; min-height: 34px; }
.rm-knoppen { display: flex; gap: 12px; align-items: center; margin-top: 10px; }
.rm-stappen { margin: 0 0 0 10px; }
@container dia (max-width: 700px) {
  .rm .les-knop { min-height: 40px; }
  .rm-knoppen { flex-wrap: wrap; }
  .rm-nu { font-size: 38px; flex-wrap: wrap; }
}
</style>
