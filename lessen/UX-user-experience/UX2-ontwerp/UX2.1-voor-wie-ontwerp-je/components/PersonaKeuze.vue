<script setup lang="ts">
/**
 * Vier mogelijke startschermen voor de bibliotheek-app Leenhoek (A tot en
 * met D). Zonder klikken kiest de klas zelf. Per persoon twee klikken: eerst de persoon,
 * dan het scherm dat bij die persoon past (klik 1 tot en met 6); klik 7 laat zien dat D bij
 * niemand past. Het beeld hangt alleen af van het kliknummer. Zet `clicks: 7` op de
 * slide en gebruik `:alleen="true"` voor de slide waarop de klas kiest.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = defineProps<{ alleen?: boolean }>()

const personen = [
  { naam: 'Bep, 74', doel: 'Een boek verlengen voor de boete begint', context: 'Op de tablet, haar bril ligt in de andere kamer', past: 1 },
  { naam: 'Sam, 16', doel: 'Vrijdag een boek voor een boekverslag vinden', context: 'In de bus, met één hand, bijna bij de halte', past: 0 },
  { naam: 'Yusuf, 35', doel: 'Drie kinderboeken lenen en op tijd terugbrengen', context: 'Thuis, vergeet elke week de datum', past: 2 },
]
const tegels = ['A', 'B', 'C', 'D']
const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))
const persoon = computed(() => (klik.value >= 1 && klik.value <= 6 ? personen[Math.ceil(klik.value / 2) - 1] : null))
const past = computed(() => (persoon.value && klik.value % 2 === 0 ? persoon.value.past : -1))
function status(i: number) {
  if (props.alleen) return ''
  if (klik.value >= 7) return i === 3 ? 'is-niemand' : 'is-stil'
  if (past.value < 0) return ''
  return i === past.value ? 'is-past' : 'is-stil'
}
</script>

<template>
  <div class="pk" :class="{ 'pk-alleen': alleen }">
    <div class="pk-tegels">
      <div v-for="(t, i) in tegels" :key="t" class="pk-tegel" :class="status(i)">
        <p class="pk-letter">{{ t }}</p>
        <div class="pk-beeld">
          <template v-if="i === 0"><div class="pk-zoek" /><div class="pk-lijn" /><div class="pk-lijn" /><div class="pk-lijn kort" /></template>
          <template v-if="i === 1"><div class="pk-knop">Zoeken</div><div class="pk-knop">Mijn boeken</div><div class="pk-knop">Verlengen</div></template>
          <template v-if="i === 2"><div class="pk-rij"><span>Dier en baby</span><b>do 12</b></div><div class="pk-rij"><span>De reuzenpeer</span><b>do 12</b></div><div class="pk-rij"><span>Woeste zee</span><b>vr 20</b></div></template>
          <template v-if="i === 3"><div class="pk-omslagen"><i /><i /><i /><i /></div></template>
        </div>
        <p class="pk-naam">{{ ['Zoekbalk met resultaten', 'Drie grote knoppen', 'Mijn boeken met datum', 'Aanbevelingen met omslagen'][i] }}</p>
      </div>
    </div>
    <div v-if="!alleen" class="pk-rechts">
      <template v-if="persoon">
        <p :key="persoon.naam" class="pk-pers-naam">{{ persoon.naam }}</p>
        <p class="pk-pers-kop">Doel</p>
        <p class="pk-pers-tekst">{{ persoon.doel }}</p>
        <p class="pk-pers-kop">Situatie</p>
        <p class="pk-pers-tekst">{{ persoon.context }}</p>
        <p v-if="past < 0" class="pk-pers-kop">Schrijf één letter op.</p>
      </template>
      <template v-else-if="klik >= 7">
        <p class="pk-pers-naam">D past bij niemand</p>
        <p class="pk-pers-tekst">Mooi om te zien. Maar voor wie is het?</p>
      </template>
    </div>
  </div>
</template>

<style>
.pk { display: grid; grid-template-columns: 1fr 360px; gap: 40px; margin-top: 8px; }
.pk-alleen { grid-template-columns: 640px; }
.pk-tegels { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; align-content: start; }
.pk-tegel {
  border: 3px solid var(--c-forest); border-radius: 14px; padding: 8px 12px 10px; height: 168px; box-sizing: border-box;
  display: flex; flex-direction: column; transition: opacity 0.3s, background 0.3s;
}
.pk-tegel.is-stil { border-style: dashed; border-color: var(--c-muted); }
.pk-tegel.is-stil .pk-letter, .pk-tegel.is-stil .pk-naam, .pk-tegel.is-stil .pk-rij, .pk-tegel.is-stil .pk-rij b { color: var(--c-muted); }
.pk-tegel.is-stil .pk-rij { border-bottom-color: var(--c-muted); }
.pk-tegel.is-stil .pk-zoek, .pk-tegel.is-stil .pk-knop, .pk-tegel.is-stil .pk-omslagen i { background: var(--c-muted); }
.pk-tegel.is-past { background: var(--c-sage); }
.pk-tegel.is-niemand { border-style: dashed; }
.slidev-layout .pk-tegel p { margin: 0; }
.slidev-layout p.pk-letter { font-size: 22px; font-weight: 900; color: var(--c-forest); line-height: 1; }
.slidev-layout p.pk-naam { font-size: 18px; font-weight: 700; margin-top: auto; line-height: 1.1; }
.pk-beeld { display: flex; flex-direction: column; gap: 5px; margin: 4px 0; flex: 1; justify-content: center; }
.pk-zoek { height: 18px; border-radius: 9px; background: var(--c-forest); }
.pk-lijn { height: 8px; border-radius: 4px; background: var(--c-moss); opacity: 0.6; }
.pk-lijn.kort { width: 55%; }
.pk-knop { background: var(--c-forest); color: var(--c-cream); font-weight: 700; font-size: 18px; text-align: center; border-radius: 6px; padding: 1px 0; line-height: 1.2; }
.pk-rij { display: flex; justify-content: space-between; font-size: 18px; line-height: 1.2; border-bottom: 1px solid var(--c-moss); }
.pk-rij b { color: var(--c-forest); }
.pk-omslagen { display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: 6px; }
.pk-omslagen i { display: block; height: 44px; border-radius: 4px; background: var(--c-moss); opacity: 0.7; }
.pk-rechts { padding-top: 6px; }
.slidev-layout .pk-rechts p { margin: 0; }
.slidev-layout p.pk-pers-naam { font-size: 44px; font-weight: 900; color: var(--c-forest); line-height: 1.05; animation: pk-in 0.3s both; }
.slidev-layout p.pk-pers-kop { font-size: 20px; font-weight: 700; color: var(--c-moss); margin-top: 18px; }
.slidev-layout p.pk-pers-tekst { font-size: 24px; line-height: 1.25; }
@keyframes pk-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .pk-tegel { transition: none; } .slidev-layout p.pk-pers-naam { animation: none; } }
@container dia (max-width: 700px) {
.pk, .pk-alleen { grid-template-columns: 1fr; gap: 20px; }
.slidev-layout p.pk-pers-naam { font-size: 36px; }
}
</style>
