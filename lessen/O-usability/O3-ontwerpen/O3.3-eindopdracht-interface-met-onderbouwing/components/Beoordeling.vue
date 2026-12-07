<script setup lang="ts">
/**
 * De acht onderdelen van de eindopdracht met hun weging: eerst wat het tweetal samen doet (50),
 * dan wat je alleen doet (50). Het beeld hangt alleen af van het kliknummer (zet `clicks:` op 1).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, Math.min(1, $clicks.value ?? 0)))
const samen = [
  { n: 'Opdracht en ontwerp', w: 15 },
  { n: 'Prototype', w: 10 },
  { n: 'Testopzet en waarnemen', w: 10 },
  { n: 'Verbeterlijst', w: 15 },
]
const alleen = [
  { n: 'Onderbouwing van keuzes', w: 25 },
  { n: 'Terugblik', w: 10 },
  { n: 'Uitleg in gesprek', w: 10 },
  { n: 'Proces en logboek', w: 5 },
]
</script>

<template>
  <div class="bo">
    <div class="bo-kolom">
      <h3>Samen: 50</h3>
      <div v-for="r in samen" :key="r.n" class="bo-rij"><span>{{ r.n }}</span><i :style="{ width: r.w * 7 + 'px' }" /><b>{{ r.w }}</b></div>
    </div>
    <div class="bo-kolom" :class="{ 'is-aan': klik >= 1 }">
      <h3>Alleen: 50</h3>
      <div v-for="r in alleen" :key="r.n" class="bo-rij is-alleen"><span>{{ r.n }}</span><i :style="{ width: r.w * 7 + 'px' }" /><b>{{ r.w }}</b></div>
    </div>
  </div>
</template>

<style>
.bo { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; margin-top: 10px; }
.bo-kolom h3 { font-size: 24px; margin: 0 0 12px; color: var(--c-forest); }
.bo-kolom:nth-child(2) { opacity: 0; transition: opacity 0.4s; }
.bo-kolom:nth-child(2).is-aan { opacity: 1; }
.bo-rij { display: grid; grid-template-columns: 1fr; align-items: center; margin-bottom: 8px; font-size: 20px; line-height: 1.15; position: relative; padding-bottom: 22px; }
.bo-rij i { display: block; height: 14px; background: var(--c-forest); border-radius: 3px; position: absolute; left: 0; bottom: 0; }
.bo-rij.is-alleen i { background: var(--c-sunflower); }
.bo-rij b { position: absolute; right: 0; top: 0; color: var(--c-forest); font-size: 24px; }
@media (prefers-reduced-motion: reduce) { .bo-kolom:nth-child(2) { transition: none; } }
</style>
