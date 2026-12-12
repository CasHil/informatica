<script setup lang="ts">
/**
 * Voorspel de uitkomst: een rij expressies, de klas zegt of schrijft wat eruit komt,
 * en elke klik toont de volgende uitkomst. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks:` op de slide gelijk aan het aantal rijen.
 *
 *   <Voorspel :rijen="[{ code: '7 / 2', uit: '3.5', bij: 'gewoon delen' }]" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  rijen: { code: string; uit: string; bij?: string }[]
  at?: number
  /** Breedte van de kolom met code, in px. */
  breed?: number
}>(), { at: 1, breed: 150 })

const { $clicks } = useSlideContext()
const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))
</script>

<template>
  <div class="vs" :style="{ '--vs-breed': `${breed}px` }">
    <div
      v-for="(r, i) in rijen"
      :key="i"
      class="vs-rij"
      :class="{ 'is-open': stap > i, 'is-nu': stap === i + 1 }"
    >
      <code class="vs-code">{{ r.code }}</code>
      <span class="vs-pijl">→</span>
      <span class="vs-uit"><span class="vs-vraag">?</span><b>{{ r.uit }}</b></span>
      <span class="vs-bij">{{ r.bij }}</span>
    </div>
  </div>
</template>

<style>
.vs { display: flex; flex-direction: column; gap: 18px; margin-top: 24px; }
.vs-rij {
  display: grid;
  grid-template-columns: var(--vs-breed, 150px) 36px 130px 1fr;
  align-items: center;
  column-gap: 14px;
}
.slidev-layout .vs-code {
  font-family: var(--f-mono);
  font-size: 32px;
  font-weight: 700;
  background: none;
  padding: 0;
  white-space: pre;
  color: var(--c-ink);
}
.vs-pijl { font-size: 28px; font-weight: 700; color: var(--c-moss); text-align: center; }
.vs-uit { position: relative; height: 54px; }
.vs-uit > * {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--r-sm);
  transition: opacity 0.3s ease, background-color 0.35s ease;
}
.vs-vraag { font-size: 28px; font-weight: 900; color: var(--c-moss); box-shadow: inset 0 0 0 2px var(--c-sage); }
.vs-uit b {
  font-family: var(--f-mono);
  font-size: 30px;
  background: var(--c-sage);
  color: var(--c-ink);
  opacity: 0;
}
.vs-rij.is-open .vs-vraag { opacity: 0; }
.vs-rij.is-open .vs-uit b { opacity: 1; }
.vs-rij.is-nu .vs-uit b { background: var(--c-sunflower); }
.vs-bij { font-size: 24px; padding-left: 14px; opacity: 0; transition: opacity 0.3s ease; }
.vs-rij.is-open .vs-bij { opacity: 1; }

/* Telefoon (smalle stage op /vis/): code, pijl en uitkomst lopen door als ze niet naast elkaar
   passen; de uitleg staat eronder. */
@container dia (max-width: 700px) {
  .vs { gap: 14px; }
  .vs-rij { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; }
  .slidev-layout .vs-code { font-size: 28px; white-space: pre-wrap; overflow-wrap: anywhere; }
  .vs-pijl { width: 28px; }
  .vs-uit { width: 110px; flex: none; }
  .vs-bij { flex-basis: 100%; padding-left: 0; font-size: 20px; }
}
</style>
