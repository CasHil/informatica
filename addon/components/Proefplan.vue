<script setup lang="ts">
/**
 * Het plan van een proef op één blad: regels die één voor één verschijnen.
 * Elke klik voegt een regel toe; de nieuwste is gemarkeerd. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks:` op de slide gelijk aan het aantal regels. Zonder `regels` staat het plan van het
 * epidemievoorbeeld uit R2.4 er.
 *
 *   <Proefplan :regels="[{ kop: 'Vraag', tekst: '...' }, { kop: 'Ik verander', tekst: '...' }]" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Regel { kop: string; tekst: string }
const props = withDefaults(defineProps<{ regels?: Regel[] }>(), {
  regels: () => [
    { kop: 'Vraag', tekst: 'Hoeveel gevaccineerden voorkomen dat een epidemie op gang komt?' },
    { kop: 'Ik verander', tekst: 'alleen het aantal gevaccineerden: 0, 20, 40, 60, 80' },
    { kop: 'Gelijk', tekst: '100 mensen, 4 contacten per dag, kans 0,15, herstel 0,2' },
    { kop: 'Ik meet', tekst: 'gemiddeld aantal ziek geweest, en in hoeveel runs 10 of meer' },
    { kop: 'Herhaling', tekst: '100 runs per instelling' },
  ],
})
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max($clicks.value ?? 0, 0), props.regels.length))
</script>

<template>
  <div class="pp">
    <div v-for="(r, i) in props.regels" :key="i" class="pp-rij" :class="{ 'is-zichtbaar': stap > i, 'is-nu': stap === i + 1 }">
      <span class="pp-kop">{{ r.kop }}</span>
      <span class="pp-tekst">{{ r.tekst }}</span>
    </div>
  </div>
</template>

<style>
.pp { display: flex; flex-direction: column; gap: 6px; margin-top: 8px; }
.pp-rij {
  display: grid;
  grid-template-columns: 190px 1fr;
  align-items: baseline;
  gap: 18px;
  padding: 7px 16px;
  border-radius: var(--r-sm);
  opacity: 0;
  transition: opacity 0.25s ease;
}
.pp-rij.is-zichtbaar { opacity: 1; }
.pp-rij.is-nu { background: var(--c-sage); }
.pp-kop { font-size: 24px; font-weight: 800; color: var(--c-forest); }
.pp-tekst { font-size: 25px; line-height: 1.25; }
@media (prefers-reduced-motion: reduce) { .pp-rij { transition: none; } }
</style>
