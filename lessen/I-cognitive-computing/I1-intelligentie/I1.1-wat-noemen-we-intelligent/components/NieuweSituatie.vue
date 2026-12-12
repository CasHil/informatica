<script setup lang="ts">
/**
 * Vier systemen, elk met een nieuwe situatie. Per klik komt bij één systeem
 * te staan wat het doet. De klas voorspelt eerst. Het beeld hangt alleen af van
 * het kliknummer. Zet `clicks:` op de slide gelijk aan het aantal rijen (4).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  rijen?: { systeem: string; nieuw: string; doet: string }[]
}>(), {
  rijen: () => [
    { systeem: 'Rekenmachine', nieuw: 'een som die nog nooit is ingetikt', doet: 'rekent hem uit met dezelfde regels' },
    { systeem: 'Automatische deur', nieuw: 'iemand die er nog nooit was', doet: 'opent: sensor ziet beweging' },
    { systeem: 'Schaakprogramma', nieuw: 'een stand die nog nooit is gespeeld', doet: 'kiest toch een goede zet' },
    { systeem: 'Thermostaat', nieuw: 'een kamer van 17 graden', doet: 'zet de ketel aan: één regel' },
  ],
})

const { $clicks } = useSlideContext()
const stap = computed(() => $clicks.value ?? 0)
</script>

<template>
  <div class="ns">
    <div v-for="(r, i) in props.rijen" :key="i" class="ns-rij" :class="{ 'is-open': stap > i, 'is-nu': stap === i + 1 }">
      <b class="ns-systeem">{{ r.systeem }}</b>
      <span class="ns-nieuw">{{ r.nieuw }}</span>
      <span class="ns-pijl">→</span>
      <span class="ns-doet"><span class="ns-vraag">?</span><span class="ns-tekst">{{ r.doet }}</span></span>
    </div>
  </div>
</template>

<style>
.ns { display: flex; flex-direction: column; gap: 16px; margin-top: 22px; }
.ns-rij {
  display: grid;
  grid-template-columns: 220px 290px 30px 1fr;
  column-gap: 14px;
  align-items: center;
}
.ns-systeem { font-size: 24px; color: var(--c-forest); }
.ns-nieuw { font-size: 21px; line-height: 1.2; }
.ns-pijl { font-size: 26px; font-weight: 700; color: var(--c-moss); }
.ns-doet { position: relative; height: 56px; }
.ns-doet > * {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  border-radius: var(--r-sm);
  transition: opacity 0.3s ease, background-color 0.35s ease;
}
.ns-vraag { justify-content: center; font-size: 28px; font-weight: 900; color: var(--c-moss); box-shadow: inset 0 0 0 2px var(--c-sage); }
.ns-tekst { font-size: 21px; line-height: 1.2; padding: 0 12px; background: var(--c-sage); opacity: 0; }
.ns-rij.is-open .ns-vraag { opacity: 0; }
.ns-rij.is-open .ns-tekst { opacity: 1; }
.ns-rij.is-nu .ns-tekst { background: var(--c-sunflower); }
@container dia (max-width: 700px) {
  .ns-rij { grid-template-columns: 1fr 24px 1fr; column-gap: 8px; row-gap: 6px; align-items: stretch; padding-bottom: 8px; }
  .ns-systeem { grid-column: 1 / -1; }
  .ns-doet { height: auto; min-height: 100px; }
  .ns-nieuw { display: flex; align-items: center; }
  .ns-pijl { display: flex; align-items: center; }
  .ns-tekst { padding: 0 8px; }
}
</style>
