<script setup lang="ts">
/**
 * Hoeveel bits heb je nodig voor alle tekens van een toetsenbord? Er zijn 128 vakjes (16 per rij).
 * Elke klik voegt een groep tekens toe. Links de vakjes met de grenzen van 5, 6 en 7 bits,
 * rechts hoeveel tekens het er nu zijn en hoeveel bits dat vraagt.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 5` op de slide.
 *
 *   <Tekenbalk />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()

const groepen = [
  { naam: 'kleine letters', aantal: 26, voorbeeld: 'a b c' },
  { naam: 'hoofdletters', aantal: 26, voorbeeld: 'A B C' },
  { naam: 'cijfers', aantal: 10, voorbeeld: '0 1 2' },
  { naam: 'spatie en leestekens', aantal: 33, voorbeeld: '. , ! ? @' },
  { naam: 'stuurcodes', aantal: 33, voorbeeld: 'Enter, Tab' },
]
const stap = computed(() => Math.min(groepen.length, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const totaal = computed(() => groepen.slice(0, stap.value).reduce((s, g) => s + g.aantal, 0))
const bits = computed(() => (totaal.value <= 1 ? 0 : Math.ceil(Math.log2(totaal.value))))
const vakjes = computed(() => {
  const lijst: number[] = []
  groepen.forEach((g, gi) => { for (let i = 0; i < g.aantal; i++) lijst.push(gi) })
  return lijst.map((g, i) => (g < stap.value ? g : -1))
})
const grenzen = [
  { rij: 2, tekst: '5 bits = 32' },
  { rij: 4, tekst: '6 bits = 64' },
  { rij: 8, tekst: '7 bits = 128' },
]
</script>

<template>
  <div class="tb">
    <div class="tb-links">
      <div class="tb-raster">
        <i
          v-for="(g, i) in vakjes"
          :key="i"
          class="tb-vak"
          :class="[g >= 0 ? `g${g}` : 'leeg', { 'grens-onder': (i + 1) % 32 === 0 || i === 127 }]"
        />
      </div>
      <div class="tb-grenzen">
        <span v-for="g in grenzen" :key="g.rij" :style="{ top: `${g.rij * 31 - 15}px` }">{{ g.tekst }}</span>
      </div>
    </div>
    <div class="tb-rechts">
      <p class="tb-groot">{{ totaal }}</p>
      <p class="les-bijschrift">tekens, dat vraagt <b>{{ bits || '?' }}</b> {{ bits === 1 ? 'bit' : 'bits' }}</p>
      <ul class="tb-legenda">
        <li v-for="(g, i) in groepen.slice(0, stap)" :key="i" :class="{ 'is-nu': i === stap - 1 }">
          <i class="tb-chip" :class="`g${i}`" />
          <span>{{ g.naam }}</span>
          <b>{{ g.aantal }}</b>
        </li>
      </ul>
    </div>
  </div>
</template>

<style>
.tb { display: flex; gap: 24px; margin-top: 4px; }
.tb-links { position: relative; padding-right: 150px; }
.tb-raster { display: grid; grid-template-columns: repeat(16, 22px); gap: 3px; }
.tb-vak { display: block; width: 22px; height: 28px; border-radius: 4px; box-sizing: border-box; transition: background-color 0.3s ease; }
.tb-vak.leeg { background: var(--c-sage); opacity: 0.45; }
.tb-vak.g0 { background: var(--c-forest); }
.tb-vak.g1 { background: var(--c-moss); }
.tb-vak.g2 { background: var(--c-sunflower); }
.tb-vak.g3 { background: var(--c-sage); box-shadow: inset 0 0 0 3px var(--c-forest); }
.tb-vak.g4 { background: var(--c-cream); box-shadow: inset 0 0 0 3px var(--c-moss); }
.tb-grenzen span {
  position: absolute;
  left: 408px;
  font-size: 20px;
  font-weight: 700;
  color: var(--c-moss);
  white-space: nowrap;
}
.tb-grenzen span::before { content: ''; display: inline-block; width: 24px; height: 3px; background: var(--c-moss); vertical-align: middle; margin-right: 8px; }
.tb-rechts { min-width: 260px; }
.slidev-layout p.tb-groot { font-size: 96px; font-weight: 900; line-height: 0.9; margin: 0; color: var(--c-forest); font-variant-numeric: tabular-nums; }
.tb-rechts .les-bijschrift { font-size: 24px; color: var(--c-ink); margin: 6px 0 12px; }
.tb-legenda { list-style: none; padding: 0; margin: 0; }
.slidev-layout .tb-legenda li { display: flex; align-items: center; gap: 10px; font-size: 20px; margin: 4px 0; padding: 0; }
.slidev-layout .tb-legenda li::before { display: none; content: none; }
.tb-legenda li.is-nu { font-weight: 700; }
.tb-legenda li b { margin-left: auto; font-variant-numeric: tabular-nums; }
.tb-chip { display: inline-block; width: 22px; height: 22px; border-radius: 4px; box-sizing: border-box; flex: none; }
.tb-chip.g0 { background: var(--c-forest); }
.tb-chip.g1 { background: var(--c-moss); }
.tb-chip.g2 { background: var(--c-sunflower); }
.tb-chip.g3 { background: var(--c-sage); box-shadow: inset 0 0 0 3px var(--c-forest); }
.tb-chip.g4 { background: var(--c-cream); box-shadow: inset 0 0 0 3px var(--c-moss); }
</style>
