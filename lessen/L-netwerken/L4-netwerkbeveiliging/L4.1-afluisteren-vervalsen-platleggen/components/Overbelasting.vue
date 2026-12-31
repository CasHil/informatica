<script setup lang="ts">
/**
 * Een server die 10 verzoeken tegelijk aankan. Elk stipje is één verzoek.
 * Klik 0: 6 echte klanten, alles past. Klik 1: één afzender stuurt er 30 nep bij, de server is vol.
 * Klik 2: dat ene adres wordt geblokkeerd, het is weer goed.
 * Klik 3: de 30 nepverzoeken komen van 30 verschillende afzenders: blokkeren per adres helpt niet meer.
 * Het beeld hangt alleen aan het kliknummer. Zet `clicks: 3` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(3, $clicks.value ?? 0))

const CAP = 10
const ECHT = 6
const nep = computed(() => (stap.value === 1 || stap.value === 3 ? 30 : 0))
const totaal = computed(() => ECHT + nep.value)
// Echte en nepverzoeken komen door elkaar binnen: elk zesde stipje is echt.
const stippen = computed(() => {
  const l: { echt: boolean }[] = []
  for (let i = 0; i < totaal.value; i++) l.push({ echt: nep.value === 0 || i % 6 === 0 })
  return l
})
const echtDoor = computed(() => stippen.value.slice(0, CAP).filter(s => s.echt).length)
const zin = computed(() => [
  'Een gewone dag: 6 verzoeken. De server kan er 10 aan.',
  'Eén afzender stuurt 30 nepverzoeken. Er past maar 10.',
  'Het ene adres wordt geblokkeerd. Het is weer goed.',
  'Nu komen de 30 nepverzoeken van 30 verschillende afzenders. Blokkeren per adres helpt niet meer.',
][stap.value])
</script>

<template>
  <div class="ob">
    <p class="ob-zin">{{ zin }}</p>
    <div class="ob-stippen">
      <span
        v-for="(s, i) in stippen" :key="i" class="ob-stip"
        :class="{ 'is-echt': s.echt, 'is-weg': i >= CAP }"
      />
    </div>
    <p class="ob-legenda">Donker: echte klant. Blauw: nepverzoek. Doorzichtig: valt weg.</p>
    <p class="ob-uitslag">
      Server: <span class="ob-groot">{{ Math.min(totaal, CAP) }}</span> van {{ CAP }} plekken.
      Echte klanten die erdoor komen: <span class="ob-groot">{{ echtDoor }}</span> van {{ ECHT }}.
    </p>
  </div>
</template>

<style>
.ob { margin-top: 4px; }
.slidev-layout p.ob-zin { font-size: var(--t-heading); font-weight: 700; margin: 0 0 16px; min-height: 70px; }
.ob-stippen { display: flex; flex-wrap: wrap; gap: 8px; width: 760px; min-height: 130px; align-content: flex-start; }
.ob-stip { width: 30px; height: 30px; border-radius: 50%; background: var(--c-sunflower); box-shadow: inset 0 0 0 3px var(--c-ink); animation: ob-in 0.3s both; }
.ob-stip.is-echt { background: var(--c-forest); box-shadow: none; }
.ob-stip.is-weg { background: transparent; box-shadow: none; border: 3px dashed var(--c-muted); box-sizing: border-box; }
.slidev-layout p.ob-uitslag { font-size: 24px; margin: 14px 0 0; }
.slidev-layout p.ob-legenda { font-size: var(--t-caption); color: var(--c-moss); margin: 6px 0 0; }
.ob-groot { font-weight: 900; font-size: 32px; color: var(--c-forest); }
@keyframes ob-in { from { transform: scale(0); } to { transform: scale(1); } }
@media (prefers-reduced-motion: reduce) { .ob-stip { animation: none; } }
@container dia (max-width: 700px) {
  .ob-stippen { width: 100%; }
}
</style>
