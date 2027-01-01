<script setup lang="ts">
/**
 * De wisselpuzzel: zet de waarden van a en b om met alleen regels van de vorm naam = naam.
 * De klas zegt welke regel erbij moet, de docent klikt hem aan. De vakjes laten na elke
 * regel zien wat er in het geheugen staat. Wie begint met a = b ziet de 3 verdwijnen:
 * een vakje bewaart één waarde, dus er is een derde vakje nodig.
 * Interactief: hangt niet aan het kliknummer.
 *
 * <Wissel />
 */
import { computed, ref } from 'vue'

const START = { a: 3, b: 8 }
const NAMEN = ['a', 'b', 'hulp'] as const
type Naam = typeof NAMEN[number]
const KEUZES: [Naam, Naam][] = [
  ['a', 'b'], ['b', 'a'], ['hulp', 'a'], ['hulp', 'b'], ['a', 'hulp'], ['b', 'hulp'],
]
const MAX = 4

const regels = ref<[Naam, Naam][]>([])

/** Het geheugen na alle regels: een pure functie van de gekozen regels. */
const geheugen = computed(() => {
  const g: Partial<Record<Naam, number>> = { ...START }
  for (const [links, rechts] of regels.value) g[links] = g[rechts]
  return g
})
const laatste = computed(() => regels.value[regels.value.length - 1]?.[0])
const gelukt = computed(() => geheugen.value.a === START.b && geheugen.value.b === START.a)
const kwijt = computed(() => {
  const waarden = Object.values(geheugen.value)
  return [START.a, START.b].find(w => !waarden.includes(w))
})
const vol = computed(() => regels.value.length >= MAX)

const melding = computed(() => {
  if (gelukt.value) return `Gewisseld in ${regels.value.length} regels.`
  if (kwijt.value !== undefined) return `De ${kwijt.value} staat in geen enkel vakje meer.`
  if (vol.value) return 'Vier regels gebruikt. Stap terug of begin opnieuw.'
  return `Doel: a wordt ${START.b} en b wordt ${START.a}.`
})

function kanNiet([, rechts]: [Naam, Naam]) {
  return gelukt.value || vol.value || geheugen.value[rechts] === undefined
}
function kies(k: [Naam, Naam]) {
  if (!kanNiet(k)) regels.value = [...regels.value, k]
}
</script>

<template>
  <div class="ws">
    <div class="ws-boven">
      <div>
        <div class="ws-kop">Programma</div>
        <div class="ws-code">
          <div class="ws-regel"><span class="ws-nr">1</span>a = {{ START.a }}</div>
          <div class="ws-regel"><span class="ws-nr">2</span>b = {{ START.b }}</div>
          <div
            v-for="n in MAX"
            :key="n"
            class="ws-regel"
            :class="{ 'is-nu': n === regels.length, 'is-leeg': n > regels.length }"
          >
            <span class="ws-nr">{{ n + 2 }}</span>{{ regels[n - 1] ? `${regels[n - 1][0]} = ${regels[n - 1][1]}` : ' ' }}
          </div>
        </div>
      </div>
      <div>
        <div class="ws-kop">Geheugen</div>
        <div class="ws-vakjes">
          <div
            v-for="n in NAMEN"
            :key="n"
            class="ws-vak"
            :class="{ 'is-aan': geheugen[n] !== undefined, 'is-nieuw': laatste === n }"
          >
            <span class="ws-naam">{{ n }}</span>
            <span class="ws-waarde">{{ geheugen[n] ?? '' }}</span>
          </div>
        </div>
        <p class="ws-melding" :class="{ 'is-gelukt': gelukt }">{{ melding }}</p>
        <div class="ws-knoppen">
          <button class="les-knop is-stil" :disabled="!regels.length" @click.stop="regels = regels.slice(0, -1)">Stap terug</button>
          <button class="les-knop is-stil" :disabled="!regels.length" @click.stop="regels = []">Opnieuw</button>
        </div>
      </div>
    </div>
    <div class="ws-keuzes">
      <button
        v-for="k in KEUZES"
        :key="k.join()"
        class="les-knop ws-keuze"
        :disabled="kanNiet(k)"
        @click.stop="kies(k)"
      >{{ k[0] }} = {{ k[1] }}</button>
    </div>
  </div>
</template>

<style>
.ws { margin-top: 4px; }
.ws-boven {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
  gap: 32px;
  align-items: start;
}
.ws-kop { font-size: 16px; font-weight: 700; color: var(--c-moss); margin-bottom: 6px; }
.ws-code {
  font-family: var(--f-mono);
  font-size: 19px;
  line-height: 1.42;
  background: var(--c-track);
  border-radius: var(--r-sm);
  padding: 10px 0;
}
.ws-regel {
  display: flex;
  white-space: pre;
  border-left: 5px solid transparent;
  transition: background-color 0.25s ease, border-color 0.25s ease;
}
.ws-regel.is-nu { background: var(--c-sage); border-left-color: var(--c-forest); }
.ws-regel.is-leeg .ws-nr { color: var(--c-muted); }
.ws-nr { width: 2.2em; text-align: right; padding-right: 0.8em; color: var(--c-forest); flex: none; }
.ws-vakjes { display: flex; gap: 14px; min-height: 66px; }
.ws-vak {
  display: flex;
  flex-direction: column;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.ws-vak.is-aan { opacity: 1; transform: none; }
.ws-naam { font-family: var(--f-mono); font-size: 15px; color: var(--c-forest); margin-bottom: 2px; }
.ws-waarde {
  font-family: var(--f-mono);
  font-size: 22px;
  font-weight: 700;
  min-width: 72px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sage);
  color: var(--c-ink);
  border-radius: var(--r-sm);
  transition: background-color 0.35s ease;
}
.ws-vak.is-nieuw .ws-waarde { background: var(--c-sunflower); }
.slidev-layout p.ws-melding {
  font-size: 22px;
  line-height: 1.3;
  margin: 14px 0 0;
  min-height: 2.6em;
  max-width: none;
}
.slidev-layout p.ws-melding.is-gelukt { font-weight: 700; color: var(--c-forest); }
.ws-knoppen { display: flex; gap: 12px; }
.ws-keuzes { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 18px; }
.les-knop.ws-keuze { font-family: var(--f-mono); font-size: 18px; padding: 7px 14px; }
@container dia (max-width: 700px) {
  .ws-naam { font-size: 16px; }
}
</style>
