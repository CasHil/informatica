<script setup lang="ts">
/**
 * Een regel met twee voorwaarden, uitgeplozen in vier gevallen. De klas schrijft per
 * geval ja of nee op het wisbordje; elke klik toont één uitkomst. De laatste klik geeft
 * het woord dat Python ervoor heeft (and of or), met de regel in code.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 5` op de slide.
 *
 *   <Waarheid soort="and" a="16 of ouder?" b="kaartje?" uit="naar binnen?"
 *     :code="code" regel="Alleen True als allebei True zijn." />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  soort: 'and' | 'or'
  a: string
  b: string
  uit: string
  code: string
  regel: string
  at?: number
}>(), { at: 1 })

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 5))
const rijen = computed(() => [[true, true], [true, false], [false, true], [false, false]].map(([a, b]) => ({
  a, b, uit: props.soort === 'and' ? a && b : a || b,
})))
const woord = (w: boolean) => (w ? 'ja' : 'nee')
</script>

<template>
  <div class="wh">
    <div class="wh-tabel">
      <div class="wh-kop">{{ a }}</div>
      <div class="wh-kop">{{ b }}</div>
      <div class="wh-kop is-uit">{{ uit }}</div>
      <template v-for="(r, i) in rijen" :key="i">
        <div class="wh-cel" :class="{ 'is-ja': r.a }">{{ woord(r.a) }}</div>
        <div class="wh-cel" :class="{ 'is-ja': r.b }">{{ woord(r.b) }}</div>
        <div class="wh-cel is-uit" :class="{ 'is-ja': r.uit, 'is-open': stap > i, 'is-nu': stap === i + 1 }">
          <span class="wh-vraag">?</span><span class="wh-antwoord">{{ woord(r.uit) }}</span>
        </div>
      </template>
    </div>
    <div class="wh-naam" :class="{ 'is-aan': stap >= 5 }">
      <div class="wh-woord">{{ soort }}</div>
      <code class="wh-code">{{ code }}</code>
      <p class="wh-regel">{{ regel }}</p>
    </div>
  </div>
</template>

<style>
.wh {
  display: grid;
  grid-template-columns: 440px minmax(0, 1fr);
  gap: 0 44px;
  align-items: start;
  margin-top: 18px;
}
.wh-tabel {
  display: grid;
  grid-template-columns: 1fr 1fr 1.15fr;
  gap: 10px 12px;
}
.wh-kop { font-size: 20px; font-weight: 700; color: var(--c-forest); padding-bottom: 2px; }
.wh-cel {
  position: relative;
  height: 46px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--r-sm);
  font-size: 24px;
  font-weight: 700;
  color: var(--c-moss);
  box-shadow: inset 0 0 0 2px var(--c-sage);
  transition: background-color 0.3s ease, box-shadow 0.3s ease, color 0.3s ease;
}
.wh-cel.is-ja { background: var(--c-sage); color: var(--c-ink); }
.wh-cel.is-uit { margin-left: 18px; }
.wh-cel.is-uit:not(.is-open) { background: none; color: var(--c-moss); }
.wh-cel.is-uit .wh-antwoord { display: none; }
.wh-cel.is-uit.is-open .wh-vraag { display: none; }
.wh-cel.is-uit.is-open .wh-antwoord { display: inline; }
.wh-cel.is-uit.is-open.is-ja { background: var(--c-forest); color: var(--c-cream); box-shadow: none; }
.wh-cel.is-uit.is-nu,
.wh-cel.is-uit.is-nu.is-ja { background: var(--c-sunflower); color: var(--c-ink); box-shadow: none; }
.wh-kop.is-uit { margin-left: 18px; }
.wh-naam { opacity: 0; transform: translateY(8px); transition: opacity 0.35s ease, transform 0.35s ease; padding-top: 30px; }
.wh-naam.is-aan { opacity: 1; transform: none; }
.wh-woord { font-family: var(--f-mono); font-size: 64px; font-weight: 700; line-height: 1; color: var(--c-forest); }
.slidev-layout .wh-code {
  display: inline-block;
  font-family: var(--f-mono);
  font-size: 17px;
  font-weight: 700;
  margin-top: 22px;
  padding: 6px 10px;
  white-space: pre;
}
.slidev-layout p.wh-regel { font-size: 24px; line-height: 1.3; margin: 16px 0 0; max-width: none; }

/* Telefoon: tabel boven, het woord en de code eronder; lange code breekt af in plaats van te schuiven. */
@container dia (max-width: 700px) {
  .wh { grid-template-columns: minmax(0, 1fr); gap: 8px 0; }
  .wh-kop { font-size: 18px; }
  .wh-naam { padding-top: 12px; }
  .slidev-layout .wh-code { display: block; font-size: 16px; white-space: pre-wrap; overflow-wrap: anywhere; margin-top: 14px; }
}
</style>
