<script setup lang="ts">
/**
 * De modelkaart van één model: het verschijnsel staat altijd bovenaan, daaronder verschijnt per klik
 * één regel van de kaart (toestand, modelregel, instellingen, begin en duur, controlefeit).
 * De nieuwste regel is gemarkeerd. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 5` op de slide.
 *
 *   <Modelkaart />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max($clicks.value ?? 0, 0), 5))

const regels = [
  { kop: 'Toestand', tekst: 'de snelheid van de springer, in meter per seconde' },
  { kop: 'Modelregel', tekst: 'nieuwe snelheid = oude snelheid + (g min luchtweerstand), met luchtweerstand = c keer snelheid keer snelheid' },
  { kop: 'Instellingen', tekst: 'g = 9,8 · c = 0,0032' },
  { kop: 'Begin en duur', tekst: 'snelheid 0 · tijdstap 1 seconde · 60 stappen' },
  { kop: 'Controlefeit', tekst: 'een springer met een dichte parachute haalt ongeveer 55 m/s' },
]
</script>

<template>
  <div class="mk">
    <div class="mk-rij mk-vast">
      <span class="mk-kop">Verschijnsel</span>
      <span class="mk-tekst">Een valschermspringer valt uit een vliegtuig, de parachute is nog dicht</span>
    </div>
    <div v-for="(r, i) in regels" :key="i" class="mk-rij" :class="{ 'is-zichtbaar': stap > i, 'is-nu': stap === i + 1 }">
      <span class="mk-kop">{{ r.kop }}</span>
      <span class="mk-tekst">{{ r.tekst }}</span>
    </div>
  </div>
</template>

<style>
.mk { display: flex; flex-direction: column; gap: 4px; margin-top: 4px; }
.mk-rij {
  display: grid;
  grid-template-columns: 190px 1fr;
  align-items: baseline;
  gap: 18px;
  padding: 5px 16px;
  border-radius: var(--r-sm);
  opacity: 0;
  transition: opacity 0.25s ease;
}
.mk-rij.mk-vast, .mk-rij.is-zichtbaar { opacity: 1; }
.mk-rij.mk-vast { box-shadow: inset 0 0 0 2px var(--c-sage); }
.mk-rij.is-nu { background: var(--c-sage); }
.mk-kop { font-size: 23px; font-weight: 800; color: var(--c-forest); }
.mk-tekst { font-size: 24px; line-height: 1.25; }
@media (prefers-reduced-motion: reduce) { .mk-rij { transition: none; } }
</style>
