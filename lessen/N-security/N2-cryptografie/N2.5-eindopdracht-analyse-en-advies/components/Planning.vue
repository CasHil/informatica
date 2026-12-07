<script setup lang="ts">
/**
 * De planning van de eindopdracht: de lesfasen en de vier aftekenmomenten. Geen klikken: het beeld staat stil.
 *
 *   <Planning />
 */
const fasen = [
  { tijd: '0:19', naam: 'Deel 1', wat: 'Toepassing en risico’s', mijl: 'M1 afgetekend om 0:29' },
  { tijd: '0:29', naam: 'Deel 2', wat: 'Maatregelen en afweging', mijl: 'M2 afgetekend om 0:40' },
  { tijd: '0:40', naam: 'Afronden', wat: 'Controle en uitleg voorbereiden', mijl: 'M3: thuis afmaken en inleveren' },
  { tijd: 'later', naam: 'Gesprek', wat: 'Twee minuten per leerling', mijl: 'M4: uitleg' },
]
</script>

<template>
  <div class="pl">
    <div v-for="(f, i) in fasen" :key="i" class="pl-fase">
      <div class="pl-tijd">{{ f.tijd }}</div>
      <div class="pl-lijn"><span class="pl-punt" /></div>
      <strong>{{ f.naam }}</strong>
      <span>{{ f.wat }}</span>
      <em>{{ f.mijl }}</em>
    </div>
  </div>
</template>

<style>
.pl { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-top: 20px; }
.pl-fase { display: flex; flex-direction: column; gap: 6px; font-size: 22px; }
.pl-fase span { font-size: 19px; }
.pl-fase em { font-style: normal; font-weight: 700; color: var(--c-forest); font-size: 18px; }
.pl-tijd { font-size: 20px; color: var(--c-moss); font-weight: 700; min-height: 30px; }
.pl-lijn { height: 4px; background: var(--c-sage); position: relative; margin: 2px 0 8px; }
.pl-punt { position: absolute; left: 0; top: -8px; width: 20px; height: 20px; border-radius: 50%; background: var(--c-forest); }
</style>
