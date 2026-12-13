<script setup lang="ts">
/**
 * Lineair zoeken stap voor stap, één klik per vergelijking. Eén wijzer (i) loopt van voor
 * naar achter; elk bekeken vakje wordt doorgestreept, een vondst licht op. Onder de rij staat de
 * gedachte bij die stap en het aantal vergelijkingen tot nu toe. Zelfde beeld als
 * BinairSpoor in B1.3, zodat de klas de twee straks naast elkaar kan leggen.
 * Het beeld hangt alleen af van het kliknummer.
 *
 * Zet `clicks:` op het aantal stappen: de plek van het doel + 1, of de lengte + 1 als het
 * doel er niet in zit (voor de standaardrij en doel 36: 7).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  lijst?: number[]
  doel?: number
  at?: number
}>(), {
  lijst: () => [27, 8, 41, 15, 63, 4, 36, 52, 19, 70],
  doel: 36,
  at: 1,
})

interface Beeld { i: number | null; gevonden: boolean; gedachte: string }

const beelden = computed<Beeld[]>(() => {
  const l = props.lijst
  const uit: Beeld[] = [{ i: null, gevonden: false, gedachte: `Ik zoek ${props.doel}. De rij staat door elkaar.` }]
  for (let i = 0; i < l.length; i++) {
    if (l[i] === props.doel) {
      uit.push({ i, gevonden: true, gedachte: `Plek ${i}: daar staat ${l[i]}. Is het ${props.doel}? Ja. Gevonden op plek ${i}.` })
      return uit
    }
    uit.push({ i, gevonden: false, gedachte: `Plek ${i}: daar staat ${l[i]}. Is het ${props.doel}? Nee, door naar plek ${i + 1}.` })
  }
  uit.push({ i: null, gevonden: false, gedachte: `Er is geen plek ${l.length}. ${props.doel} zit er niet in: de uitvoer is -1.` })
  return uit
})

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), beelden.value.length - 1))
const beeld = computed(() => beelden.value[stap.value])
const vergelijkingen = computed(() => beelden.value.slice(1, stap.value + 1).filter(b => b.i !== null).length)
/** Hoe ver de wijzer al is gekomen: alles daarvoor is bekeken. */
const verst = computed(() => {
  for (let s = stap.value; s >= 0; s--) if (beelden.value[s].i !== null) return beelden.value[s].i as number
  return -1
})
const n = computed(() => props.lijst.length)
function plek(i: number) {
  return `${((i + 0.5) / n.value) * 100}%`
}
</script>

<template>
  <div class="lin">
    <div class="lin-rij" :style="{ gridTemplateColumns: `repeat(${n}, 1fr)` }">
      <div
        v-for="(w, i) in lijst"
        :key="i"
        class="lin-vak"
        :class="{
          'is-bekeken': i < verst || (i === verst && beeld.i === null),
          'is-nu': beeld.i === i && !beeld.gevonden,
          'is-gevonden': beeld.gevonden && beeld.i === i,
        }"
      >
        <span class="lin-waarde">{{ w }}</span>
        <span class="lin-index">{{ i }}</span>
      </div>
    </div>
    <div class="lin-wijzers">
      <div class="lin-wijzer" :class="{ 'is-aan': beeld.i !== null }" :style="{ left: plek(Math.max(verst, 0)) }">
        <span class="lin-pijl" />i = {{ Math.max(verst, 0) }}
      </div>
    </div>
    <p class="lin-gedachte">{{ beeld.gedachte }}</p>
    <p class="les-bijschrift">Vergelijkingen: <strong>{{ vergelijkingen }}</strong></p>
  </div>
</template>

<style>
.lin { margin-top: 18px; }
.lin-rij { display: grid; gap: 6px; }
.lin-vak { display: flex; flex-direction: column; align-items: center; transition: opacity 0.4s ease; }
.lin-waarde {
  width: 100%;
  height: 58px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sage);
  border-radius: var(--r-sm);
  font-size: 24px;
  font-weight: 700;
  color: var(--c-ink);
  font-variant-numeric: tabular-nums;
  transition: background-color 0.3s ease, transform 0.3s ease;
}
.lin-index { font-size: 15px; color: var(--c-moss); margin-top: 4px; font-variant-numeric: tabular-nums; }
.lin-vak.is-bekeken .lin-waarde { background: transparent; color: #5F5D84; text-decoration: line-through; outline: 2px dashed #5F5D84; outline-offset: -2px; }
.lin-vak.is-nu .lin-waarde { background: var(--c-forest); color: var(--c-cream); transform: translateY(-4px); }
.lin-vak.is-gevonden .lin-waarde { background: var(--c-sunflower); transform: translateY(-4px); }
.lin-wijzers { position: relative; height: 50px; margin-top: 2px; }
.lin-wijzer {
  position: absolute;
  top: 0;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  white-space: nowrap;
  font-size: 18px;
  font-weight: 700;
  color: var(--c-forest);
  opacity: 0;
  transition: left 0.45s cubic-bezier(0.65, 0, 0.35, 1), opacity 0.3s ease;
}
.lin-wijzer.is-aan { opacity: 1; }
.lin-pijl {
  width: 0;
  height: 0;
  border-left: 8px solid transparent;
  border-right: 8px solid transparent;
  border-bottom: 12px solid currentColor;
  margin-bottom: 2px;
}
.slidev-layout p.lin-gedachte { font-size: var(--t-body); min-height: 2.7em; margin-top: 4px; max-width: 848px; }
@container dia (max-width: 700px) {
  .lin-index { font-size: 16px; }
}
</style>
