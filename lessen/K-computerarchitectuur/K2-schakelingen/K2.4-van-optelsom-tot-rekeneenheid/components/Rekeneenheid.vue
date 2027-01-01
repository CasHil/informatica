<script setup lang="ts">
/**
 * Een kleine rekeneenheid (ALU) van vier bits. A en B gaan tegelijk door vier eenheden;
 * de opdrachtcode kiest welke uitkomst naar buiten gaat. De nul-vlag is 1 als die uitkomst 0000 is.
 * Elke klik toont de volgende rij van `reeks`; het beeld hangt alleen af van het kliknummer.
 * Zet `clicks:` op de slide gelijk aan `reeks.length - 1`.
 *
 * <Rekeneenheid :reeks="[{ a: '0101', b: '0011', op: 0 }, { a: '0101', b: '0011', op: 1 }]" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Rij { a: string; b: string; op: number }
const props = defineProps<{ reeks: Rij[] }>()

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), props.reeks.length - 1))
const rij = computed(() => props.reeks[stap.value])

const namen = ['TEL', 'AFTREK', 'AND', 'OR']
const codes = ['00', '01', '10', '11']
const bin = (n: number) => (n & 15).toString(2).padStart(4, '0')
const uitkomsten = computed(() => {
  const a = parseInt(rij.value.a, 2)
  const b = parseInt(rij.value.b, 2)
  return [a + b, a - b, a & b, a | b].map(bin)
})
const gekozen = computed(() => uitkomsten.value[rij.value.op])
const nul = computed(() => (gekozen.value === '0000' ? 1 : 0))
const dec = (s: string) => parseInt(s, 2)
</script>

<template>
  <div class="re">
    <div class="re-kop">
      <span class="re-let">A</span>
      <span class="re-bits"><b v-for="(c, i) in rij.a" :key="i" :class="{ 'is-aan': c === '1' }">{{ c }}</b></span>
      <span class="re-dec">{{ dec(rij.a) }}</span>
      <span class="re-let re-b">B</span>
      <span class="re-bits"><b v-for="(c, i) in rij.b" :key="i" :class="{ 'is-aan': c === '1' }">{{ c }}</b></span>
      <span class="re-dec">{{ dec(rij.b) }}</span>
    </div>
    <div v-for="(n, i) in namen" :key="n" class="re-rij" :class="{ 'is-gekozen': i === rij.op }">
      <span class="re-code">{{ codes[i] }}</span>
      <span class="re-naam">{{ n }}</span>
      <span class="re-bits"><b v-for="(c, j) in uitkomsten[i]" :key="j" :class="{ 'is-aan': c === '1' }">{{ c }}</b></span>
      <span class="re-dec">{{ dec(uitkomsten[i]) }}</span>
      <span v-if="i === rij.op" class="re-pijl">uitvoer</span>
    </div>
    <div class="re-voet">
      <span>opdrachtcode <strong>{{ codes[rij.op] }}</strong>: {{ namen[rij.op] }}</span>
      <span class="re-vlag" :class="{ 'is-aan': nul === 1 }">nul-vlag {{ nul }}</span>
    </div>
  </div>
</template>

<style>
.re { margin-top: 6px; }
.re-kop, .re-rij, .re-voet { display: flex; align-items: center; gap: 14px; min-height: 48px; }
.re-kop { margin-bottom: 8px; }
.re-let { font-size: 26px; font-weight: 700; color: var(--c-forest); width: 26px; }
.re-let.re-b { margin-left: 40px; }
.re-bits { display: flex; gap: 6px; }
.re-bits b {
  width: 42px; height: 42px; display: flex; align-items: center; justify-content: center;
  background: var(--c-sage); color: var(--c-ink); border-radius: var(--r-sm);
  font-size: 24px; font-weight: 700; transition: background-color 0.3s ease;
}
.re-bits b.is-aan { background: var(--c-forest); color: var(--c-cream); }
.re-rij.is-gekozen .re-bits b { background: var(--c-sage); color: var(--c-ink); }
.re-rij.is-gekozen .re-bits b.is-aan { background: var(--c-forest); color: var(--c-cream); }
.re-rij.is-gekozen .re-code, .re-rij.is-gekozen .re-dec { color: var(--c-forest); }
.re-rij.is-gekozen .re-pijl { color: var(--c-forest); }
.re-dec { font-size: 22px; color: var(--c-moss); width: 36px; font-variant-numeric: tabular-nums; }
.re-rij { padding: 3px 10px; border-radius: var(--r-sm); color: var(--c-muted); outline: 2px dashed var(--c-muted); outline-offset: -2px; }
.re-rij .re-bits b { background: var(--c-track); color: var(--c-muted); }
.re-rij .re-bits b.is-aan { background: var(--c-muted); color: var(--c-cream); }
.re-rij .re-code, .re-rij .re-dec, .re-rij .re-naam, .re-rij .re-pijl { color: var(--c-muted); }
.re-rij.is-gekozen { color: var(--c-ink); outline: none; box-shadow: inset 0 0 0 3px var(--c-forest); background: rgba(165, 216, 230, 0.35); }
.re-code { font-size: 20px; font-weight: 700; color: var(--c-moss); width: 36px; font-family: var(--f-mono); }
.re-naam { font-size: 24px; font-weight: 700; width: 130px; }
.re-pijl { font-size: 20px; font-weight: 700; color: var(--c-forest); }
.re-voet { margin-top: 10px; font-size: 24px; gap: 40px; }
.re-vlag {
  padding: 4px 16px; border-radius: 999px; font-weight: 700;
  background: var(--c-cream); box-shadow: inset 0 0 0 3px var(--c-forest); transition: background-color 0.3s ease;
}
.re-vlag.is-aan { background: var(--c-sunflower); }
@container dia (max-width: 700px) {
  .re-kop, .re-rij, .re-voet { flex-wrap: wrap; gap: 6px 10px; }
  .re-let.re-b { margin-left: 0; }
  .re-bits { gap: 4px; }
  .re-bits b { width: 36px; height: 40px; }
  .re-naam { width: 100px; font-size: 22px; }
  .re-voet { font-size: 22px; gap: 8px 24px; }
}
</style>
