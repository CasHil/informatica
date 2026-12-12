<script setup lang="ts">
/**
 * Twee lussen onder elkaar. Boven: een nummer dat gezien wordt, wordt vaker gekozen en wordt nog
 * zichtbaarder. Onder: een nummer dat niet gezien wordt, wordt niet gekozen en verdwijnt.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 * Klik 0 het eerste blok, klik 1 en 2 het tweede en derde, klik 3 het vierde met de pijl terug,
 * klik 4 de onderste lus.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))
const boven = ['Een nummer krijgt luisteraars', 'Het stijgt in de lijst', 'Meer mensen zien het', 'Het krijgt nog meer luisteraars']
const onder = ['Een nummer krijgt weinig luisteraars', 'Het zakt in de lijst', 'Bijna niemand ziet het', 'Het krijgt nog minder luisteraars']
</script>

<template>
  <div class="lu">
    <div class="lu-rij">
      <template v-for="(t, i) in boven" :key="'b' + i">
        <div class="lu-blok" :class="{ 'is-zicht': klik >= i, 'is-nu': klik === i }">{{ t }}</div>
        <div v-if="i < 3" class="lu-pijl" :class="{ 'is-zicht': klik > i }">→</div>
      </template>
    </div>
    <div class="lu-terug" :class="{ 'is-zicht': klik >= 3 }">↺ en zo verder, elke keer sneller</div>
    <div class="lu-rij lu-onder" :class="{ 'is-zicht': klik >= 4 }">
      <template v-for="(t, i) in onder" :key="'o' + i">
        <div class="lu-blok lu-zacht">{{ t }}</div>
        <div v-if="i < 3" class="lu-pijl">→</div>
      </template>
    </div>
  </div>
</template>

<style>
.lu { display: flex; flex-direction: column; gap: 18px; margin-top: 10px; }
.lu-rij { display: flex; align-items: center; gap: 10px; }
.lu-blok { flex: 1 1 0; min-height: 96px; display: flex; align-items: center; justify-content: center; text-align: center; padding: 10px 12px; font-size: 21px; line-height: 1.2; font-weight: 700; border-radius: var(--r-sm); background: var(--c-forest); color: var(--c-cream); opacity: 0; transform: translateY(8px); transition: opacity 0.35s, transform 0.35s, box-shadow 0.3s; }
.lu-blok.is-zicht { opacity: 1; transform: none; }
.lu-blok.is-nu { box-shadow: 0 0 0 4px var(--c-sunflower); }
.lu-pijl { font-size: 34px; font-weight: 900; color: var(--c-moss); opacity: 0; transition: opacity 0.35s; }
.lu-pijl.is-zicht { opacity: 1; }
.lu-terug { font-size: 22px; font-weight: 900; color: var(--c-forest); opacity: 0; transition: opacity 0.35s; }
.lu-terug.is-zicht { opacity: 1; }
.lu-onder { opacity: 0; transition: opacity 0.4s; margin-top: 8px; }
.lu-onder.is-zicht { opacity: 1; }
.lu-onder .lu-blok { opacity: 1; transform: none; background: var(--c-sage); color: var(--c-ink); }
.lu-onder .lu-pijl { opacity: 1; }
@media (prefers-reduced-motion: reduce) { .lu-blok, .lu-pijl, .lu-terug, .lu-onder { transition: none; } }
@container dia (max-width: 700px) {
.lu-rij { flex-direction: column; align-items: stretch; gap: 4px; }
.lu-blok { flex: none; min-height: 60px; }
.lu-pijl { align-self: center; font-size: 28px; line-height: 1; transform: rotate(90deg); }
}
</style>
