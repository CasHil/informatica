<script setup lang="ts">
/**
 * Een transactie: een bankoverboeking in twee stappen (eerst eraf, dan erbij) die samen slagen of
 * samen niet. Stappen: 0 de saldi, 1 BEGIN, 2 het bedrag gaat van de ene rekening af, 3 het
 * erbij zetten (mislukt of lukt, naar `mislukt`), 4 ROLLBACK (alles terug) of COMMIT (alles
 * blijft). Het totaal onderaan wordt berekend. Het beeld hangt alleen af van het kliknummer. Zet
 * `clicks: 4` op de slide. Prop `mislukt`: of de tweede stap faalt (standaard ja).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ mislukt?: boolean; bedrag?: number }>(), { mislukt: true, bedrag: 30 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, Math.max(0, $clicks.value ?? 0)))

const begin = { Sam: 100, Noor: 50 }
const totaalBegin = begin.Sam + begin.Noor

// De saldi die je ziet, en of ze nog voorlopig zijn (in een transactie die nog niet klaar is).
const saldi = computed(() => {
  const s = { ...begin }
  if (stap.value >= 2) s.Sam -= props.bedrag
  if (stap.value >= 3 && !props.mislukt) s.Noor += props.bedrag
  if (stap.value >= 4 && props.mislukt) { s.Sam = begin.Sam; s.Noor = begin.Noor }
  return s
})
const voorlopig = computed(() => stap.value >= 1 && stap.value <= 3)
const totaal = computed(() => saldi.value.Sam + saldi.value.Noor)
const verschil = computed(() => totaalBegin - totaal.value)

const sql = computed(() => {
  const b = props.bedrag
  const regels = [
    { t: 'BEGIN;', aan: stap.value === 1 },
    { t: `UPDATE rekeningen SET saldo = saldo - ${b} WHERE naam = 'Sam';`, aan: stap.value === 2 },
    { t: `UPDATE rekeningen SET saldo = saldo + ${b} WHERE naam = 'Noor';`, aan: stap.value === 3 },
    { t: props.mislukt ? 'ROLLBACK;' : 'COMMIT;', aan: stap.value === 4 },
  ]
  return regels
})

const zin = computed(() => {
  const b = props.bedrag
  switch (stap.value) {
    case 0: return `Sam heeft €${begin.Sam} en Noor €${begin.Noor}: samen €${totaalBegin}. Sam wil €${b} overmaken aan Noor. Dat zijn twee aparte opdrachten: eerst bij Sam eraf, dan bij Noor erbij.`
    case 1: return 'BEGIN opent een transactie: een groep opdrachten die samen één geheel vormen. Alles wat nu gebeurt, is nog voorlopig.'
    case 2: return `Eerst gaat er €${b} van Sam af: hij heeft nu €${saldi.value.Sam}. Maar dat geld staat nog nergens: samen is er €${verschil.value} te weinig. Zo mag niemand het saldo zien.`
    case 3: return props.mislukt
      ? `Nu moet er €${b} bij Noor komen, maar dat mislukt (bijvoorbeeld door een storing). Noor heeft nog €${saldi.value.Noor} en het geld van Sam is kwijt: samen is er nog €${verschil.value} te weinig.`
      : `Nu komt er €${b} bij Noor: zij heeft €${saldi.value.Noor}. Samen is er weer €${totaal.value}, zoals het hoort.`
    default: return props.mislukt
      ? `ROLLBACK maakt alles sinds BEGIN ongedaan, ook de stap die wel lukte. Sam heeft weer €${saldi.value.Sam}, Noor €${saldi.value.Noor}: samen €${totaal.value}. Alles of niets: het geld is niet kwijtgeraakt.`
      : `COMMIT maakt alles definitief. Sam heeft €${saldi.value.Sam}, Noor €${saldi.value.Noor}: samen €${totaal.value}. Beide stappen zijn gelukt, dus ze blijven allebei.`
  }
})
const mislukkingNu = computed(() => props.mislukt && stap.value === 3)
</script>

<template>
  <div class="tr">
    <div class="tr-rek">
      <div v-for="(saldo, naam) in saldi" :key="naam" class="tr-kaart" :class="{ 'is-voorlopig': voorlopig, 'is-fout': mislukkingNu && naam === 'Noor' }">
        <div class="tr-naam">{{ naam }}</div>
        <div class="tr-saldo">€{{ saldo }}</div>
        <div class="tr-tag">{{ voorlopig ? 'voorlopig' : stap === 0 ? 'zeker' : 'definitief' }}</div>
      </div>
      <div class="tr-totaal" :class="{ 'is-fout': totaal !== totaalBegin }">
        <div class="tr-naam">Samen</div>
        <div class="tr-saldo">€{{ totaal }}</div>
        <div class="tr-tag">{{ totaal === totaalBegin ? 'klopt' : `€${verschil} verdwenen` }}</div>
      </div>
    </div>
    <div class="tr-sql">
      <div v-for="(r, i) in sql" :key="i" class="tr-regel" :class="{ 'is-aan': r.aan, 'is-fout': r.aan && mislukkingNu }">
        {{ r.t }}<span v-if="r.aan && mislukkingNu" class="tr-melding"> ✗ mislukt: storing</span>
      </div>
    </div>
    <p class="tr-zin">{{ zin }}</p>
  </div>
</template>

<style scoped>
.tr { display: flex; flex-direction: column; gap: 12px; }
.tr-rek { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.tr-kaart, .tr-totaal { background: #fff; border: 2px solid var(--c-sage); border-radius: 14px; padding: 10px 14px; transition: background 0.3s, border-color 0.3s; }
.tr-kaart.is-voorlopig { border-style: dashed; border-color: var(--c-sunflower); background: #ffffff; }
.tr-kaart.is-fout { border-color: #a8341f; background: #f6d6cd; }
.tr-totaal { background: transparent; border-style: dotted; }
.tr-totaal.is-fout { border-color: #a8341f; background: #f6d6cd; }
.tr-naam { font-weight: 700; font-size: 16px; color: var(--c-moss); }
.tr-saldo { font-size: 36px; font-weight: 800; color: var(--c-forest); font-variant-numeric: tabular-nums; }
.tr-tag { font-size: 14px; color: var(--c-moss); }
.tr-sql { font-family: var(--f-mono, monospace); font-size: 15px; background: #ffffff; border: 1px solid var(--c-rule); border-radius: 8px; padding: 8px 12px; display: flex; flex-direction: column; gap: 2px; }
.tr-regel { color: var(--c-muted); padding: 1px 4px; border-radius: 4px; overflow-wrap: anywhere; }
.tr-regel.is-aan { background: var(--c-sunflower); color: var(--c-ink); font-weight: 700; }
.tr-regel.is-fout { background: #f6d6cd; color: #a8341f; }
.tr-zin { margin: 0; font-size: 18px; line-height: 1.4; min-height: 4.2em; color: var(--c-ink); }
@media (max-width: 640px) { .tr-rek { grid-template-columns: 1fr 1fr; } .tr-saldo { font-size: 28px; } }
@container dia (max-width: 700px) {
  .tr-tag { font-size: 16px; }
  .tr-sql { font-size: 16px; }
}
@media (prefers-reduced-motion: reduce) { .tr-kaart, .tr-totaal { transition: none; } }
</style>
