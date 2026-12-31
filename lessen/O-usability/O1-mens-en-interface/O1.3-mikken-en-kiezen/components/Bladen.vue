<script setup lang="ts">
/**
 * De vier tikborden van de ontdekking, op schaal (statisch). Bord 1: breed en dichtbij,
 * bord 2: smal en dichtbij, bord 3: breed en ver, bord 4: smal en ver.
 * Afmetingen in mm, hetzelfde als op het blad tikbladen.svg.
 */
const borden = [
  { nr: 1, w: 30, d: 60 },
  { nr: 2, w: 5, d: 60 },
  { nr: 3, w: 30, d: 180 },
  { nr: 4, w: 5, d: 180 },
]
const schaal = 2.5 // pixels per mm
const midden = 400
</script>

<template>
  <div class="bladen">
    <div v-for="b in borden" :key="b.nr" class="blad">
      <span class="blad-nr">{{ b.nr }}</span>
      <div class="blad-baan">
        <span class="blad-vlak" :style="{ left: midden - (b.d / 2) * schaal - (b.w / 2) * schaal + 'px', width: b.w * schaal + 'px' }" />
        <span class="blad-vlak" :style="{ left: midden + (b.d / 2) * schaal - (b.w / 2) * schaal + 'px', width: b.w * schaal + 'px' }" />
      </div>
    </div>
  </div>
</template>

<style>
.bladen { display: flex; flex-direction: column; gap: 12px; }
.blad { display: flex; align-items: center; gap: 14px; }
.blad-nr { font-size: 28px; font-weight: 800; width: 28px; color: var(--c-forest); }
.blad-baan { position: relative; width: 800px; height: 52px; background: var(--c-track); border-radius: var(--r-sm); }
.blad-vlak { position: absolute; top: 0; height: 52px; background: var(--c-forest); }
</style>
