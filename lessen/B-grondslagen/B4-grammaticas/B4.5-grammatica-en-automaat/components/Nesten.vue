<script setup lang="ts">
/**
 * Het woord a^n b^n afleiden met de regels S → aSb en S → ε. Elke klik is één stap:
 * de afleiding groeit met een regel, de nonterminal S (zonnebloem) blijft in het
 * midden en de a's en b's komen aan weerszijden erbij. De laatste klik laat S
 * verdwijnen met S → ε. Het beeld hangt alleen af van het kliknummer.
 *
 *   <Nesten :n="3" />
 *
 * Zet `clicks:` op n + 1.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ n?: number; at?: number }>(), { n: 3, at: 1 })

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.n + 1))
const regelTekst = (i: number) => (i === 0 ? '' : i <= props.n ? 'S → aSb' : 'S → ε')
const lijn = (i: number) => {
  if (i <= props.n) return { links: 'a'.repeat(i), s: true, rechts: 'b'.repeat(i) }
  return { links: 'a'.repeat(props.n), s: false, rechts: 'b'.repeat(props.n) }
}
const regels = computed(() => Array.from({ length: stap.value + 1 }, (_, i) => i))
const uitleg = computed(() => {
  if (stap.value === 0) return 'Begin met het startsymbool S.'
  if (stap.value <= props.n) return `Links komt een a, rechts een b. S blijft in het midden: ${stap.value} a${stap.value > 1 ? '\'s' : ''} en ${stap.value} b${stap.value > 1 ? '\'s' : ''}.`
  return 'S → ε: S verdwijnt. Evenveel a\'s als b\'s, want ze komen in paren.'
})
</script>

<template>
  <div class="ne">
    <div class="ne-lijst">
      <div v-for="i in regels" :key="i" class="ne-rij" :class="{ 'is-nu': i === stap }">
        <span class="ne-pijl">{{ i === 0 ? '' : '⇒' }}</span>
        <span class="ne-woord">
          <span class="ne-ab">{{ lijn(i).links }}</span><span v-if="lijn(i).s" class="ne-s">S</span><span class="ne-ab">{{ lijn(i).rechts }}</span>
        </span>
        <span class="ne-regel">{{ regelTekst(i) }}</span>
      </div>
    </div>
    <p class="ne-tekst">{{ uitleg }}</p>
  </div>
</template>

<style>
.ne-lijst { display: flex; flex-direction: column; gap: 6px; margin-top: 8px; min-height: 270px; }
.ne-rij { display: grid; grid-template-columns: 60px 340px 1fr; align-items: center; font-family: var(--f-mono); font-size: 36px; font-weight: 700; color: var(--c-muted); transition: color 0.3s ease; }
.ne-rij.is-nu { color: var(--c-ink); }
.ne-rij:not(.is-nu) .ne-s { background: transparent; outline: 2px dashed var(--c-muted); outline-offset: -2px; }
.ne-pijl { color: inherit; }
.ne-s { background: var(--c-sunflower); border-radius: 6px; padding: 0 8px; margin: 0 2px; }
.ne-regel { font-size: 24px; color: inherit; font-weight: 500; }
.slidev-layout p.ne-tekst { font-size: 22px; margin: 6px 0 0; color: var(--c-forest); font-weight: 700; min-height: 1.4em; }
</style>
