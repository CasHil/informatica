<script setup lang="ts">
/**
 * De haak: vier delen in een lus (prikkel, actie, beloning, investering). Elke klik toont
 * het volgende deel; de laatste klik toont de regel die terugwijst naar de prikkel.
 * Met `vooraf` staan de eerste delen er al. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks:` op de slide op 5 min `vooraf`.
 *
 * <Haak :delen="['Een melding ...', 'Je tikt ...', 'Je krijgt ...', 'Je bewaart ...']" terug="..." />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  /** Vier teksten, in de volgorde prikkel, actie, beloning, investering. */
  delen: string[]
  /** Regel onder de delen, na het vierde deel. */
  terug?: string
  vooraf?: number
  at?: number
}>(), { terug: '', vooraf: 0, at: 1 })

const NAMEN = ['Prikkel', 'Actie', 'Beloning', 'Investering']
const { $clicks } = useSlideContext()
const zichtbaar = computed(() => props.vooraf + Math.max(0, ($clicks.value ?? 0) - props.at + 1))
</script>

<template>
  <div class="hk">
    <div class="hk-rij">
      <template v-for="(d, i) in delen" :key="i">
        <div v-if="i > 0" class="hk-pijl" :class="{ 'is-open': i < zichtbaar }">→</div>
        <div class="hk-doos" :class="{ 'is-open': i < zichtbaar, 'is-nu': i === zichtbaar - 1 && zichtbaar > vooraf }">
          <div class="hk-naam">{{ NAMEN[i] }}</div>
          <div class="hk-tekst">{{ d }}</div>
        </div>
      </template>
    </div>
    <div class="hk-terug" :class="{ 'is-open': zichtbaar > 4 }">
      <span class="hk-lijn">↺</span> {{ terug }}
    </div>
  </div>
</template>

<style>
.hk { margin-top: 16px; }
.hk-rij { display: flex; align-items: stretch; gap: 6px; }
.hk-doos {
  flex: 1;
  min-width: 0;
  min-height: 150px;
  padding: 10px 12px;
  background: var(--c-sage);
  border-top: 8px solid var(--c-moss);
  border-radius: var(--r-sm);
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.35s ease, transform 0.35s ease;
}
.hk-doos.is-open { opacity: 1; transform: none; }
.hk-doos.is-nu { background: color-mix(in srgb, var(--c-sunflower) 30%, transparent); border-top-color: var(--c-sunflower); }
.hk-naam { font-weight: 900; font-size: 24px; color: var(--c-forest); }
.hk-tekst { font-size: 21px; line-height: 1.25; margin-top: 4px; color: var(--c-ink); }
.hk-pijl { align-self: center; font-size: 30px; font-weight: 900; color: var(--c-moss); opacity: 0; transition: opacity 0.35s ease; }
.hk-pijl.is-open { opacity: 1; }
.hk-terug {
  margin-top: 22px;
  font-size: 22px;
  font-weight: 700;
  color: var(--c-forest);
  opacity: 0;
  transition: opacity 0.35s ease;
}
.hk-terug.is-open { opacity: 1; }
.hk-lijn { font-size: 30px; color: var(--c-moss); margin-right: 8px; }
@container dia (max-width: 700px) {
.hk-rij { flex-direction: column; gap: 2px; }
.hk-doos { flex: none; min-height: 0; }
.hk-pijl { font-size: 26px; line-height: 1; transform: rotate(90deg); }
}
</style>
