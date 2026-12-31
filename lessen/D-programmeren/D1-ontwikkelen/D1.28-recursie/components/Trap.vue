<script setup lang="ts">
/**
 * Een trap van blokjes die zichzelf bevat: een trap van hoogte n is een kolom van n blokjes
 * plus een trap van hoogte n - 1. Links de trap, rechts per hoogte één regel: eerst de vraag
 * die wacht, daarna het antwoord dat terugkomt. Het beeld hangt alleen af van het kliknummer.
 *
 *   <Trap :hoogte="5" />     clicks: 2 * hoogte - 1
 *   <Trap :hoogte="4" kaal /> alleen de trap, zonder regels (staat stil)
 *
 * Klik 1 tot en met hoogte - 1: steeds wordt de hoogste kolom losgemaakt (geel: die vraag wacht).
 * Klik hoogte: de trap van hoogte 1, dat weet je zo. Daarna komt per klik één antwoord terug.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  hoogte?: number
  at?: number
  kaal?: boolean
  /** Zijde van één blokje in px. */
  blok?: number
}>(), { hoogte: 5, at: 1, blok: 40 })

const { $clicks } = useSlideContext()
const k = computed(() =>
  props.kaal ? 0 : Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 2 * props.hoogte - 1))
const som = (j: number) => (j * (j + 1)) / 2

type Staat = 'rest' | 'wacht' | 'klaar'
function kolom(c: number): Staat {
  const n = props.hoogte
  if (k.value < n) return c > n - k.value ? 'wacht' : 'rest'
  return c <= 1 + (k.value - n) ? 'klaar' : 'wacht'
}
const kolommen = computed(() =>
  Array.from({ length: props.hoogte }, (_, i) => ({ c: i + 1, staat: kolom(i + 1) })))

const regels = computed(() => {
  const n = props.hoogte
  const uit: { j: number; tekst: string; staat: 'vraag' | 'wacht' | 'klaar'; nieuw: boolean }[] = []
  for (let j = n; j >= 1; j--) {
    const gevraagd = j === 1 ? n : n - j + 1
    const klaar = n + j - 1
    if (k.value >= klaar) {
      const tekst = j === 1 ? 'blokjes(1) = 1' : `blokjes(${j}) = ${j} + ${som(j - 1)} = ${som(j)}`
      uit.push({ j, tekst, staat: 'klaar', nieuw: k.value === klaar })
    }
    else if (k.value >= gevraagd) {
      uit.push({ j, tekst: `blokjes(${j}) = ${j} + blokjes(${j - 1})`, staat: 'wacht', nieuw: k.value === gevraagd })
    }
    else if (j === n) {
      uit.push({ j, tekst: `blokjes(${j}) = ?`, staat: 'vraag', nieuw: false })
    }
  }
  return uit
})
</script>

<template>
  <div class="tr" :class="{ 'is-kaal': kaal }" :style="{ '--tr-blok': `${blok}px` }">
    <div class="tr-trap" :style="{ height: `${hoogte * blok}px` }">
      <div v-for="kol in kolommen" :key="kol.c" class="tr-kolom" :class="`is-${kol.staat}`">
        <div v-for="b in kol.c" :key="b" class="tr-blok" />
      </div>
    </div>
    <div v-if="!kaal" class="tr-regels" :style="{ minHeight: `${hoogte * 44}px` }">
      <div
        v-for="r in regels"
        :key="r.j"
        class="tr-regel"
        :class="[`is-${r.staat}`, { 'is-nieuw': r.nieuw }]"
      >
        <span class="tr-tekst">{{ r.tekst }}</span>
        <span v-if="r.staat === 'wacht'" class="tr-wacht">wacht</span>
      </div>
    </div>
  </div>
</template>

<style>
.tr { display: flex; align-items: flex-end; gap: 56px; margin-top: 18px; }
.tr-trap { display: flex; align-items: flex-end; gap: 0; }
.tr-kolom { display: flex; flex-direction: column-reverse; }
.tr-blok {
  width: var(--tr-blok);
  height: var(--tr-blok);
  box-sizing: border-box;
  border: 2px solid var(--c-cream);
  border-radius: var(--r-sm);
  background: var(--c-sage);
  transition: background-color 0.35s ease;
}
.tr-kolom.is-wacht .tr-blok { background: var(--c-sunflower); }
.tr-kolom.is-klaar .tr-blok { background: var(--c-forest); }
.tr-regels { display: flex; flex-direction: column; gap: 6px; justify-content: flex-start; align-self: flex-start; }
.tr-regel {
  display: flex;
  align-items: center;
  gap: 14px;
  font-family: var(--f-mono);
  font-size: 23px;
  line-height: 1;
  padding: 7px 12px;
  border-radius: var(--r-sm);
  border-left: 6px solid transparent;
  color: var(--c-ink);
  animation: tr-in 0.3s ease;
}
@keyframes tr-in { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
.tr-regel.is-wacht { border-left-color: var(--c-sunflower); background: var(--c-track); }
.tr-regel.is-klaar { border-left-color: var(--c-forest); background: var(--c-sage); font-weight: 700; }
.tr-regel.is-nieuw { box-shadow: 0 0 0 3px var(--c-sunflower); }
.tr-wacht { font-family: var(--f-sans); font-size: 15px; font-weight: 700; color: var(--c-moss); }
</style>

<style>
@container dia (max-width: 700px) {
  .tr { gap: 20px; }
  .tr-regel { font-size: 20px; gap: 8px; padding: 7px 8px; }
  .tr-wacht { font-size: 16px; }
}
</style>
