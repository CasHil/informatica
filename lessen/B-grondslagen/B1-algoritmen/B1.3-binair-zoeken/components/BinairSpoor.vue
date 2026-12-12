<script setup lang="ts">
/**
 * Binair zoeken stap voor stap, één klik per denkstap. De docent denkt hardop;
 * onder de rij staat de gedachte bij die stap. Het beeld hangt alleen af van
 * het kliknummer, dus terugstappen en direct naar de slide springen werkt.
 *
 * Zet `clicks:` op de slide gelijk aan het aantal stappen (zie `aantalStappen`):
 * voor de standaardrij en doel 37 zijn dat er 8.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  lijst?: number[]
  doel?: number
  at?: number
}>(), {
  lijst: () => [3, 7, 11, 14, 19, 23, 28, 31, 37, 41, 46, 52, 58, 63, 70],
  doel: 37,
  at: 1,
})

interface Beeld {
  laag: number | null
  hoog: number | null
  midden: number | null
  /** Vakjes links van `wegLinks` en rechts van `wegRechts` zijn afgevallen. */
  wegLinks: number
  wegRechts: number
  gevonden: boolean
  gedachte: string
}

const beelden = computed<Beeld[]>(() => {
  const l = props.lijst
  const uit: Beeld[] = []
  let laag = 0
  let hoog = l.length - 1
  let wegLinks = 0
  let wegRechts = l.length - 1
  uit.push({ laag: null, hoog: null, midden: null, wegLinks, wegRechts, gevonden: false,
    gedachte: `Ik zoek ${props.doel}. De rij is gesorteerd.` })
  uit.push({ laag, hoog, midden: null, wegLinks, wegRechts, gevonden: false,
    gedachte: `Het getal kan overal staan: laag = ${laag}, hoog = ${hoog}.` })
  while (laag <= hoog) {
    const midden = Math.floor((laag + hoog) / 2)
    const w = l[midden]
    if (w === props.doel) {
      uit.push({ laag, hoog, midden, wegLinks, wegRechts, gevonden: true,
        gedachte: `Midden = (${laag} + ${hoog}) // 2 = ${midden}. Daar staat ${w}. Gevonden op index ${midden}.` })
      break
    }
    uit.push({ laag, hoog, midden, wegLinks, wegRechts, gevonden: false,
      gedachte: `Midden = (${laag} + ${hoog}) // 2 = ${midden}. Daar staat ${w}.` })
    if (w < props.doel) {
      laag = midden + 1
      wegLinks = laag
      uit.push({ laag, hoog, midden: null, wegLinks, wegRechts, gevonden: false,
        gedachte: `${w} is kleiner dan ${props.doel}. Alles tot en met index ${midden} valt af: laag = ${laag}.` })
    }
    else {
      hoog = midden - 1
      wegRechts = hoog
      uit.push({ laag, hoog, midden: null, wegLinks, wegRechts, gevonden: false,
        gedachte: `${w} is groter dan ${props.doel}. Alles vanaf index ${midden} valt af: hoog = ${hoog}.` })
    }
  }
  if (!uit[uit.length - 1].gevonden) {
    uit[uit.length - 1].gedachte += ` Nu is laag groter dan hoog: ${props.doel} zit er niet in.`
  }
  return uit
})

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), beelden.value.length - 1))
const beeld = computed(() => beelden.value[stap.value])
const vergelijkingen = computed(() =>
  beelden.value.slice(0, stap.value + 1).filter(b => b.midden !== null).length)

const samen = computed(() => beeld.value.laag !== null && beeld.value.laag === beeld.value.hoog)
/** Laatste plek van midden, zodat de wijzer daar blijft staan terwijl hij vervaagt. */
const vorigMidden = computed(() => {
  for (let i = stap.value; i >= 0; i--) {
    const m = beelden.value[i].midden
    if (m !== null) return m
  }
  return Math.floor((props.lijst.length - 1) / 2)
})

const n = computed(() => props.lijst.length)
/** Horizontale plek van een wijzer, in procenten van de rij. */
function plek(i: number | null) {
  return `${(((i ?? 0) + 0.5) / n.value) * 100}%`
}
</script>

<template>
  <div class="spoor">
    <div class="spoor-boven">
      <div class="spoor-wijzer is-midden" :class="{ 'is-aan': beeld.midden !== null }" :style="{ left: plek(beeld.midden ?? vorigMidden) }">
        midden<span class="spoor-pijl" />
      </div>
    </div>
    <div class="spoor-rij" :style="{ gridTemplateColumns: `repeat(${n}, 1fr)` }">
      <div
        v-for="(w, i) in lijst"
        :key="i"
        class="spoor-vak"
        :class="{
          'is-weg': i < beeld.wegLinks || i > beeld.wegRechts,
          'is-midden': beeld.midden === i,
          'is-gevonden': beeld.gevonden && beeld.midden === i,
        }"
      >
        <span class="spoor-waarde">{{ w }}</span>
        <span class="spoor-index">{{ i }}</span>
      </div>
    </div>
    <div class="spoor-wijzers">
      <div class="spoor-wijzer" :class="{ 'is-aan': beeld.laag !== null }" :style="{ left: plek(beeld.laag) }">
        <span class="spoor-pijl" />{{ samen ? 'laag = hoog' : 'laag' }}
      </div>
      <div class="spoor-wijzer" :class="{ 'is-aan': beeld.hoog !== null && !samen }" :style="{ left: plek(beeld.hoog) }">
        <span class="spoor-pijl" />hoog
      </div>
    </div>
    <p class="spoor-gedachte">{{ beeld.gedachte }}</p>
    <p class="les-bijschrift">
      Vergelijkingen: <strong>{{ vergelijkingen }}</strong>
    </p>
  </div>
</template>

<style>
.spoor { margin-top: 4px; }
.spoor-rij { display: grid; gap: 5px; }
.spoor-vak {
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: opacity 0.4s ease;
}
.spoor-waarde {
  width: 100%;
  height: 54px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sage);
  border-radius: var(--r-sm);
  font-size: 22px;
  font-weight: 700;
  color: var(--c-ink);
  font-variant-numeric: tabular-nums;
  transition: background-color 0.3s ease, transform 0.3s ease;
}
.spoor-index {
  font-size: 15px;
  color: var(--c-moss);
  margin-top: 4px;
  font-variant-numeric: tabular-nums;
}
.spoor-vak.is-weg .spoor-waarde { background: transparent; color: #625F55; text-decoration: line-through; outline: 2px dashed #625F55; outline-offset: -2px; }
.spoor-vak.is-midden .spoor-waarde {
  background: var(--c-forest);
  color: var(--c-cream);
  transform: translateY(-4px);
}
.spoor-vak.is-gevonden .spoor-waarde {
  background: var(--c-sunflower);
  color: var(--c-ink);
}
.spoor-wijzers,
.spoor-boven {
  position: relative;
  height: 50px;
  margin-top: 2px;
}
.spoor-boven { height: 44px; margin: 0 0 8px; }
.spoor-wijzer {
  position: absolute;
  top: 0;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  white-space: nowrap;
  font-size: 18px;
  font-weight: 700;
  color: var(--c-moss);
  opacity: 0;
  transition: left 0.5s cubic-bezier(0.65, 0, 0.35, 1), opacity 0.3s ease;
}
.spoor-wijzer.is-aan { opacity: 1; }
.spoor-wijzer.is-midden { color: var(--c-forest); }
.spoor-pijl {
  width: 0;
  height: 0;
  border-left: 8px solid transparent;
  border-right: 8px solid transparent;
  border-bottom: 12px solid currentColor;
  margin-bottom: 2px;
}
.spoor-wijzer.is-midden .spoor-pijl {
  border-bottom: 0;
  border-top: 12px solid currentColor;
  margin: 2px 0 0;
}
.slidev-layout p.spoor-gedachte {
  font-size: var(--t-body);
  min-height: 2.7em;
  margin-top: 0;
  max-width: 848px;
}
@container dia (max-width: 700px) {
  .spoor-index { font-size: 16px; }
}
</style>
