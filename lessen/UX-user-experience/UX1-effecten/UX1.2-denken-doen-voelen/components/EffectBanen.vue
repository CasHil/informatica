<script setup lang="ts">
/**
 * Eén ontwerpkeuze bovenaan en daaronder een rij effecten, elk met zijn soort
 * (denken, doen, voelen) en een pijl naar het volgende. Elke klik toont het volgende effect.
 * Met `vooraf` staan de eerste effecten er al. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks:` op de slide gelijk aan het aantal effecten min `vooraf`.
 *
 * <EffectBanen keuze="Melding: ..." :stappen="[{ soort: 'Denken', tekst: '...' }]" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  keuze: string
  stappen: { soort: 'Denken' | 'Doen' | 'Voelen', tekst: string }[]
  vooraf?: number
  at?: number
}>(), { vooraf: 0, at: 1 })

const { $clicks } = useSlideContext()
const zichtbaar = computed(() => props.vooraf + Math.max(0, ($clicks.value ?? 0) - props.at + 1))
const VOLLEDIG: Record<string, string> = { Denken: 'cognitief', Doen: 'gedragsmatig', Voelen: 'affectief' }
</script>

<template>
  <div class="eb">
    <div class="eb-keuze"><span class="eb-label">Ontwerpkeuze</span> {{ keuze }}</div>
    <div class="eb-rij">
      <template v-for="(s, i) in stappen" :key="i">
        <div v-if="i > 0" class="eb-pijl" :class="{ 'is-open': i < zichtbaar }">→</div>
        <div class="eb-doos" :class="[`is-${s.soort.toLowerCase()}`, { 'is-open': i < zichtbaar, 'is-nu': i === zichtbaar - 1 && zichtbaar > vooraf }]">
          <div class="eb-soort">{{ s.soort }}</div>
          <div class="eb-tekst">{{ s.tekst }}</div>
        </div>
      </template>
    </div>
  </div>
</template>

<style>
.eb { margin-top: 12px; }
.eb-keuze {
  padding: 12px 18px;
  font-size: 22px;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm);
}
.eb-label { font-weight: 900; color: var(--c-sunflower); margin-right: 8px; }
.eb-rij { display: flex; align-items: stretch; gap: 6px; margin-top: 24px; }
.eb-doos {
  flex: 1;
  min-width: 0;
  padding: 10px 12px;
  border-top: 8px solid var(--c-sage);
  background: var(--c-sage);
  border-radius: var(--r-sm);
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.35s ease, transform 0.35s ease;
}
.eb-doos.is-open { opacity: 1; transform: none; }
.eb-doos.is-denken { border-top-color: var(--c-forest); }
.eb-doos.is-doen { border-top-color: var(--c-moss); }
.eb-doos.is-voelen { border-top-color: var(--c-sunflower); }
.eb-doos.is-nu { background: rgba(242, 183, 5, 0.3); }
.eb-soort { font-weight: 900; font-size: 24px; color: var(--c-forest); }
.eb-tekst { font-size: 22px; line-height: 1.25; margin-top: 4px; color: var(--c-ink); }
.eb-pijl {
  align-self: center;
  font-size: 30px;
  font-weight: 900;
  color: var(--c-moss);
  opacity: 0;
  transition: opacity 0.35s ease;
}
.eb-pijl.is-open { opacity: 1; }
@container dia (max-width: 700px) {
.eb-rij { flex-direction: column; gap: 2px; margin-top: 14px; }
.eb-doos { flex: none; }
.eb-pijl { font-size: 26px; line-height: 1; transform: rotate(90deg); }
}
</style>
