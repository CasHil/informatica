<script setup lang="ts">
/**
 * Eén dag in het epidemiemodel met acht mensen, één klik per gebeurtenis.
 * Bovenste rij: de toestand van gisteren (verandert niet tijdens de dag).
 * Onderste rij: de nieuwe toestand, die langzaam wordt ingevuld.
 * V = vatbaar (gezond, kan besmet worden), B = besmet, H = hersteld.
 * De getallen komen uit echt Python (random.seed(59), KANS 0,5, HERSTEL 0,2,
 * 2 ontmoetingen per besmette). Het beeld hangt alleen af van het kliknummer.
 *
 * Zet `clicks: 7` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Stap { wijs: number[]; nieuw: string[]; zeg: string }
const props = withDefaults(defineProps<{ stappen?: Stap[] }>(), {
  stappen: () => [{"wijs":[],"nieuw":["V","V","B","V","V","B","V","H"],"zeg":"Gisteren: twee mensen zijn besmet (2 en 5), één is hersteld (7). De rij eronder is een kopie: daar schrijf ik de nieuwe toestand in."},{"wijs":[2,3],"nieuw":["V","V","B","B","V","B","V","H"],"zeg":"Besmette 2 ontmoet 3. Die is gezond: ik gooi. 0,08 is kleiner dan 0,50, dus 3 wordt besmet."},{"wijs":[2,7],"nieuw":["V","V","B","B","V","B","V","H"],"zeg":"Besmette 2 ontmoet 7. Die is al hersteld: niet gooien, er gebeurt niets."},{"wijs":[2],"nieuw":["V","V","H","B","V","B","V","H"],"zeg":"2 gooit voor herstel: 0,02 is kleiner dan 0,20. 2 is hersteld."},{"wijs":[5,4],"nieuw":["V","V","H","B","V","B","V","H"],"zeg":"Besmette 5 ontmoet 4. Die is gezond: ik gooi. 0,71 is niet kleiner dan 0,50, dus er gebeurt niets."},{"wijs":[5,0],"nieuw":["V","V","H","B","V","B","V","H"],"zeg":"Besmette 5 ontmoet 0. Die is gezond: ik gooi. 0,93 is niet kleiner dan 0,50, dus er gebeurt niets."},{"wijs":[5],"nieuw":["V","V","H","B","V","B","V","H"],"zeg":"5 gooit voor herstel: 0,48 is niet kleiner dan 0,20. 5 blijft besmet."},{"wijs":[],"nieuw":["V","V","H","B","V","B","V","H"],"zeg":"Klaar met alle besmette mensen. De nieuwe rij is de toestand van morgen: 3 en 5 zijn besmet, 2 en 7 zijn hersteld."}],
})

const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), props.stappen.length - 1))
const stap = computed(() => props.stappen[klik.value])
const gisteren = computed(() => props.stappen[0].nieuw)
const vorige = computed(() => (klik.value === 0 ? gisteren.value : props.stappen[klik.value - 1].nieuw))
const veranderd = (i: number) => stap.value.nieuw[i] !== vorige.value[i]
const naam: Record<string, string> = { V: 'gezond', B: 'besmet', H: 'hersteld' }
</script>

<template>
  <div class="ds">
    <p class="ds-kop">gisteren</p>
    <div class="ds-rij">
      <div
        v-for="(t, i) in gisteren"
        :key="i"
        class="ds-mens"
        :class="[`is-${t}`, { 'is-doet': stap.wijs.length > 0 && stap.wijs[0] === i, 'is-doel': stap.wijs.length === 2 && stap.wijs[1] === i }]"
      >
        <b>{{ i }}</b>
        <span>{{ naam[t] }}</span>
      </div>
    </div>
    <p class="ds-kop">nieuw (kopie, wordt ingevuld)</p>
    <div class="ds-rij">
      <div
        v-for="(t, i) in stap.nieuw"
        :key="i"
        class="ds-mens"
        :class="[`is-${t}`, { 'is-nieuw': veranderd(i) }]"
      >
        <b>{{ i }}</b>
        <span>{{ naam[t] }}</span>
      </div>
    </div>
    <p class="ds-zeg">{{ stap.zeg }}</p>
  </div>
</template>

<style>
.ds { width: 860px; }
.slidev-layout p.ds-kop { font-size: 18px; color: var(--c-moss); margin: 6px 0 4px; font-weight: 700; }
.ds-rij { display: grid; grid-template-columns: repeat(8, 1fr); gap: 8px; }
.ds-mens {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  height: 78px; border-radius: var(--r-sm); background: var(--c-sage); color: var(--c-ink);
  box-shadow: inset 0 0 0 0 transparent; transition: background-color 0.35s ease, box-shadow 0.25s ease;
}
.ds-mens b { font-size: 26px; font-weight: 900; line-height: 1; }
.ds-mens span { font-size: 17px; margin-top: 4px; }
.ds-mens.is-B { background: var(--c-sunflower); }
.ds-mens.is-H { background: var(--c-moss); color: var(--c-cream); }
.ds-mens.is-doet { box-shadow: inset 0 0 0 5px var(--c-forest); }
.ds-mens.is-doel { box-shadow: inset 0 0 0 5px var(--c-ink); border-radius: 30px; }
.ds-mens.is-nieuw { transform: translateY(-4px); box-shadow: 0 6px 0 var(--c-forest); }
.slidev-layout p.ds-zeg { font-size: 24px; margin-top: 14px; min-height: 2.7em; max-width: 840px; }
@container dia (max-width: 700px) {
.ds { width: 100%; }
.ds-rij { grid-template-columns: repeat(4, 1fr); gap: 6px; }
.ds-mens { height: 72px; }
}
</style>
