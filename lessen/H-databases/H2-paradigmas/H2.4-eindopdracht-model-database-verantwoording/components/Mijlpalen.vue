<script setup lang="ts">
/**
 * De mijlpalen van een practicum of eindopdracht als rij: nummer, titel, tijd en wie aftekent.
 * Het beeld staat stil. `nu` is de mijlpaal waar de klas nu aan werkt (donker); eerdere zijn licht.
 *
 *   <Mijlpalen :nu="1" :stappen="[{ titel: 'Het model', tijd: '8 min', tekent: 'docent' }, ...]" />
 *
 * Staat ook in H2.4 (zelfde onderdeel, andere stappen): kandidaat voor addon/.
 */
interface Stap { titel: string; tijd: string; tekent: string }
withDefaults(defineProps<{ stappen: Stap[]; nu?: number }>(), { nu: 0 })
</script>

<template>
  <div class="mp" :style="{ gridTemplateColumns: `repeat(${stappen.length}, minmax(0, 1fr))` }">
    <div v-for="(s, i) in stappen" :key="i" class="mp-stap" :class="{ 'is-nu': i + 1 === nu, 'is-geweest': i + 1 < nu }">
      <div class="mp-nr">Mijlpaal {{ i + 1 }}</div>
      <div class="mp-lijn"><span class="mp-punt" /></div>
      <div class="mp-titel">{{ s.titel }}</div>
      <div class="mp-info">{{ s.tijd }}</div>
      <div class="mp-info">Tekent af: {{ s.tekent }}</div>
    </div>
  </div>
</template>

<style>
.mp { display: grid; gap: 0; margin-top: 30px; }
.mp-stap { padding-right: 18px; color: var(--c-moss); }
.mp-stap.is-nu { color: var(--c-forest); }
.mp-nr { font-size: 20px; font-weight: 700; }
.mp-lijn { position: relative; height: 4px; background: var(--c-sage); margin: 12px 0 16px; }
.mp-punt { position: absolute; left: 0; top: -8px; width: 20px; height: 20px; border-radius: 50%; background: var(--c-sage); }
.mp-stap.is-geweest .mp-lijn, .mp-stap.is-geweest .mp-punt { background: var(--c-moss); }
.mp-stap.is-nu .mp-lijn { background: var(--c-forest); }
.mp-stap.is-nu .mp-punt { background: var(--c-sunflower); box-shadow: 0 0 0 3px var(--c-forest); }
.mp-titel { font-size: 26px; font-weight: 700; line-height: 1.15; margin-bottom: 8px; }
.mp-info { font-size: 20px; line-height: 1.3; }
</style>
