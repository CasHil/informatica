<script setup lang="ts">
/**
 * De robot met knoppen: de klas dicteert een stappenplan, de docent tikt elke opdracht aan.
 * De robot voert hem meteen uit en de opdracht komt in de lijst. "Stap terug" haalt de
 * laatste opdracht weg. Hangt niet aan het kliknummer: bedien de slide in het venster dat de klas ziet.
 *
 *   <RobotDemo start="A1" doel="D4" />
 */
import { computed, ref } from 'vue'
import RobotVeld, { kijkWoord, leesStand, loop, vakNaam } from './RobotVeld.vue'

const props = withDefaults(defineProps<{ start?: string; kijkt?: string; doel?: string }>(),
  { start: 'A1', kijkt: 'omhoog', doel: '' })

const lijst = ref<string[]>([])
const begin = computed(() => leesStand(props.start, props.kijkt))
const vlag = computed(() => (props.doel ? leesStand(props.doel) : null))
const standen = computed(() => loop(begin.value, lijst.value))
const stand = computed(() => standen.value[standen.value.length - 1])
const opVlag = computed(() => !!vlag.value && vlag.value.kolom === stand.value.kolom && vlag.value.rij === stand.value.rij)
const vol = computed(() => lijst.value.length >= 24)

function doe(o: string) {
  if (stand.value.botsing || vol.value) return
  lijst.value = [...lijst.value, o]
}
function terug() { lijst.value = lijst.value.slice(0, -1) }
function opnieuw() { lijst.value = [] }

const melding = computed(() => {
  const plek = `Vakje ${vakNaam(stand.value)}, kijkt ${kijkWoord[stand.value.richting]}.`
  if (stand.value.botsing) return `${plek} Botsing: de robot kan niet vooruit en stopt.`
  if (opVlag.value) return `${plek} De robot staat op de vlag.`
  return plek
})
</script>

<template>
  <div class="rdemo">
    <div class="rdemo-links">
      <div class="rdemo-knoppen">
        <button class="les-knop" :disabled="stand.botsing || vol" @click.stop="doe('vooruit')">vooruit</button>
        <button class="les-knop" :disabled="stand.botsing || vol" @click.stop="doe('draai links')">draai links</button>
        <button class="les-knop" :disabled="stand.botsing || vol" @click.stop="doe('draai rechts')">draai rechts</button>
      </div>
      <ol class="rdemo-lijst">
        <li v-for="(o, i) in lijst" :key="i" :class="{ 'is-nu': i === lijst.length - 1 }">
          <span class="rdemo-nr">{{ i + 1 }}</span>{{ o }}
        </li>
      </ol>
      <div class="rdemo-knoppen is-onder">
        <button class="les-knop is-stil" :disabled="lijst.length === 0" @click.stop="terug">Stap terug</button>
        <button class="les-knop is-stil" :disabled="lijst.length === 0" @click.stop="opnieuw">Opnieuw</button>
        <span class="les-bijschrift rdemo-tel">{{ lijst.length }} {{ lijst.length === 1 ? 'opdracht' : 'opdrachten' }}</span>
      </div>
    </div>
    <div class="rdemo-rechts">
      <RobotVeld :stand="stand" :spoor="standen" :start="begin" :doel="vlag" />
      <p class="rdemo-melding">{{ melding }}</p>
    </div>
  </div>
</template>

<style>
.rdemo {
  display: flex;
  gap: 40px;
  align-items: flex-start;
  margin-top: -8px;
}
.rdemo-links { width: 470px; flex: none; }
.rdemo-knoppen { display: flex; gap: 10px; align-items: center; }
.rdemo-knoppen .les-knop { font-family: var(--f-mono); font-size: 18px; white-space: nowrap; padding-inline: 14px; }
.rdemo-knoppen.is-onder .les-knop { font-family: var(--f-sans); font-size: 18px; }
.rdemo-tel { margin: 0 0 0 auto; }
.slidev-layout ol.rdemo-lijst {
  list-style: none;
  padding: 0;
  margin: 14px 0;
  height: 232px;
  display: grid;
  grid-template-rows: repeat(8, 1fr);
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  gap: 2px 8px;
}
.slidev-layout ol.rdemo-lijst > li {
  font-family: var(--f-mono);
  font-size: 16px;
  line-height: 1;
  margin: 0;
  padding: 5px 6px;
  border-radius: var(--r-sm);
  white-space: nowrap;
}
.slidev-layout ol.rdemo-lijst > li::before,
.slidev-layout ol.rdemo-lijst > li::marker { content: none; display: none; }
.slidev-layout ol.rdemo-lijst > li.is-nu { background: var(--c-sunflower); font-weight: 700; }
.rdemo-nr { display: inline-block; width: 1.8em; color: var(--c-moss); font-size: 0.8em; }
.slidev-layout p.rdemo-melding {
  font-size: 20px;
  margin: 8px 0 0;
  max-width: 330px;
  min-height: 2.6em;
}
@container dia (max-width: 700px) {
  .rdemo { flex-direction: column; gap: 16px; align-items: stretch; }
  .rdemo-links { width: auto; }
  .rdemo-knoppen { flex-wrap: wrap; }
  .slidev-layout p.rdemo-melding { max-width: none; }
}
</style>
