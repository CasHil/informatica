<script setup lang="ts">
/**
 * De schrapproef: negen wensen voor het programma van Noor (de trainer uit P.1). Per klik
 * schrappen we één wens en zien we wat dat met haar probleem doet. Pas bij de laatste klik
 * krijgen de uitkomsten hun naam: moet, zou moeten, kan, nu niet.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <Schrapproef />        zet `clicks: 10` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })

type Soort = 'a' | 'b' | 'c' | 'd'
const uitkomst: Record<Soort, { tekst: string; naam: string }> = {
  a: { tekst: 'Het probleem is niet meer opgelost', naam: 'moet' },
  b: { tekst: 'Opgelost, maar lastiger', naam: 'zou moeten' },
  c: { tekst: 'Noor merkt het amper', naam: 'kan' },
  d: { tekst: 'Een ander probleem, of kan niet', naam: 'nu niet' },
}
const wensen: { wens: string; soort: Soort; reden: string }[] = [
  { wens: 'Het rooster tonen', soort: 'c', reden: 'Het rooster staat al in de club-app.' },
  { wens: 'De lijst bewaren in een bestand', soort: 'a', reden: 'De reacties komen de hele middag binnen. Sluit je het programma, dan is alles weg.' },
  { wens: 'Doelpunten bijhouden', soort: 'd', reden: 'Dat lost een ander probleem op.' },
  { wens: 'Tonen wie komt en hoeveel', soort: 'a', reden: 'Zonder dit weet Noor nog niet wie er komt.' },
  { wens: 'Tonen wie nog niet reageerde', soort: 'b', reden: 'Ze kan het zelf aflezen, maar het kost tijd.' },
  { wens: 'Een herinnering naar ouders sturen', soort: 'd', reden: 'Een tekstprogramma kan geen berichten sturen.' },
  { wens: 'Aanmeldingen invoeren', soort: 'a', reden: 'Zonder invoer is er niets om te tonen.' },
  { wens: 'Melden of er genoeg spelers zijn', soort: 'a', reden: 'Zonder dit telt Noor zelf, en dat was het probleem.' },
  { wens: 'Kleuren en een logo', soort: 'c', reden: 'Ziet er leuk uit, maar lost niets op.' },
]
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), wensen.length + 1))
const zin = computed(() =>
  stap.value === 0 ? 'Wat gebeurt er met Noors probleem als we één wens schrappen?'
    : stap.value <= wensen.length ? wensen[stap.value - 1].reden
      : 'Zo heten ze: moet, zou moeten, kan en nu niet.',
)
</script>

<template>
  <div class="sp">
    <div
      v-for="(w, i) in wensen" :key="w.wens" class="sp-rij"
      :class="{ 'is-uit': stap === i + 1, 'is-klaar': stap > i }"
    >
      <span class="sp-wens">{{ w.wens }}</span>
      <span class="sp-uit" :class="'is-' + w.soort">{{ uitkomst[w.soort].tekst }}</span>
      <span class="sp-naam" :class="{ 'is-moet': w.soort === 'a', 'is-aan': stap > wensen.length }">{{ uitkomst[w.soort].naam }}</span>
    </div>
    <div class="sp-zin">{{ zin }}</div>
  </div>
</template>

<style>
.sp { margin-top: 2px; }
.sp-rij {
  display: grid;
  grid-template-columns: 330px 350px 130px;
  column-gap: 14px;
  align-items: center;
  height: 31px;
  margin-bottom: 3px;
}
.sp-wens {
  font-size: 19px;
  white-space: nowrap;
  transition: opacity 0.3s ease;
}
.sp-rij.is-uit .sp-wens { text-decoration: line-through; color: var(--c-moss); }
.sp-uit {
  font-size: 17px;
  padding: 2px 10px;
  border-radius: var(--r-sm);
  white-space: nowrap;
  opacity: 0;
  transition: opacity 0.3s ease;
}
.sp-rij.is-klaar .sp-uit { opacity: 1; }
.sp-uit.is-a { background: var(--c-forest); color: var(--c-cream); font-weight: 700; }
.sp-uit.is-b { background: var(--c-sage); color: var(--c-ink); }
.sp-uit.is-c { box-shadow: inset 0 0 0 2px var(--c-moss); color: var(--c-ink); }
.sp-uit.is-d { box-shadow: inset 0 0 0 2px var(--c-sage); color: var(--c-moss); }
.sp-naam {
  font-size: 19px;
  font-weight: 900;
  opacity: 0;
  transition: opacity 0.3s ease;
}
.sp-naam.is-aan { opacity: 1; }
.sp-naam.is-moet.is-aan {
  background: var(--c-sunflower);
  border-radius: var(--r-sm);
  padding: 0 8px;
  justify-self: start;
}
.sp-zin {
  margin-top: 8px;
  font-size: 21px;
  line-height: 1.3;
  min-height: 1.4em;
  color: var(--c-forest);
  font-weight: 700;
}

/* Telefoon: wens op een eigen regel, daaronder uitkomst en naam. */
@container dia (max-width: 700px) {
  .sp-rij { grid-template-columns: minmax(0, 1fr) auto; height: auto; row-gap: 2px; margin-bottom: 8px; }
  .sp-wens { grid-column: 1 / -1; white-space: normal; }
  .sp-uit { white-space: normal; justify-self: start; }
}
</style>
