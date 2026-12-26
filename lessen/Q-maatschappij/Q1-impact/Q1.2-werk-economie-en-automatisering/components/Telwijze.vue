<script setup lang="ts">
/**
 * Acht beroepen (voorbeeldgetallen) met het deel van de uren dat een programma kan overnemen.
 * Klik 0: de balken. Klik 1 tot en met 3: drempel 30, 50 en 70 procent, en hoeveel beroepen
 * "in gevaar" zijn. Klik 4: het gemiddelde deel van de uren. Het beeld hangt alleen af van het
 * kliknummer. Zet `clicks: 4` op de slide.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const c = computed(() => Math.min(4, Math.max(0, $clicks.value ?? 0)))

const banen = [
  { naam: 'Kassamedewerker', p: 80 },
  { naam: 'Magazijnmedewerker', p: 60 },
  { naam: 'Administratief medewerker', p: 50 },
  { naam: 'Bezorger', p: 30 },
  { naam: 'Verpleegkundige', p: 20 },
  { naam: 'Leraar', p: 15 },
  { naam: 'Kapper', p: 10 },
  { naam: 'Loodgieter', p: 5 },
]
const drempels = [0, 30, 50, 70, 0]
const drempel = computed(() => (c.value >= 1 && c.value <= 3 ? drempels[c.value] : 0))
const aantal = computed(() => banen.filter((b) => b.p >= drempel.value).length)
const gemiddeld = banen.reduce((s, b) => s + b.p, 0) / banen.length
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => breedte.value < 700)
const px = computed(() => (smal.value ? 3.2 : 4.2))
const kol = computed(() => (smal.value ? 196 : 290))
</script>

<template>
  <div class="tl">
    <div class="tl-grafiek">
      <div v-for="b in banen" :key="b.naam" class="tl-rij">
        <span class="tl-naam">{{ b.naam }}</span>
        <span class="tl-baan">
          <span class="tl-blok" :class="{ 'is-in': drempel > 0 && b.p >= drempel }" :style="{ width: b.p * px + 'px' }">{{ b.p }}%</span>
        </span>
      </div>
      <div v-if="drempel > 0" class="tl-lijn" :style="{ left: 'calc(' + kol + 'px + ' + drempel * px + 'px)' }"><span>{{ drempel }}%</span></div>
      <div v-if="c === 4" class="tl-lijn tl-gem" :style="{ left: 'calc(' + kol + 'px + ' + gemiddeld * px + 'px)' }"><span>gemiddeld {{ gemiddeld.toFixed(0) }}%</span></div>
    </div>
    <div class="tl-uit">
      <template v-if="c === 0">Hoeveel van de acht zijn "in gevaar"?</template>
      <template v-else-if="c <= 3">Drempel {{ drempel }}%: <b>{{ aantal }}</b> van 8 beroepen, dus <b>{{ (aantal / 8 * 100).toString().replace('.', ',') }}%</b></template>
      <template v-else>Alle uren samen: ongeveer <b>34%</b> van het werk</template>
    </div>
  </div>
</template>

<style>
.tl { display: flex; flex-direction: column; gap: 10px; padding-top: 16px; }
.tl-grafiek { position: relative; display: flex; flex-direction: column; gap: 6px; }
.tl-rij { display: grid; grid-template-columns: 280px 1fr; gap: 10px; align-items: center; }
.tl-naam { font-size: 20px; font-weight: 700; color: var(--c-forest); }
.tl-baan { display: flex; height: 28px; }
.tl-blok { display: inline-flex; align-items: center; justify-content: flex-end; box-sizing: border-box; height: 100%; padding-right: 8px; background: var(--c-sage); color: var(--c-ink); font-size: 16px; font-weight: 900; border-radius: 4px; transition: background 0.3s ease; }
.tl-blok.is-in { background: var(--c-sunflower); }
.tl-lijn { position: absolute; top: -6px; bottom: -6px; width: 0; border-left: 3px dashed var(--c-forest); }
.tl-lijn span { position: absolute; top: -22px; left: -20px; font-size: 16px; font-weight: 900; color: var(--c-forest); white-space: nowrap; }
.tl-gem { border-left-color: var(--c-moss); }
.tl-gem span { left: -50px; color: var(--c-moss); }
.tl-uit { margin-top: 14px; font-size: 28px; color: var(--c-ink); }
.tl-uit b { color: var(--c-forest); font-size: 34px; }
@media (prefers-reduced-motion: reduce) { .tl-blok { transition: none; } }
@container dia (max-width: 700px) {
.tl-rij { grid-template-columns: 190px 1fr; gap: 6px; }
.tl-naam { font-size: 18px; }
}
</style>
