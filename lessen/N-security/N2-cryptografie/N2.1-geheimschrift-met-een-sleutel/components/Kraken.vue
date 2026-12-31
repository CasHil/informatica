<script setup lang="ts">
/**
 * Een gehusseld alfabet kraken door letters te tellen, één klik per denkstap.
 * Klik 1 telt de letters, daarna onthult elke klik een paar letters van het
 * briefje. Het beeld hangt alleen af van het kliknummer, dus terugstappen en
 * direct naar de slide springen werkt.
 *
 * Zet `clicks:` op de slide gelijk aan 1 + het aantal stappen (hier 7).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  /** Het onderschepte briefje, met spaties tussen de woorden. */
  cijfer?: string
  /** Sleutel: onder elke letter van A tot Z staat de cijferletter. */
  sleutel?: string
  /** Wat per klik (vanaf klik 2) bekend wordt; `*` betekent alles. */
  stappen?: string[]
  gedachten?: string[]
}>(), {
  cijfer: 'IW ETNA QHMFWA HQ ZXRB AWFWA YTN KW BTWOUWAUOXRRTAF KXA FXXA IW UXQWA AXXM ZWO QPUWPQ AWWQ NW VXUNW QWW WA DWMOWR ZWO ATWO XXA KW XAKWMWA',
  sleutel: 'XYLKWBFZTNJRQAHVGMUOPDICSE',
  stappen: () => ['E', 'N', 'A', 'HT', 'D', '*'],
  gedachten: () => [
    'Een onderschept briefje. De sleutel ken je niet.',
    'Tel de letters. W komt het vaakst voor: 25 keer.',
    'In het Nederlands is E de vaakste letter. Probeer W = E.',
    'WA is nu EA. A is de tweede letter: EN. Probeer A = N.',
    'Dubbele X: AXXM en FXXA. N_ _R en G_ _N: dubbele A. Probeer X = A.',
    'ZWO staat twee keer, met E in het midden: HET. Dus Z = H en O = T.',
    'KW en KXA: DE en DAN. K = D.',
    'De rest volgt uit de woorden die je nu kent.',
  ],
})

const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)
const ALFABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

// cijferletter -> echte letter
const terug = computed(() => {
  const m: Record<string, string> = {}
  for (let i = 0; i < 26; i++) m[props.sleutel[i]] = ALFABET[i]
  return m
})

const bekend = computed(() => {
  const n = Math.max(0, klik.value - 1)
  const uit = new Set<string>()
  for (const s of props.stappen.slice(0, n)) {
    if (s === '*') ALFABET.split('').forEach((l) => uit.add(l))
    else s.split('').forEach((l) => uit.add(l))
  }
  return uit // echte letters die bekend zijn
})

const telling = computed(() => {
  const t: Record<string, number> = {}
  for (const l of props.cijfer) if (l !== ' ') t[l] = (t[l] ?? 0) + 1
  return Object.entries(t).toSorted((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 8)
})
const hoogste = computed(() => telling.value[0][1])
const woorden = computed(() => props.cijfer.split(' '))
function toon(l: string) {
  const echt = terug.value[l]
  return bekend.value.has(echt) ? echt : l
}
function isBekend(l: string) {
  return bekend.value.has(terug.value[l])
}
const gedachte = computed(() => props.gedachten[Math.min(klik.value, props.gedachten.length - 1)])
</script>

<template>
  <div class="kr">
    <div class="kr-balken" :class="{ 'is-aan': klik >= 1 }">
      <div v-for="[l, n] in telling" :key="l" class="kr-kolom">
        <span class="kr-aantal">{{ n }}</span>
        <div class="kr-staaf" :style="{ height: `${(n / hoogste) * 96}px` }" />
        <span class="kr-letter" :class="{ 'is-bekend': isBekend(l) }">{{ l }}</span>
        <span class="kr-echt" :class="{ 'is-aan': isBekend(l) }">{{ terug[l] }}</span>
      </div>
    </div>
    <div class="kr-tekst">
      <span v-for="(w, i) in woorden" :key="i" class="kr-woord">
        <span
          v-for="(l, j) in w"
          :key="j"
          class="kr-l"
          :class="{ 'is-bekend': isBekend(l) }"
        >{{ toon(l) }}</span>
      </span>
    </div>
    <p class="kr-gedachte">{{ gedachte }}</p>
  </div>
</template>

<style>
.kr { margin-top: 6px; }
.kr-balken {
  display: flex;
  gap: 18px;
  align-items: flex-end;
  height: 168px;
  opacity: 0;
  transition: opacity 0.3s;
}
.kr-balken.is-aan { opacity: 1; }
.kr-kolom {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  width: 52px;
}
.kr-aantal { font-size: 18px; font-weight: 700; }
.kr-staaf {
  width: 38px;
  background: var(--c-forest);
  border-radius: 3px 3px 0 0;
  transition: height 0.3s;
}
.kr-letter {
  font-family: var(--f-mono);
  font-size: 22px;
  font-weight: 700;
  margin-top: 2px;
  color: var(--c-moss);
}
.kr-letter.is-bekend { color: var(--c-ink); text-decoration: line-through; }
.kr-echt {
  font-family: var(--f-mono);
  font-size: 22px;
  font-weight: 900;
  background: var(--c-sunflower);
  color: var(--c-ink);
  border-radius: var(--r-sm);
  padding: 0 8px;
  height: 28px;
  opacity: 0;
  transition: opacity 0.3s;
}
.kr-echt.is-aan { opacity: 1; }
.kr-tekst {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 18px;
  margin-top: 14px;
  font-family: var(--f-mono);
  font-size: 22px;
  line-height: 1.2;
}
.kr-l { color: var(--c-muted); }
.kr-l.is-bekend { color: var(--c-ink); font-weight: 900; opacity: 1; }
.slidev-layout p.kr-gedachte {
  font-size: var(--t-caption);
  color: var(--c-forest);
  font-weight: 700;
  margin-top: 14px;
}
@container dia (max-width: 700px) {
  .kr-balken { gap: 10px; }
  .kr-kolom { width: 46px; }
  .kr-staaf { width: 34px; }
}
</style>
