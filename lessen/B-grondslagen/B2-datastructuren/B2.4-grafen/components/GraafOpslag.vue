<script setup lang="ts">
/**
 * Dezelfde graaf in een dictionary van lijsten (`vorm="lijst"`) of in een matrix (`vorm="matrix"`).
 * Links de tekening, rechts de opslag. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 3` op de slide.
 *
 * lijst:  klik 1 = de rij van Sam, klik 2 = de rij van Noor, klik 3 = alle rijen.
 * matrix: klik 1 = de rij van Sam, klik 2 = alle rijen, klik 3 = elke kant staat twee keer.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import Graaf from './Graaf.vue'
import { knopen, kanten, buren } from './graafdata'

const props = withDefaults(defineProps<{ vorm: 'lijst' | 'matrix'; at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))
const namen = knopen.map(k => k.naam)

/** Welke rij licht op, en welke rijen zijn zichtbaar. */
const gekozen = computed<string | null>(() => {
  if (props.vorm === 'lijst') return stap.value === 1 ? 'Sam' : stap.value === 2 ? 'Noor' : null
  return stap.value === 1 ? 'Sam' : null
})
const zichtbaar = computed(() => {
  if (props.vorm === 'lijst') {
    if (stap.value === 0) return []
    if (stap.value === 1) return ['Sam']
    if (stap.value === 2) return ['Sam', 'Noor']
    return namen
  }
  return stap.value === 0 ? [] : stap.value === 1 ? ['Sam'] : namen
})
const markeerKnopen = computed(() => (gekozen.value ? [gekozen.value, ...buren(gekozen.value)] : []))
const markeerKanten = computed<[string, string][]>(() =>
  gekozen.value ? buren(gekozen.value).map(b => [gekozen.value as string, b]) : [])
function cel(rij: string, kol: string) {
  return buren(rij).includes(kol) ? 1 : 0
}
const tweeKeer = computed(() => props.vorm === 'matrix' && stap.value >= 3)
function isPaar(r: string, k: string) {
  return tweeKeer.value && ((r === 'Sam' && k === 'Noor') || (r === 'Noor' && k === 'Sam'))
}
</script>

<template>
  <div class="go">
    <div class="go-links">
      <Graaf :markeer="markeerKnopen" :kanten-markeer="markeerKanten" :breedte="340" />
    </div>
    <div v-if="vorm === 'lijst'" class="go-rechts">
      <div class="go-code">
        <div>vrienden = {</div>
        <div v-for="n in namen" :key="n" class="go-regel" :class="{ 'is-licht': gekozen === n, 'is-leeg': !zichtbaar.includes(n) }">{{ zichtbaar.includes(n) ? `    "${n}": [${buren(n).map(b => `"${b}"`).join(', ')}],` : '    …' }}</div>
        <div>}</div>
      </div>
    </div>
    <div v-else class="go-rechts">
      <div class="go-matrix" :style="{ gridTemplateColumns: `78px repeat(${namen.length}, 40px)` }">
        <span />
        <span v-for="n in namen" :key="`h${n}`" class="go-kop">{{ n.slice(0, 2) }}</span>
        <template v-for="r in namen" :key="r">
          <span class="go-kop is-rij">{{ r }}</span>
          <span
            v-for="k in namen"
            :key="`${r}${k}`"
            class="go-cel"
            :class="{
              'is-een': zichtbaar.includes(r) && cel(r, k) === 1,
              'is-licht': gekozen === r,
              'is-paar': isPaar(r, k),
            }"
          >{{ zichtbaar.includes(r) ? cel(r, k) : '' }}</span>
        </template>
      </div>
    </div>
  </div>
</template>

<style>
.go { display: flex; gap: 20px; align-items: flex-start; margin-top: 4px; }
.go-links { flex: 0 0 340px; }
.go-rechts { flex: 1; min-width: 0; }
.slidev-layout .go-code {
  font-family: var(--f-mono);
  font-size: 18px;
  line-height: 1.5;
  background: #EDE5D0;
  border-radius: var(--r-sm);
  padding: 14px 18px;
  margin: 0;
  white-space: pre;
}
.go-regel { padding: 0 6px; border-radius: 4px; transition: background-color 0.3s ease; }
.go-regel.is-licht { background: var(--c-sunflower); }
.go-regel.is-leeg { color: var(--c-moss); }
.go-matrix { display: grid; gap: 3px; align-items: center; }
.go-kop { font-size: 16px; font-weight: 700; color: var(--c-moss); text-align: center; }
.go-kop.is-rij { text-align: right; padding-right: 8px; font-size: 18px; }
.go-cel {
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #EDE5D0;
  border-radius: 4px;
  font-size: 20px;
  font-weight: 700;
  color: var(--c-moss);
  transition: background-color 0.3s ease;
}
.go-cel.is-een { color: var(--c-ink); background: var(--c-sage); }
.go-cel.is-licht { box-shadow: inset 0 0 0 2px var(--c-sunflower); }
.go-cel.is-paar { background: var(--c-sunflower); color: var(--c-ink); }
</style>
