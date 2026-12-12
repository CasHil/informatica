<script setup lang="ts">
/**
 * Een tussenman tussen Sam en de bank.
 * Klik 0: Sam en de bank denken dat ze rechtstreeks praten.
 * Klik 1: een derde zit er stiekem tussen: Sam praat met hem.
 * Klik 2: hij praat ook met de bank, en geeft zich bij elk voor de ander uit.
 * Klik 3: wat hij kan: lezen, veranderen, tegenhouden.
 * Het beeld hangt alleen aan het kliknummer. Zet `clicks: 3` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(3, $clicks.value ?? 0))
const zin = computed(() => [
  'Sam denkt dat hij met de bank praat. De bank denkt dat ze met Sam praat.',
  'Een derde zit ertussen. Sam stuurt alles naar hem, zonder het te weten.',
  'Hij stuurt door naar de echte bank. Voor beiden lijkt alles gewoon.',
  'Hij ziet alles, en kan elk bericht lezen, veranderen of weggooien.',
][stap.value])
</script>

<template>
  <div class="tm">
    <p class="tm-zin">{{ zin }}</p>
    <div class="tm-rij">
      <div class="tm-doos"><strong>Sam</strong><span v-if="stap >= 1">denkt: bank</span></div>
      <div class="tm-lijn">
        <span v-if="stap === 0" class="tm-pijl">⟷</span>
        <span v-else class="tm-pijl is-kort">⟷</span>
      </div>
      <div class="tm-doos is-slecht" :class="{ 'is-weg': stap === 0 }"><strong>tussenman</strong><span v-if="stap >= 2">speelt Sam en de bank</span></div>
      <div class="tm-lijn">
        <span v-if="stap >= 2" class="tm-pijl is-kort">⟷</span>
      </div>
      <div class="tm-doos"><strong>bank</strong><span v-if="stap >= 1">denkt: Sam</span></div>
    </div>
    <div class="tm-rij tm-rol" :class="{ 'is-weg': stap < 3 }">
      <span>lezen</span><span>veranderen</span><span>tegenhouden</span>
    </div>
  </div>
</template>

<style>
.tm { margin-top: 4px; }
.slidev-layout p.tm-zin { font-size: var(--t-heading); font-weight: 700; margin: 0 0 24px; min-height: 70px; }
.tm-rij { display: flex; align-items: center; gap: 6px; }
.tm-doos {
  width: 200px; height: 110px; border-radius: 8px; background: var(--c-cream);
  box-shadow: inset 0 0 0 3px var(--c-forest); display: flex; flex-direction: column;
  justify-content: center; align-items: center; font-size: 22px; text-align: center; padding: 6px;
}
.tm-doos span { font-size: 16px; color: var(--c-moss); }
.tm-doos.is-slecht { background: var(--c-sunflower); box-shadow: inset 0 0 0 3px var(--c-ink); transition: opacity 0.4s; }
.tm-doos.is-slecht span { color: var(--c-ink); }
.tm-doos.is-weg { opacity: 0; }
.tm-lijn { width: 90px; text-align: center; }
.tm-pijl { font-size: 40px; font-weight: 900; color: var(--c-forest); }
.tm-rol { margin-top: 22px; padding-left: 230px; gap: 30px; transition: opacity 0.4s; }
.tm-rol span { font-size: 26px; font-weight: 900; color: var(--c-forest); }
.tm-rol.is-weg { opacity: 0; }
@media (prefers-reduced-motion: reduce) { .tm-doos.is-slecht, .tm-rol { transition: none; } }
@container dia (max-width: 700px) {
  .tm-rij { flex-direction: column; align-items: stretch; gap: 2px; }
  .tm-doos { width: auto; height: auto; min-height: 80px; }
  .tm-lijn { width: auto; min-height: 44px; display: flex; align-items: center; justify-content: center; }
  .tm-pijl { display: inline-block; transform: rotate(90deg); line-height: 1; }
  .tm-rol { padding-left: 0; gap: 16px; flex-direction: row; flex-wrap: wrap; align-items: center; }
  .tm-rol span { font-size: 22px; }
}
</style>
