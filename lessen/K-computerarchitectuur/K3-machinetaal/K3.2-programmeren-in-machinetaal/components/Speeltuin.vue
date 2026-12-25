<script setup lang="ts">
/**
 * De oefenmachine om mee te spelen: de docent (of een leerling) typt een programma, geeft
 * beginwaarden voor cellen en laat de machine stap voor stap of in één keer draaien.
 * Geen klikken in de presentatie: dit onderdeel bedien je zelf, in het venster dat de klas ziet.
 *
 *   <Speeltuin programma="LAAD 11&#10;BEWAAR 10&#10;STOP" data="10=7, 11=2" />
 *
 * Een regel mag een commentaar hebben na een puntkomma. Zelfde regels als machine.py.
 */
import { computed, ref } from 'vue'
import { CELLEN, motor, nieuw, type Toestand } from '../../../../../addon/gedeeld/motor'

const props = withDefaults(defineProps<{ programma?: string; data?: string }>(), { programma: '', data: '' })

const tekst = ref(props.programma)
const dataTekst = ref(props.data)
const melding = ref('')
const lengte = ref(0)
const s = ref<Toestand>(nieuw([], {}))

function parseData(t: string): Record<number, number> {
  const uit: Record<number, number> = {}
  for (const deel of t.split(/[,;\n]/)) {
    const m = deel.trim().match(/^(\d+)\s*=\s*(-?\d+)$/)
    if (m && Number(m[1]) < CELLEN) uit[Number(m[1])] = Number(m[2])
  }
  return uit
}

function laad() {
  const { code, fout } = motor.vertaal(tekst.value.split('\n'))
  melding.value = fout
  lengte.value = code.length
  s.value = nieuw(code, parseData(dataTekst.value))
}
function eenStap() {
  if (!s.value.gestopt && !s.value.fout) s.value = motor.stap(s.value)
}
function draai() {
  for (let i = 0; i < 500 && !s.value.gestopt && !s.value.fout; i++) s.value = motor.stap(s.value)
  if (!s.value.gestopt && !s.value.fout) s.value = { ...s.value, fout: 'Na 500 stappen nog niet gestopt: zit er een lus in?' }
}
laad()

const bericht = computed(() => melding.value || s.value.fout || s.value.tekst)
function cel(i: number) {
  const w = s.value.cellen[i]
  return { groot: String(w), klein: i < lengte.value ? motor.leesbaar(w) : '' }
}
</script>

<template>
  <div class="sp">
    <div class="sp-links">
      <textarea v-model="tekst" aria-label="Machinetaalprogramma" class="sp-tekst" rows="10" spellcheck="false" />
      <input v-model="dataTekst" class="sp-data" spellcheck="false" placeholder="cellen vooraf, bijvoorbeeld 10=7, 11=2">
      <div class="sp-knoppen">
        <button class="les-knop" @click="laad">Laad</button>
        <button class="les-knop" @click="eenStap">Stap</button>
        <button class="les-knop" @click="draai">Draai</button>
      </div>
    </div>
    <div class="sp-rechts">
      <div class="sp-proc">
        <span><i>teller</i><b>{{ s.teller }}</b></span>
        <span><i>A</i><b>{{ s.a }}</b></span>
        <span class="sp-scherm"><i>scherm</i><b>{{ s.uitvoer.join(' ') }}</b></span>
      </div>
      <div class="sp-rij">
        <div v-for="i in CELLEN" :key="i" class="sp-kolom">
          <div
            class="sp-cel"
            :class="{ 'is-opdracht': i - 1 < lengte, 'is-van': s.van === i - 1 && s.instr !== '', 'is-gevuld': s.nieuw === 'cel' && s.cel === i - 1 }"
          ><b>{{ cel(i - 1).groot }}</b><small>{{ cel(i - 1).klein }}</small></div>
          <div class="sp-adres">{{ i - 1 }}</div>
        </div>
      </div>
      <p class="sp-melding" :class="{ 'is-fout': melding || s.fout }">{{ bericht }}</p>
    </div>
  </div>
</template>

<style>
.sp { display: flex; gap: 22px; width: 880px; margin-top: 6px; }
.sp-links { width: 250px; display: flex; flex-direction: column; gap: 8px; }
.sp-tekst { font-family: var(--f-mono); font-size: 18px; line-height: 1.3; border: 2px solid var(--c-sage); border-radius: var(--r-sm); background: var(--c-cream); color: var(--c-ink); padding: 8px 10px; resize: none; }
.sp-data { font-family: var(--f-mono); font-size: 18px; border: 2px solid var(--c-sage); border-radius: var(--r-sm); background: var(--c-cream); color: var(--c-ink); padding: 6px 10px; }
.sp-knoppen { display: flex; gap: 8px; }
.sp-rechts { flex: 1; }
.sp-proc { display: flex; gap: 12px; background: var(--c-forest); border-radius: var(--r-sm); padding: 8px 12px; color: var(--c-cream); }
.sp-proc span { display: flex; align-items: center; gap: 6px; }
.sp-proc i { font-style: normal; font-weight: 700; font-size: 18px; color: var(--c-sage); }
.sp-proc b { min-width: 44px; height: 38px; display: flex; align-items: center; justify-content: center; background: var(--c-cream); color: var(--c-ink); border-radius: var(--r-sm); font-size: 22px; padding: 0 8px; }
.sp-scherm { flex: 1; }
.sp-scherm b { flex: 1; justify-content: flex-start; }
.sp-rij { display: grid; grid-template-columns: repeat(5, 1fr); gap: 5px; margin-top: 10px; }
.sp-kolom { display: flex; flex-direction: column; align-items: center; }
.sp-cel { box-sizing: border-box; width: 100%; height: 44px; display: flex; flex-direction: column; align-items: center; justify-content: center; background: var(--c-sage); border-radius: var(--r-sm); color: var(--c-ink); font-family: var(--f-mono); line-height: 1.1; }
.sp-cel b { font-size: 18px; }
.sp-cel small { font-size: 14px; min-height: 15px; }
.sp-cel.is-opdracht { background: var(--c-forest); color: var(--c-cream); }
.sp-cel.is-van { box-shadow: 0 0 0 3px var(--c-sunflower); }
.sp-cel.is-gevuld { background: var(--c-sunflower); color: var(--c-ink); }
.sp-adres { font-size: 15px; font-weight: 700; color: var(--c-moss); margin: 1px 0 3px; }
.slidev-layout p.sp-melding { font-size: 22px; min-height: 1.4em; margin-top: 2px; }
.slidev-layout p.sp-melding.is-fout { background: var(--c-sunflower); border-radius: var(--r-sm); padding: 2px 8px; }
@container dia (max-width: 700px) {
  .sp { flex-direction: column; width: 100%; }
  .sp-links { width: 100%; }
  .sp-data { min-height: 36px; box-sizing: border-box; }
  .sp-knoppen .les-knop { min-height: 36px; min-width: 64px; }
  .sp-proc { flex-wrap: wrap; }
  .sp-cel small { font-size: 16px; }
  .sp-adres { font-size: 16px; }
}
</style>
