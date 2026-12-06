<script setup lang="ts">
/**
 * Stroken met opdrachten in de goede volgorde leggen en dan pas uitvoeren.
 * De klas zegt de volgorde, de docent klikt de stroken aan. Een aangeklikte strook
 * schuift naar het programma (boven de streep). Nog een klik haalt hem terug.
 * "Voer uit" laat zien wat de computer op het scherm zet: precies wat er staat,
 * van boven naar beneden. Interactief: hangt niet aan het kliknummer.
 *
 * <Stroken />
 */
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{
  /** De teksten, in de volgorde waarin ze door elkaar op het werkblad staan (A, B, C ...). */
  teksten?: string[]
}>(), {
  teksten: () => ['Boe wie?', 'Klop klop.', 'Niet huilen, joh!', 'Wie is daar?', 'Boe.'],
})

const letters = 'ABCDEFGH'
const gekozen = ref<number[]>([])
const uitgevoerd = ref(false)

const rijen = computed(() => {
  const rest = props.teksten.map((_, i) => i).filter(i => !gekozen.value.includes(i))
  return [
    ...gekozen.value.map((i, n) => ({ i, nr: String(n + 1), inProgramma: true })),
    ...rest.map(i => ({ i, nr: letters[i], inProgramma: false })),
  ]
})
const uitvoer = computed(() => gekozen.value.map(i => props.teksten[i]))
const volgorde = computed(() => gekozen.value.map(i => letters[i]).join(' '))

function wissel(i: number) {
  uitgevoerd.value = false
  gekozen.value = gekozen.value.includes(i)
    ? gekozen.value.filter(g => g !== i)
    : [...gekozen.value, i]
}
function opnieuw() {
  gekozen.value = []
  uitgevoerd.value = false
}
</script>

<template>
  <div class="stroken">
    <div>
      <div class="stroken-kop">Programma {{ volgorde ? `(${volgorde})` : '' }}</div>
      <TransitionGroup name="strook" tag="div" class="stroken-lijst">
        <button
          v-for="r in rijen"
          :key="r.i"
          class="strook"
          :class="{ 'is-gekozen': r.inProgramma }"
          @click.stop="wissel(r.i)"
        >
          <span class="strook-nr">{{ r.nr }}</span>
          <span class="strook-code">print(<span class="strook-tekst">"{{ teksten[r.i] }}"</span>)</span>
        </button>
      </TransitionGroup>
    </div>
    <div>
      <div class="stroken-kop">Uitvoer</div>
      <div class="stroken-scherm">
        <template v-if="uitgevoerd">
          <div v-for="(u, n) in uitvoer" :key="n">{{ u }}</div>
        </template>
        <div v-else class="stroken-wacht">Eerst voorspellen, dan uitvoeren.</div>
      </div>
      <div class="stroken-knoppen">
        <button class="les-knop" :disabled="!gekozen.length" @click.stop="uitgevoerd = true">Voer uit</button>
        <button class="les-knop is-stil" @click.stop="opnieuw">Opnieuw</button>
      </div>
    </div>
  </div>
</template>

<style>
.stroken {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: 32px;
  margin-top: 6px;
  align-items: start;
}
.stroken-kop {
  font-size: 16px;
  font-weight: 700;
  color: var(--c-moss);
  margin-bottom: 6px;
  min-height: 22px;
}
.stroken-lijst { display: flex; flex-direction: column; gap: 7px; }
.strook {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  border: 0;
  border-radius: var(--r-sm);
  padding: 7px 14px 7px 10px;
  background: transparent;
  box-shadow: inset 0 0 0 2px var(--c-sage);
  color: var(--c-ink);
  font-family: var(--f-mono);
  font-size: 19px;
  line-height: 1.4;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.3s ease, box-shadow 0.3s ease;
}
.strook.is-gekozen { background: var(--c-sage); box-shadow: none; }
.strook-nr {
  width: 1.4em;
  text-align: center;
  font-family: var(--f-sans);
  font-weight: 900;
  color: var(--c-forest);
  flex: none;
}
.strook-tekst { color: var(--c-moss); }
.strook.is-gekozen .strook-tekst { color: var(--c-forest); }
.strook-move { transition: transform 0.45s cubic-bezier(0.65, 0, 0.35, 1); }
.stroken-scherm {
  font-family: var(--f-mono);
  font-size: 19px;
  line-height: 1.5;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm);
  padding: 12px 16px;
  min-height: 167px;
  white-space: pre-wrap;
}
.stroken-wacht { color: var(--c-sage); font-family: var(--f-sans); font-size: 18px; }
.stroken-knoppen { display: flex; gap: 12px; margin-top: 14px; }
</style>
