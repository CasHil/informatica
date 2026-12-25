<script setup lang="ts">
/**
 * Welke hefbomen gebruikt elk bericht? Eén kolom per klik (haast, autoriteit,
 * angst, beloning, vertrouwdheid). Een gevulde stip is een nep-bericht, een
 * lege ring een echt bericht dat toch even druk zet. Klik 6 toont de les eruit.
 * Zet `clicks: 6`. De gegevens komen uit berichten.ts (bericht 1 tot en met 6).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { berichten, hefbomen } from './berichten'
import { vind } from '../../../../../addon/gedeeld/vind'

const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)
const rijen = computed(() => berichten.filter(b => b.nr <= 6))
function heeft(nr: number, h: string) {
  const b = vind(berichten, x => x.nr === nr)
  const alle = [b.kop, ...b.regels.flatMap(r => r.delen)]
  return alle.some(d => d?.hefboom === h)
}
</script>

<template>
  <div class="hm">
    <div class="hm-rij hm-kop">
      <span />
      <span v-for="(h, c) in hefbomen" :key="h" class="hm-kolom" :class="{ 'is-uit': klik < c + 1 }">{{ h }}</span>
    </div>
    <div v-for="b in rijen" :key="b.nr" class="hm-rij">
      <span class="hm-naam">{{ b.nr }}. {{ b.kort }} <em :class="b.echt ? 'is-echt' : 'is-nep'">{{ b.echt ? 'echt' : 'nep' }}</em></span>
      <span v-for="(h, c) in hefbomen" :key="h" class="hm-cel">
        <i v-if="heeft(b.nr, h)" class="hm-stip" :class="[b.echt ? 'is-ring' : 'is-vol', { 'is-uit': klik < c + 1 }]" />
      </span>
    </div>
    <p class="hm-les" :class="{ 'is-uit': klik < 6 }">Ook een echt bericht kan druk zetten. Druk is een alarm, geen bewijs.</p>
  </div>
</template>

<style>
.hm { margin-top: 8px; }
.hm-rij {
  display: grid;
  grid-template-columns: 300px repeat(5, 1fr);
  align-items: center;
  height: 44px;
  border-bottom: 1px solid var(--c-sage);
}
.hm-kop { height: 40px; border-bottom: 2px solid var(--c-forest); }
.hm-kolom { font-weight: 700; color: var(--c-forest); font-size: 18px; transition: opacity 0.3s; }
.hm-kolom.is-uit { opacity: 0; }
.hm-naam { font-size: 22px; }
.hm-naam em { font-style: normal; font-size: 18px; margin-left: 6px; color: var(--c-moss); }
.hm-naam em.is-nep { font-weight: 700; color: var(--c-forest); }
.hm-cel { display: flex; align-items: center; }
.hm-stip {
  display: block;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  transition: opacity 0.3s, transform 0.3s;
}
.hm-stip.is-vol { background: var(--c-forest); }
.hm-stip.is-ring { box-shadow: inset 0 0 0 4px var(--c-moss); }
.hm-stip.is-uit { opacity: 0; transform: scale(0.3); }
.slidev-layout p.hm-les {
  font-size: 24px;
  font-weight: 700;
  color: var(--c-forest);
  margin: 14px 0 0;
  max-width: none;
  transition: opacity 0.3s;
}
.slidev-layout p.hm-les.is-uit { opacity: 0; }
@media (prefers-reduced-motion: reduce) {
  .hm-stip, .hm-kolom, .hm-les { transition: none; }
}
@container dia (max-width: 700px) {
  .hm-rij { grid-template-columns: 1fr repeat(5, 46px); height: auto; min-height: 54px; }
  .hm-kop { height: auto; align-items: end; }
  .hm-kolom { writing-mode: vertical-rl; transform: rotate(180deg); justify-self: center; padding: 4px 0; }
  .hm-naam { font-size: 18px; line-height: 1.15; padding: 4px 0; }
  .hm-naam em { font-size: 16px; }
  .hm-cel { justify-content: center; }
  .slidev-layout p.hm-les { font-size: 20px; }
}
</style>
