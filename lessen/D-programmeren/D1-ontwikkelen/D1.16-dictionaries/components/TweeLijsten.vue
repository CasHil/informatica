<script setup lang="ts">
/**
 * Twee lijsten die bij elkaar horen: namen en cijfers op dezelfde index.
 * Opzoeken kost twee stappen, en als één lijst verschuift klopt niets meer.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 *
 *   klik 0: de twee lijsten
 *   klik 1: Daan gevonden in namen (index 2)
 *   klik 2: dezelfde index in cijfers: 5.5
 *   klik 3: Noor is weg uit namen, de rest schuift op
 *   klik 4: Daan heeft nu index 1, en daar staat in cijfers 8.0
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 4))

const namenVol = ['Sam', 'Noor', 'Daan', 'Yara']
const cijfers = ['6.5', '8.0', '5.5', '7.0']

/** Plek van elke naam in de bovenste rij; -1 betekent: weggehaald. */
const plek = computed(() => (stap.value >= 3 ? [0, -1, 1, 2] : [0, 1, 2, 3]))
const daan = computed(() => (stap.value >= 3 ? 1 : 2))
const naamAan = computed(() => stap.value === 1 || stap.value === 2 || stap.value === 4)
const cijferAan = computed(() => stap.value === 2 || stap.value === 4)
const tekst = computed(() => [
  'Twee lijsten. Wat dezelfde index heeft, hoort bij elkaar.',
  'Stap 1: ik zoek Daan in namen. Hij heeft index 2.',
  'Stap 2: ik kijk bij index 2 in cijfers. Daar staat 5.5.',
  'Noor gaat van school. Iemand haalt haar uit namen, en vergeet cijfers.',
  'Daan heeft nu index 1. Bij index 1 in cijfers staat 8.0. Dat is het cijfer van Noor.',
][stap.value])
</script>

<template>
  <div class="tl">
    <div class="tl-rij">
      <span class="tl-naam">namen</span>
      <div class="tl-baan">
        <div
          v-for="(n, i) in namenVol"
          :key="n"
          class="tl-vak is-tekst"
          :class="{ 'is-weg': plek[i] < 0, 'is-aan': n === 'Daan' && naamAan }"
          :style="{ left: `${(plek[i] < 0 ? i : plek[i]) * 25}%` }"
        >"{{ n }}"</div>
      </div>
    </div>
    <div class="tl-rij is-plek">
      <span class="tl-naam">index</span>
      <div class="tl-baan">
        <div v-for="i in 4" :key="i" class="tl-plek" :class="{ 'is-aan': (naamAan || cijferAan) && i - 1 === daan }" :style="{ left: `${(i - 1) * 25}%` }">{{ i - 1 }}</div>
      </div>
    </div>
    <div class="tl-rij">
      <span class="tl-naam">cijfers</span>
      <div class="tl-baan">
        <div
          v-for="(c, i) in cijfers"
          :key="i"
          class="tl-vak"
          :class="{ 'is-aan': cijferAan && i === daan, 'is-fout': stap === 4 && i === daan }"
          :style="{ left: `${i * 25}%` }"
        >{{ c }}</div>
      </div>
    </div>
    <p class="tl-zeg">{{ tekst }}</p>
  </div>
</template>

<style>
.tl { margin-top: 18px; }
.tl-rij { display: grid; grid-template-columns: 110px 1fr; align-items: center; }
.tl-naam { font-family: var(--f-mono); font-size: 22px; font-weight: 700; color: var(--c-forest); }
.tl-baan { position: relative; height: 70px; max-width: 700px; }
.tl-rij.is-plek .tl-baan { height: 34px; }
.tl-vak {
  position: absolute;
  top: 4px;
  width: calc(25% - 10px);
  height: 62px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sage);
  color: var(--c-ink);
  border-radius: var(--r-sm);
  font-family: var(--f-mono);
  font-size: 25px;
  font-weight: 700;
  transition: left 0.6s cubic-bezier(0.65, 0, 0.35, 1), opacity 0.4s ease, background-color 0.3s ease, color 0.3s ease;
}
.tl-vak.is-weg { opacity: 0; }
.tl-vak.is-aan { background: var(--c-forest); color: var(--c-cream); }
.tl-vak.is-fout { background: var(--c-sunflower); color: var(--c-ink); }
.tl-plek {
  position: absolute;
  top: 4px;
  width: calc(25% - 10px);
  text-align: center;
  font-size: 18px;
  font-weight: 700;
  color: var(--c-moss);
  font-variant-numeric: tabular-nums;
  transition: color 0.3s ease;
}
.tl-plek.is-aan { color: var(--c-forest); text-decoration: underline; text-underline-offset: 4px; }
.slidev-layout p.tl-zeg { font-size: var(--t-body); min-height: 2.7em; margin: 22px 0 0; max-width: 800px; }
</style>
