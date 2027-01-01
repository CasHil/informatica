<script setup lang="ts">
/**
 * De route van de eindopdracht van thema R (R2.5 en R2.6): vier blokken op een rij, met onder elk blok
 * de mijlpalen die daar worden afgetekend. Het blok van vandaag is donker, wat geweest is licht.
 * Geen klikken: het beeld staat stil. Dezelfde component staat in de mappen van R2.5 en R2.6.
 *
 *   <Eindroute :nu="1" />      het eerste blok (R2.5) is vandaag
 */
const props = withDefaults(defineProps<{ nu?: number }>(), { nu: 1 })
const blokken = [
  { kop: 'R2.5', titel: 'Model ontwerpen en bouwen', mijlpalen: ['1  De modelkaart is goedgekeurd'] },
  { kop: 'Thuis', titel: 'Het model draait', mijlpalen: ['2  Het draait en klopt met het controlefeit'] },
  { kop: 'R2.6', titel: 'Onderzoeken', mijlpalen: ['3  Vraag en proefplan zijn goedgekeurd', '4  Proeven en conclusie staan er'] },
  { kop: 'Daarna', titel: 'Inleveren en gesprek', mijlpalen: ['5  Verslag ingeleverd, gesprek gehad'] },
]
</script>

<template>
  <div class="er">
    <div
      v-for="(b, i) in blokken" :key="i" class="er-blok"
      :class="{ 'is-nu': i + 1 === props.nu, 'is-geweest': i + 1 < props.nu }"
    >
      <div class="er-kop">
        <span class="er-nr">{{ b.kop }}</span>
        <span class="er-titel">{{ b.titel }}</span>
      </div>
      <div class="er-lijn"><span class="er-punt" /></div>
      <div v-for="m in b.mijlpalen" :key="m" class="er-mijlpaal">{{ m }}</div>
    </div>
  </div>
</template>

<style>
.er {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0;
  margin-top: 28px;
}
.er-blok { padding-right: 18px; color: var(--c-muted); }
.er-blok.is-nu, .er-blok.is-geweest { color: var(--c-ink); }
.er-blok .er-nr { color: var(--c-muted); }
.er-blok.is-nu .er-nr, .er-blok.is-geweest .er-nr { color: var(--c-moss); }
.er-kop { display: flex; flex-direction: column; gap: 2px; min-height: 84px; }
.er-nr { font-size: 20px; font-weight: 800; color: var(--c-moss); }
.er-titel { font-size: 23px; font-weight: 800; line-height: 1.15; }
.er-lijn { position: relative; height: 3px; background: repeating-linear-gradient(90deg, var(--c-muted) 0 10px, transparent 10px 16px); margin: 14px 0 16px; }
.er-punt { position: absolute; left: 0; top: -8px; width: 19px; height: 19px; border-radius: 50%; background: var(--c-cream); border: 3px solid var(--c-muted); box-sizing: border-box; }
.er-blok.is-geweest .er-lijn { background: var(--c-moss); }
.er-blok.is-geweest .er-punt { background: var(--c-moss); border-color: var(--c-moss); }
.er-blok.is-nu .er-lijn { background: var(--c-forest); }
.er-blok.is-nu .er-punt { background: var(--c-sunflower); border-color: var(--c-forest); box-shadow: 0 0 0 3px var(--c-forest); }
.er-mijlpaal { font-size: 20px; line-height: 1.25; margin-bottom: 8px; }
.er-blok.is-nu .er-mijlpaal { font-weight: 700; }
</style>
