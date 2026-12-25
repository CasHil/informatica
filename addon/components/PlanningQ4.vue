<script setup lang="ts">
/**
 * De route van de eindopdracht van thema Q in twee lessen met huiswerk ertussen (Q4.1, thuis, Q4.2):
 * drie stappen op een rij, met onder elke stap de mijlpalen die daar worden afgetekend.
 * De stap van vandaag is donker, wat geweest is licht. Geen klikken: het beeld staat stil.
 * Dezelfde component staat in de map components van Q4.1 en Q4.2 (kopie, andere stand van `nu`).
 *
 *   <PlanningQ4 :nu="1" />      stap 1 (Q4.1) is vandaag
 */
const props = withDefaults(defineProps<{ nu?: number }>(), { nu: 1 })
const stappen = [
  { code: 'Q4.1', titel: 'Stelling kiezen', mijlpalen: ['1  Stelling, invalshoeken en kernvraag'] },
  { code: 'Thuis', titel: 'Feiten zoeken', mijlpalen: ['2  Een feit met bron en jaar per invalshoek'] },
  { code: 'Q4.2', titel: 'Standpunt schrijven', mijlpalen: ['3  Eerste versie klaar', '4  Ingeleverd met logboek'] },
]
</script>

<template>
  <div class="pq">
    <div
      v-for="(stap, i) in stappen" :key="i" class="pq-stap"
      :class="{ 'is-nu': i + 1 === props.nu, 'is-geweest': i + 1 < props.nu }"
    >
      <div class="pq-kop">
        <span class="pq-nr">{{ stap.code }}</span>
        <span class="pq-titel">{{ stap.titel }}</span>
      </div>
      <div class="pq-lijn"><span class="pq-punt" /></div>
      <div v-for="m in stap.mijlpalen" :key="m" class="pq-mijlpaal">{{ m }}</div>
    </div>
  </div>
</template>

<style>
.pq { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0; margin-top: 28px; }
.pq-stap { display: flex; flex-direction: column; padding-right: 14px; }
.pq-kop { display: flex; flex-direction: column; gap: 2px; padding: 12px 14px; border-radius: var(--r-sm); background: transparent; box-shadow: inset 0 0 0 2px var(--c-sage); color: var(--c-moss); min-height: 74px; }
.pq-nr { font-size: 16px; font-weight: 700; }
.pq-titel { font-size: 24px; font-weight: 900; line-height: 1.15; }
.pq-stap.is-geweest .pq-kop { background: var(--c-sage); color: var(--c-ink); }
.pq-stap.is-nu .pq-kop { background: var(--c-forest); box-shadow: none; color: var(--c-cream); }
.pq-lijn { position: relative; height: 34px; margin-right: -14px; border-bottom: 3px solid var(--c-sage); }
.pq-stap:last-child .pq-lijn { margin-right: 0; }
.pq-punt { position: absolute; left: 14px; bottom: -9px; width: 15px; height: 15px; border-radius: 50%; background: var(--c-sage); }
.pq-stap.is-geweest .pq-punt { background: var(--c-moss); }
.pq-stap.is-nu .pq-punt { background: var(--c-sunflower); box-shadow: 0 0 0 3px var(--c-forest); }
.pq-mijlpaal { margin-top: 18px; font-size: 20px; line-height: 1.3; }
</style>
