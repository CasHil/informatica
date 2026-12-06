<script setup lang="ts">
/**
 * Verdelen in hele groepen en een rest: een balk van `totaal` waar steeds een stuk van `per`
 * af gaat tot er geen heel stuk meer past. Daarna krijgen de twee uitkomsten hun Python-teken:
 * `totaal // per` (hoe vaak past het) en `totaal % per` (wat blijft over).
 * Het beeld hangt alleen af van het kliknummer.
 *
 * Voor 200 en 60: klik 1, 2, 3 = een heel uur eraf, klik 4 = de rest, klik 5 = //, klik 6 = %.
 * Aantal klikken: (totaal // per) + 3. Zet `clicks:` op de slide daaraan gelijk.
 *
 *   <Verdeel :totaal="200" :per="60" groep="uur" eenheid="minuten" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  totaal?: number
  per?: number
  groep?: string
  eenheid?: string
  at?: number
}>(), { totaal: 200, per: 60, groep: 'uur', eenheid: 'minuten', at: 1 })

const { $clicks } = useSlideContext()
const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))
const keren = computed(() => Math.floor(props.totaal / props.per))
const rest = computed(() => props.totaal % props.per)
const af = computed(() => Math.min(stap.value, keren.value))
const toonRest = computed(() => stap.value > keren.value)
const toonDeel = computed(() => stap.value > keren.value + 1)
const toonMod = computed(() => stap.value > keren.value + 2)
const pct = (n: number) => `${(n / props.totaal) * 100}%`

const zeg = computed(() => {
  if (stap.value === 0) return `${props.totaal} ${props.eenheid}. Hoe vaak past er ${props.per} in?`
  if (!toonRest.value) return `${af.value} keer ${props.per} is ${af.value * props.per}. Nog ${props.totaal - af.value * props.per} over.`
  if (!toonDeel.value) return `Er past geen heel ${props.groep} meer in. Er blijft ${rest.value} over.`
  return ''
})
</script>

<template>
  <div class="vd">
    <div class="vd-balk">
      <div
        v-for="i in keren"
        :key="i"
        class="vd-stuk"
        :class="{ 'is-af': i <= af }"
        :style="{ width: pct(per) }"
      >
        <span>1 {{ groep }}</span>
      </div>
      <div class="vd-stuk is-rest" :class="{ 'is-af': toonRest }" :style="{ width: pct(rest) }">
        <span>{{ rest }}</span>
      </div>
    </div>
    <div class="vd-maat">
      <span>0</span>
      <span
        v-for="i in keren"
        :key="i"
        class="vd-streep"
        :class="{ 'is-aan': i <= af }"
        :style="{ left: pct(i * per) }"
      >{{ i * per }}</span>
      <span class="vd-eind">{{ totaal }}</span>
    </div>
    <p class="vd-zeg">{{ zeg || '&nbsp;' }}</p>
    <div class="vd-namen">
      <div class="vd-naam" :class="{ 'is-aan': toonDeel }">
        <code>{{ totaal }} // {{ per }}</code><b>{{ keren }}</b><span>zo vaak past {{ per }} erin</span>
      </div>
      <div class="vd-naam" :class="{ 'is-aan': toonMod }">
        <code>{{ totaal }} % {{ per }}</code><b class="is-rest">{{ rest }}</b><span>dit blijft over: de rest</span>
      </div>
    </div>
  </div>
</template>

<style>
.vd { margin-top: 20px; }
.vd-balk {
  display: flex;
  height: 64px;
  background: var(--c-sage);
  border-radius: var(--r-sm);
  overflow: hidden;
}
.vd-stuk {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  font-weight: 700;
  color: var(--c-cream);
  border-right: 3px solid transparent;
  transition: background-color 0.4s ease, border-color 0.4s ease;
}
.vd-stuk span { opacity: 0; transition: opacity 0.3s ease; }
.vd-stuk.is-af { background: var(--c-forest); border-right-color: var(--c-cream); }
.vd-stuk.is-af span { opacity: 1; }
.vd-stuk.is-rest { border-right: 0; color: var(--c-ink); }
.vd-stuk.is-rest.is-af { background: var(--c-sunflower); }
.vd-maat {
  position: relative;
  height: 26px;
  margin-top: 4px;
  font-size: 18px;
  color: var(--c-moss);
  font-variant-numeric: tabular-nums;
}
.vd-streep {
  position: absolute;
  top: 0;
  transform: translateX(-50%);
  opacity: 0;
  transition: opacity 0.3s ease;
}
.vd-streep.is-aan { opacity: 1; }
.vd-eind { position: absolute; right: 0; top: 0; }
.slidev-layout p.vd-zeg { font-size: 24px; margin: 14px 0 0; min-height: 1.4em; max-width: none; }
.vd-namen { display: flex; flex-direction: column; gap: 14px; margin-top: 4px; }
.vd-naam {
  display: grid;
  grid-template-columns: 210px 70px 1fr;
  align-items: center;
  column-gap: 18px;
  font-size: 24px;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.vd-naam.is-aan { opacity: 1; transform: none; }
.slidev-layout .vd-naam code {
  font-family: var(--f-mono);
  font-size: 28px;
  font-weight: 700;
  background: none;
  padding: 0;
  white-space: pre;
}
.vd-naam b {
  font-family: var(--f-mono);
  font-size: 28px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--r-sm);
  background: var(--c-forest);
  color: var(--c-cream);
}
.vd-naam b.is-rest { background: var(--c-sunflower); color: var(--c-ink); }
</style>
