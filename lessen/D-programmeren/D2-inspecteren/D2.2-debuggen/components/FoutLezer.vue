<script setup lang="ts">
/**
 * Een foutmelding met meerdere lagen lezen: links het programma, rechts de melding.
 * Elke klik licht één stuk van de melding op, samen met de regel in de code waar dat
 * stuk over gaat. Het beeld hangt alleen af van het kliknummer.
 *
 *   const stappen = [
 *     { meld: [7], zeg: 'De laatste regel zegt wat er misging.' },
 *     { meld: [5, 6], code: [5], zeg: 'Het onderste blok zegt waar het stukging.' },
 *   ]
 *   <FoutLezer :code="code" :melding="melding" :stappen="stappen" />
 *
 * - `meld`: de regels van de melding die oplichten (vanaf 1).
 * - `code`: de regels van het programma die oplichten (vanaf 1).
 * Zet `clicks:` op de slide gelijk aan het aantal stappen.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Stap { meld?: number[]; code?: number[]; zeg?: string }

const props = withDefaults(defineProps<{
  code: string
  melding: string
  stappen: Stap[]
  at?: number
}>(), { at: 1 })

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.stappen.length))
const huidig = computed(() => (stap.value ? props.stappen[stap.value - 1] : undefined))
const codeRegels = computed(() => props.code.replace(/\n$/, '').split('\n'))
const meldRegels = computed(() => props.melding.replace(/\n$/, '').split('\n'))
</script>

<template>
  <div class="fl">
    <div class="fl-code">
      <div
        v-for="(r, i) in codeRegels"
        :key="i"
        class="fl-regel"
        :class="{ 'is-nu': huidig?.code?.includes(i + 1) }"
      >
        <span class="fl-nr">{{ i + 1 }}</span>
        <span>{{ r || '&nbsp;' }}</span>
      </div>
    </div>
    <div class="fl-melding" :class="{ 'is-bezig': !!huidig?.meld }">
      <div
        v-for="(r, i) in meldRegels"
        :key="i"
        class="fl-meld"
        :class="{ 'is-nu': huidig?.meld?.includes(i + 1) }"
      >{{ r || '&nbsp;' }}</div>
    </div>
    <p class="fl-zeg">{{ huidig?.zeg ?? '&nbsp;' }}</p>
  </div>
</template>

<style>
.fl {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1fr);
  gap: 14px 24px;
  align-items: start;
}
.fl-code, .fl-melding {
  font-family: var(--f-mono);
  font-size: 15px;
  line-height: 1.55;
  border-radius: var(--r-sm);
  padding: 10px 0;
  white-space: pre;
}
.fl-code { background: #F3EDDD; }
.fl-melding { background: var(--c-forest); color: var(--c-cream); }
.fl-regel, .fl-meld {
  display: flex;
  padding: 0 12px 0 0;
  border-left: 5px solid transparent;
  transition: background-color 0.25s ease, opacity 0.25s ease;
}
.fl-meld { padding-left: 12px; }
.fl-regel.is-nu { background: var(--c-sage); border-left-color: var(--c-forest); }
.fl-nr {
  width: 2.2em;
  text-align: right;
  padding-right: 0.8em;
  color: var(--c-forest);
  flex: none;
}
.fl-melding.is-bezig .fl-meld { color: var(--c-sage); }
.fl-melding.is-bezig .fl-meld.is-nu {
  background: var(--c-sunflower);
  color: var(--c-ink);
  font-weight: 700;
}
.slidev-layout p.fl-zeg {
  grid-column: 1 / -1;
  font-size: 22px;
  line-height: 1.3;
  min-height: 2.6em;
  margin: 0;
  max-width: none;
}
</style>

<style>
@container dia (max-width: 700px) {
  .fl { grid-template-columns: minmax(0, 1fr); }
  .fl-code, .fl-melding { font-size: 16px; overflow-x: auto; }
  .fl-regel, .fl-meld { width: max-content; min-width: 100%; box-sizing: border-box; }
}
</style>
