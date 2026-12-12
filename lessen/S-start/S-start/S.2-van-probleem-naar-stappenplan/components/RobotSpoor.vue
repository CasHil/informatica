<script setup lang="ts">
/**
 * Een stappenplan voor de robot uitvoeren, één klik per opdracht. Links de lijst met
 * de opdracht die net is uitgevoerd, rechts het raster met de robot en zijn spoor.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <RobotSpoor :opdrachten="['vooruit', 'draai rechts', 'vooruit']" start="C1" doel="E3" />
 *
 * `clicks:` op de slide = het aantal opdrachten (keer `herhaal` als die is gezet).
 *   opbouw      een regel verschijnt pas als hij wordt uitgevoerd (voordoen: schrijven en lopen tegelijk)
 *   :herhaal    toont "herhaal N keer:" boven de lijst en voert de lijst N keer uit
 *   per-ronde   één klik per ronde in plaats van per opdracht (`clicks:` = herhaal)
 *   :stil       voer niets uit; toon alleen de beginstand (bij een vraag)
 * Wat je tussen de tags zet (bijvoorbeeld een <Keuze>) komt onder de lijst.
 * Met een negatieve `at` staat de eindstand er meteen, zonder gemarkeerde regel.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import RobotVeld, { kijkWoord, leesStand, loop, vakNaam } from './RobotVeld.vue'

const props = withDefaults(defineProps<{
  opdrachten: string[]
  start?: string
  kijkt?: string
  doel?: string
  herhaal?: number
  opbouw?: boolean
  perRonde?: boolean
  stil?: boolean
  toonLijst?: boolean
  at?: number
}>(), { start: 'A1', kijkt: 'omhoog', doel: '', herhaal: 0, opbouw: false, perRonde: false, stil: false, toonLijst: true, at: 1 })

const begin = computed(() => leesStand(props.start, props.kijkt))
const vlag = computed(() => (props.doel ? leesStand(props.doel) : null))
const rondes = computed(() => Math.max(1, props.herhaal))
const alle = computed(() => Array.from({ length: rondes.value }, () => props.opdrachten).flat())
const standen = computed(() => loop(begin.value, alle.value))

const { $clicks } = useSlideContext()
/** Het aantal opdrachten dat is uitgevoerd. */
const stap = computed(() => {
  if (props.stil) return 0
  const klik = Math.max(0, ($clicks.value ?? 0) - props.at + 1)
  return Math.min(klik * (props.perRonde ? props.opdrachten.length : 1), alle.value.length)
})
const stand = computed(() => standen.value[stap.value])
/** De eerste opdracht waarbij het misging; daarna telt niets meer. */
const botsStap = computed(() => standen.value.findIndex(s => s.botsing))
const laatste = computed(() => (botsStap.value > 0 ? Math.min(stap.value, botsStap.value) : stap.value))
const regel = computed(() => (laatste.value === 0 ? -1 : (laatste.value - 1) % props.opdrachten.length))
const ronde = computed(() => (laatste.value === 0 ? 0 : Math.floor((laatste.value - 1) / props.opdrachten.length) + 1))
const spoor = computed(() => standen.value.slice(0, stap.value + 1))
const opVlag = computed(() => !!vlag.value && vlag.value.kolom === stand.value.kolom && vlag.value.rij === stand.value.rij)
const klaar = computed(() => stap.value === alle.value.length)

const melding = computed(() => {
  const plek = `Vakje ${vakNaam(stand.value)}, kijkt ${kijkWoord[stand.value.richting]}.`
  if (stand.value.botsing) return `${plek} Botsing: de robot kan niet vooruit en stopt.`
  if (props.stil || !klaar.value || !vlag.value) return plek
  return opVlag.value ? `${plek} De robot staat op de vlag.` : `${plek} Klaar, maar de robot staat niet op de vlag.`
})
function zichtbaar(i: number) {
  if (!props.opbouw) return true
  return stap.value > i
}
</script>

<template>
  <div class="rspoor">
    <div v-if="toonLijst" class="rspoor-lijst" :class="{ 'is-lang': opdrachten.length > 8, 'is-breed': !!$slots.default }">
      <div v-if="herhaal" class="rspoor-kop">herhaal {{ herhaal }} keer:</div>
      <ol class="rspoor-ol" :class="{ 'is-ingesprongen': herhaal > 0 }">
        <li
          v-for="(o, i) in opdrachten"
          :key="i"
          :class="{ 'is-nu': regel === i && !perRonde && at > 0, 'is-verborgen': !zichtbaar(i), 'is-botsing': regel === i && stand.botsing }"
        >
          <span class="rspoor-nr">{{ i + 1 }}</span>{{ o }}
        </li>
      </ol>
      <div v-if="herhaal" class="les-bijschrift rspoor-ronde">
        {{ ronde === 0 ? `nog niet begonnen` : `ronde ${ronde} van ${herhaal}` }}
      </div>
      <slot />
    </div>
    <div class="rspoor-rechts">
      <RobotVeld :stand="stand" :spoor="spoor" :start="begin" :doel="vlag" :na-elkaar="perRonde" />
      <p class="rspoor-melding">{{ melding }}</p>
    </div>
  </div>
</template>

<style>
.rspoor {
  display: flex;
  gap: 56px;
  align-items: flex-start;
  margin-top: -8px;
}
.rspoor-lijst { width: 250px; flex: none; }
.rspoor-lijst.is-breed { width: 420px; }
.slidev-layout .rspoor-lijst ol.keuze { margin-top: 18px; gap: 12px 24px; }
.rspoor-kop {
  font-family: var(--f-mono);
  font-size: 22px;
  font-weight: 700;
  color: var(--c-forest);
  margin-bottom: 4px;
}
.slidev-layout .rspoor-lijst ol.rspoor-ol {
  list-style: none;
  padding: 0;
  margin: 0;
}
.slidev-layout .rspoor-lijst ol.rspoor-ol.is-ingesprongen { padding-left: 34px; }
.slidev-layout .rspoor-lijst ol.rspoor-ol > li {
  font-family: var(--f-mono);
  font-size: 22px;
  line-height: 1;
  margin: 0 0 4px;
  padding: 6px 10px;
  border-radius: var(--r-sm);
  white-space: nowrap;
  transition: background-color 0.25s ease, opacity 0.25s ease;
}
.slidev-layout .rspoor-lijst.is-lang ol.rspoor-ol > li { font-size: 18px; padding: 4px 10px; margin-bottom: 2px; }
.slidev-layout .rspoor-lijst ol.rspoor-ol > li::before,
.slidev-layout .rspoor-lijst ol.rspoor-ol > li::marker { content: none; display: none; }
.rspoor-nr {
  display: inline-block;
  width: 1.9em;
  color: var(--c-moss);
  font-size: 0.75em;
}
.slidev-layout .rspoor-lijst ol.rspoor-ol > li.is-nu { background: var(--c-sunflower); font-weight: 700; }
.slidev-layout .rspoor-lijst ol.rspoor-ol > li.is-nu .rspoor-nr { color: var(--c-forest); }
.slidev-layout .rspoor-lijst ol.rspoor-ol > li.is-verborgen { opacity: 0; }
.rspoor-ronde { min-height: 1.4em; }
.slidev-layout p.rspoor-melding {
  font-size: 22px;
  margin: 8px 0 0;
  max-width: 520px;
  min-height: 2.6em;
}
@container dia (max-width: 700px) {
  .rspoor { flex-direction: column; gap: 16px; align-items: stretch; }
  .rspoor-lijst, .rspoor-lijst.is-breed { width: auto; }
  .slidev-layout .rspoor-lijst.is-lang ol.rspoor-ol > li { font-size: 18px; }
  .rspoor-nr { font-size: 16px; }
  .slidev-layout p.rspoor-melding { max-width: none; }
}
</style>
