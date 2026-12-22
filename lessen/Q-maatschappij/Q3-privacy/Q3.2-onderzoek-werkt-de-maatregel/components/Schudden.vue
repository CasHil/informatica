<script lang="ts">
import { reactive } from 'vue'
/** Gedeelde stand: de getallen van de klas blijven staan als je van slide wisselt. */
export const gedeeld = reactive({ nA: 14, jaA: 12, nB: 14, jaB: 5, aantal: 0 })
</script>

<script setup lang="ts">
/**
 * De schudtest voor twee groepen (kaartje A en kaartje B). De docent typt de getallen van de klas in
 * (het zijn voorbeeldgetallen tot je ze vervangt). Fase "tel" toont de twee groepen als balken en het verschil;
 * fase "schud" laat de 28 kaartjes opnieuw willekeurig over A en B verdelen en telt hoe vaak het verschil
 * even groot of groter is. De schudbeurten komen uit een vaste reeks (zelfde getallen: zelfde beeld).
 * Geen klikken nodig: de docent bedient de knoppen in het venster dat de klas ziet.
 *
 *   <Schudden fase="tel" />    <Schudden fase="schud" />
 */
import { computed } from 'vue'

const props = withDefaults(defineProps<{ fase?: 'tel' | 'schud' }>(), { fase: 'tel' })

const klem = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, Math.round(Number(x) || 0)))
const nA = computed({ get: () => gedeeld.nA, set: (v) => { gedeeld.nA = klem(v, 1, 30); gedeeld.jaA = klem(gedeeld.jaA, 0, gedeeld.nA); gedeeld.aantal = 0 } })
const nB = computed({ get: () => gedeeld.nB, set: (v) => { gedeeld.nB = klem(v, 1, 30); gedeeld.jaB = klem(gedeeld.jaB, 0, gedeeld.nB); gedeeld.aantal = 0 } })
const jaA = computed({ get: () => gedeeld.jaA, set: (v) => { gedeeld.jaA = klem(v, 0, gedeeld.nA); gedeeld.aantal = 0 } })
const jaB = computed({ get: () => gedeeld.jaB, set: (v) => { gedeeld.jaB = klem(v, 0, gedeeld.nB); gedeeld.aantal = 0 } })

const pA = computed(() => gedeeld.jaA / gedeeld.nA)
const pB = computed(() => gedeeld.jaB / gedeeld.nB)
const verschil = computed(() => Math.abs(pA.value - pB.value))
const pct = (x: number) => Math.round(x * 100)

// Vaste reeks willekeurige getallen (mulberry32), afhankelijk van de ingevoerde getallen.
function reeks(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const schudden = computed(() => {
  const { nA: a, jaA: ja, nB: b, jaB: jb, aantal } = gedeeld
  const rnd = reeks(a * 1000003 + ja * 10007 + b * 101 + jb + 7)
  const pot: number[] = [...Array(ja + jb).fill(1), ...Array(a + b - ja - jb).fill(0)]
  const bak = new Array(10).fill(0)
  let even = 0
  let laatste: number[] = []
  for (let i = 0; i < aantal; i++) {
    for (let j = pot.length - 1; j > 0; j--) {
      const r = Math.floor(rnd() * (j + 1));
      [pot[j], pot[r]] = [pot[r], pot[j]]
    }
    let sA = 0
    for (let j = 0; j < a; j++) sA += pot[j]
    const sB = ja + jb - sA
    const d = Math.abs(sA / a - sB / b)
    bak[Math.min(9, Math.floor(d * 10 + 1e-9))]++
    if (d >= verschil.value - 1e-9) even++
    laatste = pot.slice()
  }
  return { bak, even, laatste }
})
const hoogste = computed(() => Math.max(1, ...schudden.value.bak))
const waarBin = computed(() => Math.min(9, Math.floor(verschil.value * 10 + 1e-9)))
const meer = (n: number) => { gedeeld.aantal = Math.min(500, gedeeld.aantal + n) }
</script>

<template>
  <div class="sh">
    <div class="sh-in">
      <div class="sh-rij"><b>A</b> <input type="number" v-model.lazy.number="jaA" min="0" aria-label="Aantal ja bij A" /> van <input type="number" v-model.lazy.number="nA" min="1" aria-label="Aantal delen bij A" /> delen</div>
      <div class="sh-rij"><b>B</b> <input type="number" v-model.lazy.number="jaB" min="0" aria-label="Aantal ja bij B" /> van <input type="number" v-model.lazy.number="nB" min="1" aria-label="Aantal delen bij B" /> delen</div>
      <div class="sh-balk"><span>A</span><i :style="{ width: pct(pA) * 2.4 + 'px' }" /><em>{{ pct(pA) }}%</em></div>
      <div class="sh-balk"><span>B</span><i :style="{ width: pct(pB) * 2.4 + 'px' }" /><em>{{ pct(pB) }}%</em></div>
      <div class="sh-groot"><span>{{ Math.round(verschil * 100) }}</span> procentpunten verschil</div>
    </div>

    <div v-if="props.fase === 'schud'" class="sh-uit">
      <div class="sh-knoppen">
        <button class="les-knop" @click="meer(1)">Schud 1 keer</button>
        <button class="les-knop" @click="meer(10)">10 keer</button>
        <button class="les-knop" @click="meer(100)">100 keer</button>
        <button class="les-knop is-stil" @click="gedeeld.aantal = 0">Opnieuw</button>
      </div>
      <div v-if="schudden.laatste.length" class="sh-pot">
        <div class="sh-vak"><span v-for="(x, i) in schudden.laatste.slice(0, gedeeld.nA)" :key="'a' + i" :class="{ aan: x === 1 }" /></div>
        <div class="sh-vak"><span v-for="(x, i) in schudden.laatste.slice(gedeeld.nA)" :key="'b' + i" :class="{ aan: x === 1 }" /></div>
      </div>
      <div class="sh-hist">
        <div v-for="(n, i) in schudden.bak" :key="i" class="sh-kol">
          <i :class="{ even: i >= waarBin }" :style="{ height: (n / hoogste) * 120 + 'px' }" />
          <span>{{ i * 10 }}</span>
        </div>
      </div>
      <div class="sh-as">verschil tussen A en B, in procentpunten</div>
      <div class="sh-tekst">
        <template v-if="gedeeld.aantal === 0">Verdeel dezelfde kaartjes willekeurig over A en B.</template>
        <template v-else>
          <b>{{ schudden.even }}</b> van de <b>{{ gedeeld.aantal }}</b> keer was het verschil even groot of groter.
        </template>
      </div>
    </div>
  </div>
</template>

<style>
.sh { display: grid; grid-template-columns: 380px 1fr; gap: 30px; align-items: start; }
.sh-in { display: flex; flex-direction: column; gap: 12px; }
.sh-rij { font-size: 22px; }
.sh-rij b { color: var(--c-forest); margin-right: 6px; }
.sh-rij input { width: 58px; font: inherit; font-size: 22px; font-weight: 700; padding: 2px 6px; border: 2px solid var(--c-sage); border-radius: 6px; background: var(--c-cream); color: var(--c-ink); }
.sh-balk { display: flex; align-items: center; gap: 10px; height: 34px; }
.sh-balk span { font-weight: 900; color: var(--c-forest); width: 18px; }
.sh-balk i { display: block; height: 28px; background: var(--c-forest); border-radius: 4px; transition: width 0.3s; }
.sh-balk em { font-style: normal; font-weight: 900; font-size: 22px; }
.sh-groot { font-size: 22px; margin-top: 6px; }
.sh-groot span { font-size: 52px; font-weight: 900; color: var(--c-forest); margin-right: 8px; }
.sh-uit { display: flex; flex-direction: column; gap: 12px; }
.sh-knoppen { display: flex; gap: 10px; }
.sh-pot { display: flex; flex-direction: column; gap: 5px; }
.sh-vak { display: flex; flex-wrap: wrap; gap: 3px; }
.sh-vak span { width: 13px; height: 13px; border-radius: 3px; box-shadow: inset 0 0 0 2px var(--c-sage); }
.sh-vak span.aan { background: var(--c-forest); box-shadow: none; }
.sh-hist { display: flex; gap: 6px; align-items: flex-end; height: 150px; border-bottom: 3px solid var(--c-sage); }
.sh-kol { display: flex; flex-direction: column; align-items: center; justify-content: flex-end; width: 42px; height: 150px; position: relative; }
.sh-kol i { display: block; width: 34px; background: var(--c-sage); border-radius: 4px 4px 0 0; }
.sh-kol i.even { background: var(--c-sunflower); }
.sh-kol span { position: absolute; bottom: -26px; font-size: 15px; font-weight: 700; color: var(--c-moss); }
.sh-as { font-size: 15px; font-weight: 700; color: var(--c-moss); margin-top: 22px; }
.sh-tekst { font-size: 22px; margin-top: 4px; line-height: 1.25; }
.sh-tekst b { font-size: 28px; color: var(--c-forest); }
@media (prefers-reduced-motion: reduce) { .sh-balk i { transition: none; } }
@container dia (max-width: 700px) {
.sh { grid-template-columns: 1fr; gap: 18px; }
.sh-knoppen { flex-wrap: wrap; }
.sh-knoppen .les-knop { min-height: 36px; }
.sh-rij input { min-height: 36px; }
.sh-hist { gap: 3px; }
.sh-kol { width: 37px; }
.sh-kol i { width: 31px; }
.sh-kol span { font-size: 16px; }
.sh-as { font-size: 16px; }
}
</style>
