<script setup lang="ts">
/**
 * Het geheugen als rij dichte kluisjes, bedoeld voor het spel "jij bent de processor".
 * De docent bedient dit onderdeel in het venster dat de klas ziet; het hangt niet aan het kliknummer.
 *
 * LEES: klik op een kluisje; het gaat open, het vorige gaat dicht (het geheugen antwoordt één vraag tegelijk).
 * SCHRIJF: kies een getal, klik op een kluisje; de oude inhoud is weg.
 * Het logboek onder de rij telt het aantal vragen aan het geheugen.
 */
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{ start?: number[] }>(), {
  start: () => [14, 9, 23, 6, 41, 8, 30, 17, 3, 0],
})

const waarden = ref([...props.start])
const open = ref<number | null>(null)
const modus = ref<'lees' | 'schrijf'>('lees')
const getal = ref(0)
const logboek = ref<string[]>([])

function klik(i: number) {
  if (modus.value === 'lees') {
    open.value = i
    logboek.value.push(`LEES ${i} geeft ${waarden.value[i]}`)
  }
  else {
    waarden.value[i] = Math.max(0, Math.min(255, Math.round(Number(getal.value) || 0)))
    open.value = i
    logboek.value.push(`SCHRIJF ${waarden.value[i]} naar ${i}`)
  }
}
function opnieuw() {
  waarden.value = [...props.start]
  open.value = null
  logboek.value = []
}
const laatste = computed(() => logboek.value.slice(-4))
</script>

<template>
  <div class="kl">
    <div class="kl-rij">
      <div v-for="(w, i) in waarden" :key="i" class="kl-kolom">
        <button class="kl-vak" :class="{ 'is-open': open === i }" :aria-label="open === i ? `Kluisje ${i}: ${w}` : `Kluisje ${i}, dicht`" @click.stop="klik(i)">
          {{ open === i ? w : '' }}
        </button>
        <div class="kl-adres">{{ i }}</div>
      </div>
    </div>
    <div class="kl-bediening">
      <button class="les-knop" :class="{ 'is-stil': modus !== 'lees' }" @click.stop="modus = 'lees'">LEES</button>
      <button class="les-knop" :class="{ 'is-stil': modus !== 'schrijf' }" @click.stop="modus = 'schrijf'">SCHRIJF</button>
      <label v-if="modus === 'schrijf'" class="kl-getal">getal
        <input v-model.number="getal" type="number" min="0" max="255" @click.stop @keydown.stop>
      </label>
      <button class="les-knop is-stil" @click.stop="opnieuw">Opnieuw</button>
    </div>
    <p class="kl-telling">Vragen aan het geheugen: <b>{{ logboek.length }}</b></p>
    <p class="les-bijschrift kl-log">
      <span v-for="(r, i) in laatste" :key="logboek.length - laatste.length + i">{{ r }}<br></span>
    </p>
  </div>
</template>

<style>
.kl { width: 848px; margin-top: 6px; }
.kl-rij { display: flex; gap: 8px; }
.kl-kolom { width: 78px; display: flex; flex-direction: column; align-items: center; }
.kl-vak {
  box-sizing: border-box; width: 78px; height: 78px; border: 0; border-radius: var(--r-sm);
  background: var(--c-forest); color: var(--c-ink); font-family: var(--f-sans); font-size: 30px; font-weight: 700; cursor: pointer;
}
.kl-vak.is-open { background: var(--c-sunflower); }
.kl-adres { font-size: 22px; font-weight: 700; color: var(--c-moss); margin-top: 4px; }
.kl-bediening { display: flex; align-items: center; gap: 12px; margin-top: 10px; }
.kl-getal { font-size: 20px; display: flex; align-items: center; gap: 8px; }
.kl-getal input { width: 80px; font-size: 22px; font-family: var(--f-sans); padding: 4px 8px; border: 2px solid var(--c-forest); border-radius: var(--r-sm); background: var(--c-cream); color: var(--c-ink); }
.slidev-layout p.kl-telling { font-size: 22px; margin: 10px 0 0; }
.slidev-layout p.kl-log { margin-top: 4px; min-height: 5.2em; }
@container dia (max-width: 700px) {
  .kl { width: 100%; }
  .kl-rij { gap: 4px; }
  .kl-kolom, .kl-vak { width: 38px; }
  .kl-vak { height: 56px; font-size: 20px; }
  .kl-adres { font-size: 20px; }
  .kl-bediening { flex-wrap: wrap; row-gap: 8px; }
}
</style>
