<script setup lang="ts">
/**
 * Galgje, bediend door de docent. De klas noemt een letter, de docent klikt hem aan.
 * Met "Toon hoe de computer zoekt" aan loopt er bij elke letter een wijzer langs alle
 * vakjes: de computer vergelijkt vakje voor vakje. Dan staan ook de indexen onder de vakjes.
 * Dit onderdeel hangt niet aan het kliknummer: bedien het in het venster dat de klas ziet.
 *
 *   <Galgje />
 *   <Galgje :woorden="['banaan', 'sleutel']" :maxFout="6" />
 *
 * "Nieuw woord" gaat naar het volgende woord van de lijst (na het laatste weer het eerste).
 */
import { computed, onBeforeUnmount, ref, inject, type Ref } from 'vue'
// Speed of the explorer on /vis/ pages (always 1 in the deck).
const snelheid = inject<Ref<number>>(Symbol.for('vis-snelheid'), ref(1))

const props = withDefaults(defineProps<{
  woorden?: string[]
  maxFout?: number
}>(), {
  woorden: () => ['banaan', 'sleutel', 'programma', 'kikker'],
  maxFout: 6,
})

const nr = ref(0)
const geraden = ref<string[]>([])
const toon = ref(false)
/** Vakje waar de wijzer nu staat, of -1. */
const wijzer = ref(-1)
/** De letter die nu gezocht wordt, en tot welk vakje de treffers al zichtbaar zijn. */
const bezig = ref('')
const bekeken = ref(0)
let klok: ReturnType<typeof setTimeout> | undefined

const woord = computed(() => props.woorden[nr.value % props.woorden.length])
const tekens = computed(() => woord.value.split(''))
const letters = 'abcdefghijklmnopqrstuvwxyz'.split('')
const fouten = computed(() =>
  geraden.value.filter(l => l !== bezig.value && !woord.value.includes(l)).length)
const verloren = computed(() => fouten.value >= props.maxFout)
const gewonnen = computed(() => !bezig.value && tekens.value.every(t => geraden.value.includes(t)))
const klaar = computed(() => gewonnen.value || verloren.value)

function zichtbaar(i: number) {
  const t = tekens.value[i]
  if (verloren.value) return true
  if (!geraden.value.includes(t)) return false
  // Tijdens het zoeken komt een treffer pas in beeld als de wijzer er is geweest.
  return t !== bezig.value || i <= wijzer.value
}

const melding = computed(() => {
  if (bezig.value && wijzer.value >= 0) {
    const raak = tekens.value[wijzer.value] === bezig.value
    return `Vakje ${wijzer.value}: is dit een ${bezig.value}? ${raak ? 'Ja.' : 'Nee.'}`
  }
  if (gewonnen.value) return 'Geraden!'
  if (verloren.value) return `Te veel fouten. Het woord was ${woord.value}.`
  return toon.value ? 'De computer bekijkt bij elke letter alle vakjes.' : 'Noem een letter.'
})

function stap() {
  if (wijzer.value >= tekens.value.length - 1) {
    wijzer.value = -1
    bezig.value = ''
    return
  }
  wijzer.value++
  bekeken.value++
  klok = setTimeout(stap, 450 / snelheid.value)
}

function raad(l: string) {
  if (bezig.value || klaar.value || geraden.value.includes(l)) return
  geraden.value = [...geraden.value, l]
  if (!toon.value) {
    bekeken.value += tekens.value.length
    return
  }
  bezig.value = l
  wijzer.value = -1
  klok = setTimeout(stap, 250 / snelheid.value)
}

function nieuw() {
  clearTimeout(klok)
  nr.value++
  geraden.value = []
  wijzer.value = -1
  bezig.value = ''
  bekeken.value = 0
}
onBeforeUnmount(() => clearTimeout(klok))
</script>

<template>
  <div class="galgje" @click.stop>
    <div class="galgje-rij">
      <div
        v-for="(t, i) in tekens"
        :key="`${nr}-${i}`"
        class="galgje-vak"
        :class="{ 'is-open': zichtbaar(i), 'is-wijzer': wijzer === i, 'is-gemist': verloren && !geraden.includes(t) }"
      >
        <span class="galgje-teken">{{ zichtbaar(i) ? t : '' }}</span>
        <span class="galgje-index" :class="{ 'is-aan': toon }">{{ i }}</span>
      </div>
    </div>
    <p class="galgje-melding">{{ melding }}</p>
    <div class="galgje-letters">
      <button
        v-for="l in letters"
        :key="l"
        class="galgje-letter"
        :class="{ 'is-raak': geraden.includes(l) && woord.includes(l) && bezig !== l, 'is-mis': geraden.includes(l) && !woord.includes(l) && bezig !== l }"
        :disabled="geraden.includes(l) || klaar || !!bezig"
        @click.stop="raad(l)"
      >{{ l }}</button>
    </div>
    <div class="galgje-onder">
      <span class="galgje-stand">Fout: <strong>{{ fouten }}</strong> van {{ maxFout }}</span>
      <span class="galgje-stand" :class="{ 'is-uit': !toon }">Vakjes bekeken: <strong>{{ bekeken }}</strong></span>
      <button class="les-knop" :class="{ 'is-stil': !toon }" @click.stop="toon = !toon">
        {{ toon ? 'Verberg hoe de computer zoekt' : 'Toon hoe de computer zoekt' }}
      </button>
      <button class="les-knop is-stil" @click.stop="nieuw">Nieuw woord</button>
    </div>
  </div>
</template>

<style>
.galgje { margin-top: 10px; }
.galgje-rij { display: flex; gap: 8px; }
.galgje-vak {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 76px;
  flex: none;
}
.galgje-teken {
  width: 100%;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--f-mono);
  font-size: 46px;
  font-weight: 700;
  color: var(--c-ink);
  background: var(--c-sage);
  border-radius: var(--r-sm);
  box-sizing: border-box;
  border: 3px solid transparent;
  transition: background-color 0.25s ease, border-color 0.2s ease, transform 0.2s ease;
}
.galgje-vak.is-open .galgje-teken { background: var(--c-sunflower); }
.galgje-vak.is-gemist .galgje-teken { background: transparent; border-color: var(--c-moss); color: var(--c-moss); }
.galgje-vak.is-wijzer .galgje-teken { border-color: var(--c-forest); transform: translateY(-5px); }
.galgje-index {
  font-size: 18px;
  line-height: 1.3;
  margin-top: 3px;
  color: var(--c-moss);
  font-variant-numeric: tabular-nums;
  opacity: 0;
  transition: opacity 0.3s ease;
}
.galgje-index.is-aan { opacity: 1; }
.slidev-layout p.galgje-melding {
  font-size: var(--t-body);
  margin: 8px 0 12px;
  min-height: 1.4em;
}
.galgje-letters {
  display: grid;
  grid-template-columns: repeat(13, 1fr);
  gap: 6px;
  max-width: 848px;
}
.galgje-letter {
  font-family: var(--f-mono);
  font-size: 26px;
  font-weight: 700;
  height: 50px;
  color: var(--c-forest);
  background: transparent;
  border: 0;
  border-radius: var(--r-sm);
  box-shadow: inset 0 0 0 2px var(--c-forest);
  cursor: pointer;
}
.galgje-letter:hover:not(:disabled) { background: var(--c-sage); }
.galgje-letter:disabled { cursor: default; opacity: 0.6; }
.galgje-letter.is-raak { background: var(--c-sunflower); box-shadow: none; color: var(--c-ink); opacity: 1; }
.galgje-letter.is-mis { box-shadow: inset 0 0 0 2px var(--c-sage); color: var(--c-moss); opacity: 0.45; }
.galgje-onder {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-top: 16px;
}
.galgje-stand { font-size: 20px; color: var(--c-ink); transition: opacity 0.3s ease; }
.galgje-stand.is-uit { opacity: 0; }

@container dia (max-width: 700px) {
  .galgje-rij { gap: 5px; }
  .galgje-vak { flex: 1 1 0; min-width: 0; max-width: 76px; width: auto; }
  .galgje-teken { height: 64px; font-size: 36px; }
  .galgje-letters { grid-template-columns: repeat(9, 1fr); max-width: 100%; }
  .galgje-letter { height: 44px; min-width: 0; }
  .galgje-onder { flex-wrap: wrap; gap: 10px 18px; }
}
</style>
