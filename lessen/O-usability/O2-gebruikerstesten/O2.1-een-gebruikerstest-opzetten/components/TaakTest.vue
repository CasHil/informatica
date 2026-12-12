<script setup lang="ts">
/**
 * Eén bibliotheek-app, twee manieren om dezelfde taak te vragen, zes verzonnen testers.
 * Het beeld hangt alleen af van het kliknummer:
 *   0 de app, 1 taak A (een aanwijzing) met de uitkomst, 2 taak B (een doel) met de uitkomst.
 * Zet `clicks: 2` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(2, Math.max(0, $clicks.value ?? 0)))

const taken = [
  { naam: 'Taak A', tekst: 'Tik op de knop Houd vast.' },
  { naam: 'Taak B', tekst: 'Je wilt het boek De reis van Noor volgende week ophalen. Regel dat.' },
]
const uitkomst = [
  [
    { w: 'Sam', ok: true, s: 6 }, { w: 'Noor', ok: true, s: 4 }, { w: 'Daan', ok: true, s: 9 },
    { w: 'Yara', ok: true, s: 5 }, { w: 'Mees', ok: true, s: 7 }, { w: 'Lotte', ok: true, s: 5 },
  ],
  [
    { w: 'Sam', ok: true, s: 41 }, { w: 'Noor', ok: false, s: 70 }, { w: 'Daan', ok: false, s: 70 },
    { w: 'Yara', ok: false, s: 70 }, { w: 'Mees', ok: false, s: 70 }, { w: 'Lotte', ok: true, s: 57 },
  ],
]
const telling = computed(() => (stap.value ? uitkomst[stap.value - 1].filter((u) => u.ok).length : 0))
</script>

<template>
  <div class="tt">
    <div class="tt-app">
      <p class="tt-balk">Leesplein</p>
      <p class="tt-titel">De reis van Noor</p>
      <p class="tt-sub">Roman, 312 bladzijden</p>
      <div class="tt-knoppen">
        <span class="tt-knop">Houd vast</span>
        <span class="tt-knop is-stil">Leen af</span>
      </div>
      <p class="tt-sub">Zoeken · Mijn boeken · Pas</p>
    </div>
    <div class="tt-rechts" :class="{ 'is-leeg': stap === 0 }">
      <template v-if="stap > 0">
        <p class="tt-taak"><b>{{ taken[stap - 1].naam }}</b> {{ taken[stap - 1].tekst }}</p>
        <div class="tt-testers">
          <div v-for="u in uitkomst[stap - 1]" :key="u.w" class="tt-tester" :class="{ 'is-ok': u.ok }">
            <b>{{ u.w }}</b>
            <span>{{ u.ok ? 'gelukt' : 'niet gelukt' }}</span>
            <em>{{ u.ok ? u.s + ' s' : 'gestopt' }}</em>
          </div>
        </div>
        <p class="tt-uit">{{ telling }} van 6 testers slaagt</p>
      </template>
    </div>
  </div>
</template>

<style>
.tt { display: grid; grid-template-columns: 330px 1fr; gap: 40px; margin-top: 6px; align-items: start; }
.tt-app { background: #fff; color: var(--c-ink); border-radius: var(--r-sm); padding: 0 0 18px; overflow: hidden; }
.tt-balk { background: var(--c-forest); color: var(--c-cream); font-weight: 700; margin: 0; padding: 8px 18px; font-size: 20px; }
.tt-titel { font-size: 26px; font-weight: 700; margin: 14px 18px 0; }
.tt-sub { font-size: 16px; color: #555; margin: 6px 18px 0; }
.tt-knoppen { display: flex; gap: 10px; margin: 18px 18px 14px; }
.tt-knop { background: var(--c-forest); color: #fff; font-size: 18px; font-weight: 700; padding: 8px 14px; border-radius: 6px; }
.tt-knop.is-stil { background: #E7E0CC; color: var(--c-ink); }
.tt-taak { font-size: 24px; margin: 0 0 12px; }
.tt-taak b { color: var(--c-forest); margin-right: 8px; }
.tt-testers { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.tt-tester { background: #E7E0CC; border-radius: var(--r-sm); padding: 8px 12px; font-size: 18px; display: flex; flex-direction: column; }
.tt-tester b { font-size: 20px; }
.tt-tester em { font-style: normal; color: #444; }
.tt-tester.is-ok { background: var(--c-sage); }
.tt-uit { font-size: 34px; font-weight: 900; color: var(--c-forest); margin: 16px 0 0; }
@container dia (max-width: 700px) {
  .tt { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .tt-taak { font-size: 22px; }
  .tt-uit { font-size: 30px; }
}
</style>
