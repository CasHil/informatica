<script setup lang="ts">
/**
 * Drie modellen naast elkaar: het ontwerpmodel (hoe het echt werkt), wat de interface
 * laat zien, en het mentale model van de gebruiker. Stappen (zet `clicks: 4`):
 *  0 het ontwerpmodel
 *  1 de interface
 *  2 het mentale model
 *  3 de plek waar model en werkelijkheid botsen
 *  4 de verbeterde interface en het bijgestelde model
 * Het beeld hangt alleen af van het kliknummer.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = defineProps<{
  ontwerp: string
  scherm: string
  mentaal: string
  fout: string
  scherm2: string
  mentaal2: string
}>()

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, Math.max(0, $clicks.value ?? 0)))
const schermTekst = computed(() => (stap.value >= 4 ? props.scherm2 : props.scherm))
const mentaalTekst = computed(() => (stap.value >= 4 ? props.mentaal2 : props.mentaal))
</script>

<template>
  <div class="dm">
    <div class="dm-rij">
      <div class="dm-doos">
        <p class="dm-kop">Ontwerpmodel</p>
        <p class="dm-sub">hoe het echt werkt</p>
        <p class="dm-tekst">{{ ontwerp }}</p>
      </div>
      <span class="dm-pijl" :class="{ 'is-aan': stap >= 1 }">→</span>
      <div class="dm-doos" :class="{ 'is-nieuw': stap === 4, 'is-uit': stap < 1 }">
        <p class="dm-kop">De interface</p>
        <p class="dm-sub">wat je ziet en kunt doen</p>
        <p class="dm-tekst">{{ schermTekst }}</p>
      </div>
      <span class="dm-pijl" :class="{ 'is-aan': stap >= 2 }">→</span>
      <div class="dm-doos" :class="{ 'is-nieuw': stap === 4, 'is-uit': stap < 2, 'is-fout': stap === 3 }">
        <p class="dm-kop">Mentaal model</p>
        <p class="dm-sub">wat de gebruiker denkt</p>
        <p class="dm-tekst">{{ mentaalTekst }}</p>
      </div>
    </div>
    <p class="dm-fout" :class="{ 'is-aan': stap >= 3, 'is-goed': stap === 4 }">
      {{ stap === 4 ? 'Nu passen het mentale model en het ontwerpmodel bij elkaar.' : fout }}
    </p>
  </div>
</template>

<style>
.dm { margin-top: 6px; }
.dm-rij { display: grid; grid-template-columns: 1fr 34px 1fr 34px 1fr; gap: 6px; align-items: stretch; }
.dm-doos {
  background: var(--c-track);
  border-radius: var(--r-sm);
  padding: 14px 16px;
  min-height: 250px;
  transition: opacity 0.3s, box-shadow 0.3s;
}
.dm-doos.is-uit { background: transparent; outline: 2px dashed var(--c-muted); outline-offset: -2px; }
.dm-doos > * { transition: opacity 0.3s; }
.dm-doos.is-uit > * { opacity: 0; }
.dm-doos.is-fout { box-shadow: inset 0 0 0 4px var(--c-sunflower); }
.dm-doos.is-nieuw { box-shadow: inset 0 0 0 4px var(--c-moss); }
.slidev-layout p.dm-kop { font-size: 26px; font-weight: 900; margin: 0; color: var(--c-forest); }
.slidev-layout p.dm-sub { font-size: 17px; margin: 0 0 10px; color: var(--c-moss); }
.slidev-layout p.dm-tekst { font-size: 22px; line-height: 1.3; margin: 0; }
.dm-pijl { align-self: center; font-size: 34px; color: var(--c-forest); text-align: center; opacity: 0; transition: opacity 0.3s; }
.dm-pijl.is-aan { opacity: 1; }
.slidev-layout p.dm-fout { font-size: 24px; font-weight: 700; margin: 16px 0 0; opacity: 0; background: var(--c-sunflower); padding: 8px 14px; border-radius: var(--r-sm); width: fit-content; }
.slidev-layout p.dm-fout.is-goed { background: var(--c-sage); }
.slidev-layout p.dm-fout.is-aan { opacity: 1; }
@media (prefers-reduced-motion: reduce) { .dm-doos, .dm-pijl { transition: none; } }
@container dia (max-width: 700px) {
  .dm-rij { grid-template-columns: minmax(0, 1fr); gap: 4px; }
  .dm-doos { min-height: 0; }
  .dm-pijl { transform: rotate(90deg); line-height: 1; font-size: 30px; }
  .slidev-layout p.dm-fout { font-size: 22px; }
}
</style>
