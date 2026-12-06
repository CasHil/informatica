<script setup lang="ts">
/**
 * Selection sort, ronde voor ronde, met de zin die na elke ronde waar blijft:
 * "na ronde k staan de k kleinste vooraan". Twee klikken per ronde: eerst zoeken
 * (de kleinste van de rest licht op), dan wisselen (het voorste stuk groeit).
 * Het beeld hangt alleen af van het kliknummer. Aantal klikken: 2 * (n - 1) + 1;
 * voor de standaardlijst van 5 getallen is dat 9. Zet `clicks: 9` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ lijst?: number[]; at?: number }>(), {
  lijst: () => [7, 2, 9, 4, 1],
  at: 1,
})

interface Beeld {
  getallen: number[]
  /** Aantal getallen vooraan dat vastligt. */
  voor: number
  /** Plek van de kleinste van de rest, of null. */
  min: number | null
  ronde: number
  gedachte: string
  zin: boolean
  eind: boolean
}

const beelden = computed<Beeld[]>(() => {
  const l = [...props.lijst]
  const n = l.length
  const uit: Beeld[] = [{
    getallen: [...l], voor: 0, min: null, ronde: 0, zin: false, eind: false,
    gedachte: 'Dit is de lijst. Er staat nog niets vast.',
  }]
  for (let r = 0; r < n - 1; r++) {
    let k = r
    for (let i = r + 1; i < n; i++) if (l[i] < l[k]) k = i
    uit.push({
      getallen: [...l], voor: r, min: k, ronde: r + 1, zin: false, eind: false,
      gedachte: `Ronde ${r + 1}: de kleinste van de rest is ${l[k]}.`,
    })
    const hulp = l[r]
    l[r] = l[k]
    l[k] = hulp
    uit.push({
      getallen: [...l], voor: r + 1, min: null, ronde: r + 1, zin: true, eind: false,
      gedachte: k === r ? `${l[r]} staat al op plek ${r}. Er hoeft niets te wisselen.` : `Wissel ${l[r]} naar plek ${r}.`,
    })
  }
  uit.push({
    getallen: [...l], voor: n - 1, min: null, ronde: n - 1, zin: true, eind: true,
    gedachte: 'Het laatste getal is dan vanzelf het grootste.',
  })
  return uit
})

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), beelden.value.length - 1))
const beeld = computed(() => beelden.value[stap.value])
const n = computed(() => props.lijst.length)
const voorop = computed(() => beeld.value.getallen.slice(0, beeld.value.voor).join(', '))
</script>

<template>
  <div class="rs">
    <div class="rs-rij" :style="{ gridTemplateColumns: `repeat(${n}, 1fr)` }">
      <div
        v-for="(g, i) in beeld.getallen"
        :key="i"
        class="rs-vak"
        :class="{ 'is-vast': i < beeld.voor, 'is-min': beeld.min === i }"
      >
        <span class="rs-waarde">{{ g }}</span>
        <span class="rs-index">{{ i }}</span>
      </div>
    </div>
    <div class="rs-accolades" :style="{ gridTemplateColumns: `${beeld.voor}fr ${n - beeld.voor}fr` }">
      <div class="rs-deel is-vast" :class="{ 'is-aan': beeld.voor > 0 }">vooraan</div>
      <div class="rs-deel" :class="{ 'is-aan': beeld.voor > 0 && n - beeld.voor >= 2 }">de rest</div>
    </div>
    <p class="rs-gedachte">{{ beeld.gedachte }}</p>
    <p class="rs-zin" :class="{ 'is-aan': beeld.zin }">
      <template v-if="beeld.zin">
        Na ronde {{ beeld.ronde }} staan de {{ beeld.voor }} kleinste vooraan, op volgorde: <strong>{{ voorop }}</strong>
      </template>
      <template v-else>&nbsp;</template>
    </p>
    <p class="rs-naam" :class="{ 'is-aan': beeld.eind }">Zo'n zin, die na elke ronde waar blijft, heet een <strong>invariant</strong>.</p>
  </div>
</template>

<style>
.rs { margin-top: 6px; }
.rs-rij { display: grid; gap: 8px; max-width: 700px; }
.rs-vak { display: flex; flex-direction: column; align-items: center; }
.rs-waarde {
  width: 100%;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sage);
  border-radius: var(--r-sm);
  font-size: 30px;
  font-weight: 700;
  color: var(--c-ink);
  transition: background-color 0.35s ease, color 0.35s ease, transform 0.35s ease;
}
.rs-vak.is-vast .rs-waarde { background: var(--c-forest); color: var(--c-cream); }
.rs-vak.is-min .rs-waarde { background: var(--c-sunflower); color: var(--c-ink); transform: translateY(-6px); }
.rs-index { font-size: 16px; color: var(--c-moss); margin-top: 4px; }
.rs-accolades { display: grid; gap: 8px; max-width: 700px; margin-top: 8px; height: 30px; }
.rs-deel {
  font-size: 18px;
  color: var(--c-moss);
  border-top: 3px solid var(--c-sage);
  padding-top: 4px;
  opacity: 0;
  transition: opacity 0.35s ease;
  white-space: nowrap;
  overflow: hidden;
}
.rs-deel.is-vast { border-top-color: var(--c-forest); color: var(--c-forest); font-weight: 700; }
.rs-deel.is-aan { opacity: 1; }
.slidev-layout p.rs-gedachte { font-size: var(--t-body); margin: 14px 0 0; min-height: 34px; }
.slidev-layout p.rs-zin {
  font-size: var(--t-body-lg);
  margin: 12px 0 0;
  min-height: 40px;
  opacity: 0;
  transition: opacity 0.35s ease;
}
.slidev-layout p.rs-zin.is-aan { opacity: 1; }
.slidev-layout p.rs-zin strong { background: var(--c-sunflower); border-radius: var(--r-sm); padding: 0 0.2em; }
.slidev-layout p.rs-naam {
  font-size: var(--t-body);
  margin: 10px 0 0;
  color: var(--c-forest);
  opacity: 0;
  transition: opacity 0.35s ease;
}
.slidev-layout p.rs-naam.is-aan { opacity: 1; }
</style>
