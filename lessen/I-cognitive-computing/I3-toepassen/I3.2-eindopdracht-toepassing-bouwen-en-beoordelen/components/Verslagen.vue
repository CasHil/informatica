<script setup lang="ts">
/**
 * Twee verslagen over hetzelfde model, naast elkaar, in vier rijen. De klas bepaalt eerst zelf
 * welk verslag beter is en waarom. Elke klik zet een naam op een rij en kleurt hem: dat is
 * een onderdeel van de beoordeling. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const rijen = [
  { naam: 'Eerlijke test', a: 'Score: 98%.', b: 'Score: 98% op mijn tekeningen (trainingsdata), 71% op die van een ander tweetal (testdata).' },
  { naam: 'Fouten verklaard', a: 'Het model herkent letters.', b: 'Het ziet een T in een L die in het midden staat: daar had het nooit een voorbeeld van.' },
  { naam: 'Data genoemd', a: 'Ik heb het model getraind.', b: 'Veertien tekeningen, alle door ons tweetal gemaakt, geen enkele schuin of dik.' },
  { naam: 'Grens benoemd', a: 'Het werkt altijd.', b: 'Bij twijfel zegt het programma: weet ik niet. Dan kijkt een mens.' },
]
const { $clicks } = useSlideContext()
const stand = computed(() => Math.max(0, Math.min(rijen.length, $clicks.value ?? 0)))
</script>

<template>
  <div class="vl">
    <div class="vl-kop"><span /><b>Verslag A</b><b>Verslag B</b></div>
    <div
      v-for="(r, i) in rijen" :key="i" class="vl-rij"
      :class="{ 'is-open': stand > i, 'is-nu': stand === i + 1 }"
    >
      <span class="vl-naam">{{ stand > i ? r.naam : '' }}</span>
      <span class="vl-a">{{ r.a }}</span>
      <span class="vl-b">{{ r.b }}</span>
    </div>
  </div>
</template>

<style>
.vl { margin-top: 0; display: flex; flex-direction: column; gap: 6px; }
.vl-kop, .vl-rij { display: grid; grid-template-columns: 150px 1fr 1fr; gap: 18px; align-items: center; }
.vl-kop b { font-size: 24px; color: var(--c-forest); }
.vl-rij { min-height: 64px; font-size: 19px; line-height: 1.2; }
.vl-naam { font-weight: 900; font-size: 20px; color: var(--c-moss); }
.vl-a, .vl-b { padding: 6px 12px; border-radius: var(--r-sm); background: var(--c-sage); transition: background 0.3s; }
.vl-rij.is-nu .vl-b { background: var(--c-sunflower); color: var(--c-ink); }
.vl-rij.is-open:not(.is-nu) .vl-b { background: #E9DDAE; }
</style>
