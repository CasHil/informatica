<script setup lang="ts">
/**
 * Het werkgeheugen als vier vakjes. De toestand is een pure functie van $clicks.
 * 0: leeg. 1: zes losse cijfers, twee vallen eruit. 2: twee groepen, twee vakjes.
 * 3: ook winkel en bedrag, vol. 4: een melding duwt de eerste groep eruit.
 * 5: het ontwerp vult de code zelf in. Zet `clicks: 5` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const s = computed(() => Math.min(5, $clicks.value ?? 0))

const toestanden: { slots: string[]; weg: string[]; scherm: string; bijschrift: string }[] = [
  { slots: [], weg: [], scherm: 'Je krijgt straks een code.', bijschrift: 'Je werkgeheugen heeft ongeveer vier vakjes.' },
  { slots: ['4', '8', '3', '9'], weg: ['1', '7'], scherm: 'Jouw code: 4 8 3 9 1 7', bijschrift: 'Zes losse cijfers: twee vallen eruit.' },
  { slots: ['483', '917', '', ''], weg: [], scherm: 'Jouw code: 483 917', bijschrift: 'Twee groepen van drie: twee vakjes.' },
  { slots: ['483', '917', 'winkel', 'bedrag'], weg: [], scherm: 'Code, winkel en bedrag', bijschrift: 'Meer past niet: de vakjes zijn vol.' },
  { slots: ['melding', '917', 'winkel', 'bedrag'], weg: ['483'], scherm: 'Er komt een melding binnen', bijschrift: 'De melding neemt een vakje in. De eerste groep valt eruit.' },
  { slots: [], weg: [], scherm: 'De app vult de code zelf in', bijschrift: 'Het ontwerp onthoudt het. Jij hoeft niets vast te houden.' },
]
const t = computed(() => toestanden[s.value])
</script>

<template>
  <div class="wg">
    <div class="wg-scherm">{{ t.scherm }}</div>
    <div class="wg-weg">
      <span v-for="w in t.weg" :key="s + w" class="wg-valt">{{ w }}</span>
    </div>
    <div class="wg-slots">
      <div v-for="i in 4" :key="i" class="wg-slot" :class="{ 'is-vol': t.slots[i - 1] }">
        <span v-if="t.slots[i - 1]" :key="s + '-' + i" class="wg-inhoud">{{ t.slots[i - 1] }}</span>
      </div>
    </div>
    <p class="wg-tekst">{{ t.bijschrift }}</p>
  </div>
</template>

<style>
.wg { display: flex; flex-direction: column; gap: 10px; width: 760px; }
.wg-scherm { background: var(--c-sage); border-radius: var(--r-sm); padding: 14px 20px; font-size: 28px; font-weight: 800; width: max-content; min-width: 360px; transition: all 0.3s; }
.wg-weg { height: 56px; display: flex; gap: 12px; align-items: center; }
.wg-valt { font-size: 32px; font-weight: 800; color: var(--c-moss); text-decoration: line-through; animation: wg-val 0.8s ease-in both; }
.wg-slots { display: flex; gap: 16px; }
.wg-slot { width: 170px; height: 96px; border-radius: var(--r-sm); box-shadow: inset 0 0 0 3px var(--c-forest); display: flex; align-items: center; justify-content: center; }
.wg-slot.is-vol { background: var(--c-sunflower); box-shadow: none; }
.wg-inhoud { font-size: 36px; font-weight: 800; animation: wg-in 0.35s ease-out both; }
.slidev-layout p.wg-tekst { font-size: var(--t-body); font-weight: 700; margin: 8px 0 0; min-height: 36px; }
@keyframes wg-in { from { opacity: 0; transform: translateY(-14px); } to { opacity: 1; transform: none; } }
@keyframes wg-val { from { opacity: 1; transform: none; } to { opacity: 0.55; transform: translateY(8px); } }
@media (prefers-reduced-motion: reduce) { .wg-inhoud, .wg-valt { animation: none; } }
@container dia (max-width: 700px) {
  .wg { width: 100%; }
  .wg-scherm { width: auto; min-width: 0; max-width: 100%; box-sizing: border-box; font-size: 24px; }
  .wg-slots { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .wg-slot { width: auto; height: 80px; }
  .wg-inhoud { font-size: 30px; }
  .slidev-layout p.wg-tekst { font-size: 22px; }
}
</style>
