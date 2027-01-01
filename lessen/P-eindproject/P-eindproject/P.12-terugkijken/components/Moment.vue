<script setup lang="ts">
/**
 * Van een algemene zin naar een concreet moment. Start met "Ik ga beter plannen." (doorgestreept bij klik 1),
 * dan komen drie delen: het moment, wat er gebeurde, wat je voortaan doet. Het beeld hangt alleen af van
 * het kliknummer. Zet `clicks: 4` op de slide.
 *
 *   <Moment />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const k = computed(() => Math.max(0, $clicks.value ?? 0))
const delen = [
  { kop: 'Welk moment?', tekst: 'In les 6 maakten Yara en ik allebei de functie voor afvinken.' },
  { kop: 'Wat gebeurde er?', tekst: 'We merkten het pas bij het samenvoegen. Een uur werk was dubbel.' },
  { kop: 'Wat doe je voortaan?', tekst: 'Na het overleg schrijf ik op wie wat doet en lees het voor.' },
]
</script>

<template>
  <div class="mo">
    <p class="mo-vaag" :class="{ 'is-door': k >= 1 }">Ik ga beter plannen.</p>
    <div v-for="(d, i) in delen" :key="i" class="mo-rij" :class="{ 'is-zichtbaar': k > i + 1, 'is-nu': k === i + 2 }">
      <b>{{ d.kop }}</b>
      <span>{{ d.tekst }}</span>
    </div>
  </div>
</template>

<style>
.mo { display: flex; flex-direction: column; gap: 14px; margin-top: 10px; }
.slidev-layout p.mo-vaag { font-size: 34px; font-weight: 700; margin: 0 0 6px; transition: color 0.3s; }
.slidev-layout p.mo-vaag.is-door { text-decoration: line-through; color: var(--c-moss); }
.mo-rij { display: grid; grid-template-columns: 250px 1fr; gap: 16px; font-size: 24px; line-height: 1.2; padding: 10px 16px; border-radius: 6px; opacity: 0; transform: translateY(-6px); transition: opacity 0.3s, transform 0.3s; }
.mo-rij b { color: var(--c-forest); }
.mo-rij.is-zichtbaar { opacity: 1; transform: none; background: var(--c-track); }
.mo-rij.is-nu { background: var(--c-sunflower); }
</style>
