<script setup lang="ts">
/**
 * De planning van de eindopdracht: de lesfasen en de vier aftekenmomenten.
 * Geen klikken: het beeld staat stil.
 *
 *   <Verloop />
 */
const fasen = [
  { tijd: '0:18', naam: 'Deel 1', wat: 'Ontwerp en dreigingen', mijl: 'M1 afgetekend om 0:28' },
  { tijd: '0:28', naam: 'Deel 2', wat: 'Maatregelen en restrisico', mijl: 'M2 afgetekend om 0:40' },
  { tijd: '0:40', naam: 'Afronden', wat: 'Controle en uitleg voorbereiden', mijl: 'M3: thuis afmaken en inleveren' },
  { tijd: 'volgende les of later', naam: 'Gesprek', wat: 'Twee minuten per leerling', mijl: 'M4: uitleg' },
]
</script>

<template>
  <div class="vl">
    <div v-for="(f, i) in fasen" :key="i" class="vl-fase">
      <div class="vl-tijd">{{ f.tijd }}</div>
      <div class="vl-lijn"><span class="vl-punt" /></div>
      <strong>{{ f.naam }}</strong>
      <span>{{ f.wat }}</span>
      <em>{{ f.mijl }}</em>
    </div>
  </div>
</template>

<style>
.vl { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-top: 20px; }
.vl-fase { display: flex; flex-direction: column; gap: 6px; font-size: 22px; }
.vl-fase span { font-size: 19px; }
.vl-fase em { font-style: normal; font-weight: 700; color: var(--c-forest); font-size: 18px; }
.vl-tijd { font-size: 20px; color: var(--c-moss); font-weight: 700; min-height: 54px; }
.vl-lijn { height: 4px; background: var(--c-sage); position: relative; margin: 2px 0 8px; }
.vl-punt { position: absolute; left: 0; top: -8px; width: 20px; height: 20px; border-radius: 50%; background: var(--c-forest); }
</style>
