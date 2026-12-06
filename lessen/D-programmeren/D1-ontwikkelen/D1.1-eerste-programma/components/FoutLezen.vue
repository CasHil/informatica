<script setup lang="ts">
/**
 * Een foutmelding van Python lezen in drie stappen, één klik per stap:
 * 1. het regelnummer, 2. het pijltje, 3. de laatste regel (de soort fout).
 * Links het programma, rechts de melding. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 3` op de slide.
 *
 * <FoutLezen />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 3))

const code = ['print("Klop klop.")', 'print("Wie is daar?)', 'print("Boe.")']
/** De melding in stukken; een stuk met `stap` licht op bij die klik. */
const melding: { t: string; stap?: number }[][] = [
  [{ t: '  File "mop.py", ' }, { t: 'line 2', stap: 1 }],
  [{ t: '    print("Wie is daar?)' }],
  [{ t: '          ' }, { t: '^', stap: 2 }],
  [{ t: 'SyntaxError: unterminated string literal', stap: 3 }, { t: ' (detected at line 2)' }],
]
const zinnen = [
  'Het scherm blijft leeg. Python geeft alleen deze melding.',
  'Eerst het regelnummer: de fout zit in regel 2.',
  'Het pijltje wijst aan waar Python vastliep: bij het begin van de tekst.',
  'De laatste regel zegt wat er mis is: de tekst is niet afgesloten.',
]
</script>

<template>
  <div class="fl">
    <div>
      <div class="fl-kop">Programma mop.py</div>
      <div class="fl-code">
        <div v-for="(r, i) in code" :key="i" class="fl-regel" :class="{ 'is-nu': stap >= 1 && i === 1 }">
          <span class="fl-nr">{{ i + 1 }}</span><span>{{ r }}</span>
        </div>
      </div>
    </div>
    <div>
      <div class="fl-kop">Uitvoer</div>
      <div class="fl-scherm">
        <div v-for="(delen, i) in melding" :key="i"><span
          v-for="(d, j) in delen"
          :key="j"
          :class="d.stap ? ['fl-deel', { 'is-aan': stap === d.stap }] : []"
        >{{ d.t }}</span></div>
      </div>
    </div>
    <p class="fl-zeg">{{ zinnen[stap] }}</p>
  </div>
</template>

<style>
.fl {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 10px;
  margin-top: 6px;
  align-items: start;
}
.fl-kop { font-size: 16px; font-weight: 700; color: var(--c-moss); margin-bottom: 3px; }
.fl-code {
  font-family: var(--f-mono);
  font-size: 18px;
  line-height: 1.4;
  background: #EDE5D0;
  border-radius: var(--r-sm);
  padding: 8px 0;
}
.fl-regel {
  display: flex;
  white-space: pre;
  border-left: 5px solid transparent;
  transition: background-color 0.25s ease, border-color 0.25s ease;
}
.fl-regel.is-nu { background: var(--c-sage); border-left-color: var(--c-forest); }
.fl-nr { width: 2em; text-align: right; padding-right: 0.7em; color: var(--c-moss); opacity: 0.7; flex: none; }
.fl-scherm {
  font-family: var(--f-mono);
  font-size: 18px;
  line-height: 1.4;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm);
  padding: 8px 14px;
  white-space: pre-wrap;
}
.fl-deel { border-radius: 4px; transition: background-color 0.3s ease, color 0.3s ease; }
.fl-deel.is-aan { background: var(--c-sunflower); color: var(--c-forest-deep); font-weight: 700; }
.slidev-layout p.fl-zeg {
  grid-column: 1 / -1;
  font-size: 24px;
  line-height: 1.3;
  min-height: 2.6em;
  margin: 0;
  max-width: none;
}
</style>
