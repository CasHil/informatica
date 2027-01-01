<script setup lang="ts">
/**
 * Zes communicatiemiddelen op een tijdlijn, daarna per klik een rij erbij:
 * snelheid, bereik, blijvendheid. Het beeld hangt alleen af van het kliknummer.
 *
 * Stap 0: de zes namen door elkaar, zonder jaartal (de klas heeft zelf gesorteerd).
 * Stap 1: de namen schuiven op volgorde van opkomst, met jaartal.
 * Stap 2, 3, 4: de rij snelheid, bereik, blijvendheid verschijnt.
 *
 * `vanaf` is de stap waarmee de slide begint (klik 0). Zet `clicks:` op de slide
 * gelijk aan het aantal klikken dat je wilt laten zien, hoogstens 4 - vanaf.
 *
 *   <Tijdlijn :vanaf="1" />   met `clicks: 1` toont bij klik 1 de rij snelheid
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ vanaf?: number; at?: number }>(), { vanaf: 0, at: 1 })

interface Middel {
  naam: string
  jaar: string
  /** Niveau 1 tot 3 voor snelheid, bereik en blijvendheid. */
  niveau: [number, number, number]
}

// Op volgorde van opkomst. De niveaus staan ook in de lesplannen en in antwoorden.md.
const middelen: Middel[] = [
  { naam: 'Brief', jaar: 'eeuwen', niveau: [1, 1, 2] },
  { naam: 'Telegram', jaar: 'rond 1840', niveau: [2, 1, 2] },
  { naam: 'Telefoon', jaar: 'rond 1880', niveau: [3, 1, 1] },
  { naam: 'Sms', jaar: '1992', niveau: [3, 2, 2] },
  { naam: 'Chat', jaar: 'rond 1996', niveau: [3, 3, 3] },
  { naam: 'Videobellen', jaar: 'rond 2003', niveau: [3, 3, 1] },
]
// Plek van elk middel in de door elkaar gehusselde rij (stap 0).
const door = [2, 4, 0, 3, 1, 5]

const rijen = [
  { naam: 'Snelheid', woorden: ['dagen', 'uren', 'seconden'] },
  { naam: 'Bereik', woorden: ['één huis', 'één persoon', 'een groep'] },
  { naam: 'Blijvendheid', woorden: ['niets', 'bij jullie', 'ook bij een bedrijf'] },
]

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, props.vanaf + Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const plek = (i: number) => (stap.value >= 1 ? i : door[i])
// Narrow stage (phone): one row per medium, the three properties as columns.
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => breedte.value <= 700)
const geordend = computed(() => middelen.map((m, i) => ({ m, p: plek(i) })).toSorted((a, b) => a.p - b.p).map((x) => x.m))
</script>

<template>
  <div v-if="smal" class="tl tl2">
    <div class="tl2-rij tl2-kop">
      <span />
      <b v-for="(r, ri) in rijen" :key="r.naam" :class="{ 'is-zichtbaar': stap >= ri + 2 }">{{ r.naam }}</b>
    </div>
    <div v-for="m in geordend" :key="m.naam" class="tl2-rij">
      <div class="tl2-naam"><b>{{ m.naam }}</b><span :class="{ 'is-zichtbaar': stap >= 1 }">{{ m.jaar }}</span></div>
      <div v-for="(r, ri) in rijen" :key="r.naam" class="tl2-cel" :class="{ 'is-zichtbaar': stap >= ri + 2 }">
        <div class="tl2-vak"><div class="tl2-balk" :style="{ width: `${(m.niveau[ri] / 3) * 100}%` }" /></div>
        <span>{{ r.woorden[m.niveau[ri] - 1] }}</span>
      </div>
    </div>
  </div>
  <div v-else class="tl">
    <div class="tl-kop">
      <div
        v-for="(m, i) in middelen"
        :key="m.naam"
        class="tl-kaart"
        :style="{ left: `calc(var(--tl-label) + ${plek(i)} * var(--tl-slot))` }"
      >
        <b>{{ m.naam }}</b>
        <span :class="{ 'is-zichtbaar': stap >= 1 }">{{ m.jaar }}</span>
      </div>
    </div>
    <div
      v-for="(r, ri) in rijen"
      :key="r.naam"
      class="tl-rij"
      :class="{ 'is-zichtbaar': stap >= ri + 2 }"
    >
      <div class="tl-label">{{ r.naam }}</div>
      <div v-for="m in middelen" :key="m.naam" class="tl-cel">
        <div class="tl-vak"><div class="tl-balk" :style="{ height: `${(m.niveau[ri] / 3) * 100}%` }" /></div>
        <span>{{ r.woorden[m.niveau[ri] - 1] }}</span>
      </div>
    </div>
  </div>
</template>

<style>
.tl {
  --tl-label: 130px;
  --tl-slot: 119px;
  margin-top: 6px;
}
.tl-kop { position: relative; height: 56px; }
.tl-kaart {
  position: absolute;
  top: 0;
  width: calc(var(--tl-slot) - 8px);
  transition: left 0.9s cubic-bezier(0.33, 1, 0.68, 1);
}
.tl-kaart b { display: block; font-size: 18px; font-weight: 900; color: var(--c-forest); line-height: 1.2; }
.tl-kaart span { display: block; font-size: 18px; color: var(--c-moss); opacity: 0; transition: opacity 0.4s ease 0.5s; }
.tl-kaart span.is-zichtbaar { opacity: 1; }
.tl-rij {
  display: grid;
  grid-template-columns: var(--tl-label) repeat(6, var(--tl-slot));
  align-items: end;
  height: 112px;
  margin-bottom: 4px;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.4s ease, transform 0.4s ease;
}
.tl-rij.is-zichtbaar { opacity: 1; transform: none; }
.tl-label { font-size: 22px; font-weight: 700; align-self: center; }
.tl-cel { height: 100%; display: flex; flex-direction: column; justify-content: flex-end; padding-right: 8px; }
.tl-vak { height: 66px; display: flex; align-items: flex-end; }
.tl-balk { width: 38px; background: var(--c-forest); border-radius: 3px 3px 0 0; }
.tl-cel span { font-size: 18px; line-height: 1.15; margin-top: 3px; min-height: 38px; }
@media (prefers-reduced-motion: reduce) { .tl-kaart, .tl-rij { transition: none; } }
@container dia (max-width: 700px) {
  .tl2-rij { display: grid; grid-template-columns: 112px repeat(3, 1fr); gap: 8px; align-items: center; padding: 6px 0; border-top: 1px solid var(--c-sage); min-height: 64px; }
  .tl2-kop { border-top: 0; min-height: 0; }
  .tl2-kop b { font-size: 16px; color: var(--c-forest); opacity: 0; transition: opacity 0.4s ease; }
  .tl2-kop b.is-zichtbaar { opacity: 1; }
  .tl2-naam b { display: block; font-size: 19px; font-weight: 900; color: var(--c-forest); line-height: 1.15; }
  .tl2-naam span { display: block; font-size: 16px; color: var(--c-moss); opacity: 0; transition: opacity 0.4s ease; }
  .tl2-naam span.is-zichtbaar { opacity: 1; }
  .tl2-cel { opacity: 0; transition: opacity 0.4s ease; }
  .tl2-cel.is-zichtbaar { opacity: 1; }
  .tl2-vak { height: 14px; background: var(--c-track); border-radius: 3px; overflow: hidden; }
  .tl2-balk { height: 100%; background: var(--c-forest); }
  .tl2-cel span { display: block; font-size: 16px; line-height: 1.1; margin-top: 3px; }
}
</style>
