<script setup lang="ts">
/**
 * Een rij binaire kaarten, alleen om te tekenen. Een open kaart toont zijn stippen (of zijn getal),
 * een dichte kaart is een donkerblauwe rug. Wordt gebruikt door Kaarten, Omrekenen en Verdubbelen.
 */
const props = withDefaults(defineProps<{
  waarden: number[]
  open: boolean[]
  /** Teken stippen bij kaarten tot en met 16; grotere kaarten tonen hun getal. */
  stippen?: boolean
  /** Een tekst per kaart in het groot onder de rij, bijvoorbeeld 1 of 0. Leeg of null: niets. */
  bits?: (string | null)[] | null
  /** Een kleine tekst per kaart, bijvoorbeeld "+8". */
  onder?: (string | null)[] | null
  /** Index van de kaart die nu aan de beurt is. */
  markeer?: number | null
  klein?: boolean
  /** Kaarten reageren op een klik (alleen voor de interactieve demo). */
  klikbaar?: boolean
}>(), { stippen: true, bits: null, onder: null, markeer: null, klein: false, klikbaar: false })

const emit = defineEmits<{ kies: [i: number] }>()
const kolommen = (n: number) => (n >= 16 ? 4 : n >= 4 ? 2 : n)
const toonStippen = (w: number) => props.stippen && w <= 16
</script>

<template>
  <div class="kr" :class="{ 'is-klein': klein }">
    <div v-for="(w, i) in waarden" :key="w" class="kr-kolom">
      <div
        class="kr-kaart"
        :class="{ 'is-open': open[i], 'is-nu': markeer === i, 'is-klikbaar': klikbaar }"
        @click.stop="klikbaar && emit('kies', i)"
      >
        <template v-if="open[i]">
          <div v-if="toonStippen(w)" class="kr-stippen" :style="{ gridTemplateColumns: `repeat(${kolommen(w)}, 1fr)` }">
            <i v-for="s in w" :key="s" />
          </div>
          <b v-else class="kr-getal">{{ w }}</b>
        </template>
      </div>
      <div v-if="bits" class="kr-bit">{{ bits[i] ?? '' }}&nbsp;</div>
      <div v-if="onder" class="kr-onder">{{ onder[i] ?? '' }}&nbsp;</div>
    </div>
  </div>
</template>

<style>
.kr { display: flex; gap: 16px; justify-content: flex-start; }
.kr-kolom { display: flex; flex-direction: column; align-items: center; }
.kr-kaart {
  box-sizing: border-box;
  width: 104px;
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background: var(--c-forest);
  box-shadow: inset 0 0 0 4px var(--c-forest);
  transition: background-color 0.3s ease, box-shadow 0.3s ease;
}
.kr-kaart.is-open { background: var(--c-sage); box-shadow: inset 0 0 0 4px var(--c-forest); }
.kr-kaart.is-klikbaar { cursor: pointer; }
.kr-kaart.is-nu { box-shadow: inset 0 0 0 6px var(--c-sunflower); }
.kr-stippen { display: grid; gap: 7px; padding: 10px; }
.kr-stippen i { width: 17px; height: 17px; border-radius: 50%; background: var(--c-forest); }
.kr-getal { font-size: 44px; font-weight: 900; color: var(--c-forest); font-variant-numeric: tabular-nums; }
.kr-bit {
  margin-top: 8px;
  font-family: var(--f-mono);
  font-size: 40px;
  font-weight: 700;
  color: var(--c-forest);
  line-height: 1.1;
}
.kr-onder { font-size: 22px; color: var(--c-moss); font-variant-numeric: tabular-nums; min-height: 1.3em; }

.kr.is-klein { gap: 8px; }
.kr.is-klein .kr-kaart { width: 82px; height: 96px; border-radius: 8px; }
.kr.is-klein .kr-getal { font-size: 34px; }
.kr.is-klein .kr-bit { font-size: 34px; }
@container dia (max-width: 700px) {
  .kr { gap: 6px; }
  .kr-kaart { width: 74px; height: 120px; }
  .kr-stippen { gap: 4px; padding: 6px; }
  .kr-stippen i { width: 12px; height: 12px; }
  .kr.is-klein { gap: 5px; }
  .kr.is-klein .kr-kaart { width: 48px; height: 84px; }
  .kr.is-klein .kr-getal { font-size: 24px; }
  .kr.is-klein .kr-bit { font-size: 28px; }
  .kr-onder { font-size: 18px; }
}
</style>
