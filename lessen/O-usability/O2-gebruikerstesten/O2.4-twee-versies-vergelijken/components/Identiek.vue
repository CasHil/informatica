<script setup lang="ts">
/**
 * Twee precies dezelfde versies, 10 gebruikers per versie, steeds opnieuw getest.
 * Elke klik laat meer rondes zien (1, 2, 3, 10, 100, 1000). De rondes komen uit een
 * vaste reeks (seed), dus het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 5` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const N = 10
const KANS = 2 / 3
const RONDES = [1, 2, 3, 10, 100, 1000]

function mulberry32(a: number) {
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const rnd = mulberry32(99)
const alle: { a: number; b: number }[] = []
for (let i = 0; i < 1000; i++) {
  let a = 0
  let b = 0
  for (let k = 0; k < N; k++) if (rnd() < KANS) a++
  for (let k = 0; k < N; k++) if (rnd() < KANS) b++
  alle.push({ a, b })
}

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(RONDES.length - 1, Math.max(0, $clicks.value ?? 0)))
const aantal = computed(() => RONDES[stap.value])
const laatste = computed(() => alle[aantal.value - 1])

const BAKKEN = Array.from({ length: 11 }, (_, i) => i - 5)
const telling = computed(() => {
  const t: Record<number, number> = {}
  for (const d of BAKKEN) t[d] = 0
  for (let i = 0; i < aantal.value; i++) {
    const d = Math.max(-5, Math.min(5, alle[i].b - alle[i].a))
    t[d]++
  }
  return t
})
const hoogste = computed(() => Math.max(3, ...Object.values(telling.value)))
const bBeter = computed(() => BAKKEN.filter(d => d >= 2).reduce((s, d) => s + telling.value[d], 0))
const aBeter = computed(() => BAKKEN.filter(d => d <= -2).reduce((s, d) => s + telling.value[d], 0))
const verschil = computed(() => laatste.value.b - laatste.value.a)
</script>

<template>
  <div class="idn">
    <div class="idn-links">
      <p class="idn-ronde">Ronde {{ aantal }}</p>
      <div v-for="v in ['a', 'b']" :key="v" class="idn-rij">
        <span class="idn-naam">{{ v.toUpperCase() }}</span>
        <span class="idn-stippen">
          <i v-for="k in N" :key="k" :class="{ 'is-vol': k <= laatste[v as 'a' | 'b'] }" />
        </span>
        <b class="idn-tel">{{ laatste[v as 'a' | 'b'] }}</b>
      </div>
      <p class="idn-verschil">
        B min A: <b>{{ verschil > 0 ? '+' : '' }}{{ verschil }}</b>
      </p>
    </div>
    <div class="idn-rechts">
      <div class="idn-hist">
        <div v-for="d in BAKKEN" :key="d" class="idn-bak">
          <span
            class="idn-balk"
            :class="{ 'is-b': d >= 2, 'is-a': d <= -2 }"
            :style="{ height: `${(telling[d] / hoogste) * 100}%` }"
          />
          <span class="idn-as">{{ d > 0 ? '+' : '' }}{{ d }}</span>
        </div>
      </div>
      <p class="les-bijschrift">
        B minstens 2 hoger: <b>{{ bBeter }}</b> van {{ aantal }}. A minstens 2 hoger: <b>{{ aBeter }}</b>.
      </p>
    </div>
  </div>
</template>

<style>
.idn {
  display: grid;
  grid-template-columns: 400px 1fr;
  gap: var(--s-gap);
  align-items: start;
  margin-top: 4px;
}
.slidev-layout p.idn-ronde { font-size: var(--t-heading); font-weight: 700; margin: 0 0 12px; color: var(--c-moss); }
.idn-rij { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
.idn-naam { font-size: var(--t-heading); font-weight: 900; width: 26px; }
.idn-stippen { display: grid; grid-template-columns: repeat(5, 26px); gap: 6px; }
.idn-stippen i {
  width: 26px; height: 26px; border-radius: 50%;
  box-shadow: inset 0 0 0 3px var(--c-forest);
  display: block;
}
.idn-stippen i.is-vol { background: var(--c-forest); }
.idn-tel { font-size: 56px; line-height: 1; font-variant-numeric: tabular-nums; color: var(--c-forest); min-width: 70px; text-align: right; }
.slidev-layout p.idn-verschil { font-size: var(--t-body); margin: 6px 0 0; }
.idn-hist { display: flex; align-items: flex-end; gap: 6px; height: 250px; border-bottom: 3px solid var(--c-forest); }
.idn-bak { flex: 1 1 0; height: 100%; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; position: relative; }
.idn-balk { width: 100%; background: var(--c-sage); border-radius: 3px 3px 0 0; transition: height 0.3s; min-height: 0; }
.idn-balk.is-b { background: var(--c-sunflower); }
.idn-balk.is-a { background: var(--c-forest); }
.idn-as { position: absolute; bottom: -30px; font-size: 18px; color: var(--c-moss); }
.idn-rechts .les-bijschrift { margin-top: 42px; color: var(--c-ink); font-size: 20px; }
@media (prefers-reduced-motion: reduce) { .idn-balk { transition: none; } }
@container dia (max-width: 700px) {
  .idn { grid-template-columns: minmax(0, 1fr); }
  .idn-hist { height: 200px; gap: 3px; }
  .idn-rechts { margin-bottom: 8px; }
}
</style>
