<script setup lang="ts">
/**
 * K2.1: de poorten AND, OR, NOT en NAND naast elkaar, elk met zijn symbool en zijn
 * waarheidstabel. Stap 0 toont alleen de vier lege plekken, elke volgende stap voegt één
 * poort toe. Het beeld hangt alleen af van het kliknummer.
 *
 *   <Poortenboek />   zet `clicks: 4` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import Poort from './Poort.vue'
import { waarde, type Soort } from './poort'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const STAPPEN = 4
const stap = computed(() => Math.min(STAPPEN, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const POORTEN: { soort: Soort; uitleg: string; zin: string }[] = [
  { soort: 'AND', uitleg: '1 als beide 1 zijn', zin: 'AND geeft alleen 1 als beide ingangen 1 zijn. In de tabel staat maar één 1: onderaan, bij 1 en 1.' },
  { soort: 'OR', uitleg: '1 als minstens één 1 is', zin: 'OR geeft 1 als minstens één ingang 1 is. Alleen bij 0 en 0 is de uitkomst 0, in de andere drie rijen is hij 1.' },
  { soort: 'NOT', uitleg: 'draait de ingang om', zin: 'NOT heeft maar één ingang en draait hem om: 0 wordt 1 en 1 wordt 0. Het rondje aan de uitgang betekent: omdraaien.' },
  { soort: 'NAND', uitleg: 'AND, dan omgedraaid', zin: 'NAND is een AND met een rondje erachter. Zijn tabel is die van AND, maar elke uitkomst is omgedraaid: nu is alleen de rij 1 en 1 een 0.' },
]
const ZIN0 = 'Een poort is een klein onderdeel van een chip dat bits omzet in een nieuwe bit. Elke poort heeft een eigen symbool. Deze vier komen er een voor een bij.'
const tekst = computed(() => (stap.value === 0 ? ZIN0 : POORTEN[stap.value - 1].zin))
const rijen = (s: Soort) => (s === 'NOT' ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]])
</script>

<template>
  <div class="pb">
    <div class="pb-rij">
      <div v-for="(p, i) in POORTEN" :key="p.soort" class="pb-kaart" :class="{ 'is-leeg': i >= stap, 'is-nieuw': i === stap - 1 }">
        <template v-if="i < stap">
          <div class="pb-kop">{{ p.soort }}</div>
          <Poort :soort="p.soort" />
          <div class="pb-uitleg">{{ p.uitleg }}</div>
          <table class="pb-tabel">
            <thead><tr><th v-if="p.soort !== 'NOT'">A</th><th v-if="p.soort !== 'NOT'">B</th><th v-if="p.soort === 'NOT'">A</th><th class="pb-uit">uit</th></tr></thead>
            <tbody>
              <tr v-for="(r, j) in rijen(p.soort)" :key="j">
                <td v-for="(x, k) in r" :key="k">{{ x }}</td>
                <td class="pb-uit" :class="{ 'is-een': waarde(p.soort, r) === 1 }">{{ waarde(p.soort, r) }}</td>
              </tr>
            </tbody>
          </table>
        </template>
        <span v-else class="pb-vraag">?</span>
      </div>
    </div>
    <p class="pb-tekst">{{ tekst }}</p>
  </div>
</template>

<style scoped>
.pb { width: 880px; max-width: 100%; }
.pb-rij { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
.pb-kaart { min-height: 300px; border-radius: 14px; border: 2px solid color-mix(in srgb, var(--c-ink) 15%, transparent); padding: 8px 6px; display: flex; flex-direction: column; align-items: center; gap: 4px; transition: box-shadow 300ms ease; }
.pb-kaart.is-leeg { border-style: dashed; justify-content: center; }
.pb-kaart.is-nieuw { box-shadow: 0 0 0 3px #d62828; }
.pb-vraag { font-size: 40px; color: var(--c-muted); font-weight: 800; }
.pb-kop { font-weight: 800; font-size: 22px; color: var(--c-forest); }
.pb-kaart :deep(svg) { max-width: 100%; height: auto; }
.pb-uitleg { font-size: 14px; text-align: center; min-height: 2.4em; line-height: 1.2; }
.pb-tabel { border-collapse: separate; border-spacing: 3px; font: 800 18px ui-monospace, Menlo, monospace; }
.pb-tabel th { font-size: 14px; color: var(--c-muted); }
.pb-tabel td { text-align: center; min-width: 30px; height: 28px; background: rgb(169 216 245 / 0.35); border-radius: 6px; }
.pb-tabel td.pb-uit { background: transparent; border: 2px solid color-mix(in srgb, var(--c-ink) 20%, transparent); }
.pb-tabel td.pb-uit.is-een { background: var(--c-sage); border-color: transparent; }
.pb-tekst { margin: 10px 0 0; font-size: 20px; line-height: 1.4; min-height: 3em; }
@media (max-width: 640px) { .pb-rij { grid-template-columns: repeat(2, 1fr); } .pb-tekst { font-size: 17px; } }
@container dia (max-width: 700px) {
  .pb-rij { grid-template-columns: repeat(2, 1fr); }
  .pb-uitleg { font-size: 16px; }
  .pb-tabel th { font-size: 16px; }
  .pb-tekst { font-size: 20px; }
}
</style>
