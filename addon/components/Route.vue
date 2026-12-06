<script setup lang="ts">
/**
 * De route van het practicum "een eigen programma in vier lessen" (D1.22 tot en met D1.25):
 * vier lessen op een rij, met onder elke les de mijlpalen die daar worden afgetekend.
 * De les van vandaag is donker, wat geweest is licht. Geen klikken: het beeld staat stil.
 * Gedeeld: de vier lessen gebruiken dezelfde component.
 *
 *   <Route :nu="2" />      les 2 is vandaag
 */
const props = withDefaults(defineProps<{ nu?: number }>(), { nu: 1 })
const lessen = [
  { titel: 'Ontwerpen', mijlpalen: ['1  Het ontwerp is goedgekeurd'] },
  { titel: 'De kern bouwen', mijlpalen: ['2  Het geraamte draait', '3  De kern werkt'] },
  { titel: 'Uitbreiden', mijlpalen: ['4  Eén uitbreiding werkt'] },
  { titel: 'Afronden', mijlpalen: ['5  Ingeleverd en gedemonstreerd'] },
]
</script>

<template>
  <div class="rt">
    <div
      v-for="(les, i) in lessen" :key="i" class="rt-les"
      :class="{ 'is-nu': i + 1 === props.nu, 'is-geweest': i + 1 < props.nu }"
    >
      <div class="rt-kop">
        <span class="rt-nr">Les {{ i + 1 }}</span>
        <span class="rt-titel">{{ les.titel }}</span>
      </div>
      <div class="rt-lijn"><span class="rt-punt" /></div>
      <div v-for="m in les.mijlpalen" :key="m" class="rt-mijlpaal">{{ m }}</div>
    </div>
  </div>
</template>

<style>
.rt {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0;
  margin-top: 28px;
}
.rt-les { display: flex; flex-direction: column; padding-right: 14px; }
.rt-kop {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 12px 14px;
  border-radius: var(--r-sm);
  background: transparent;
  box-shadow: inset 0 0 0 2px var(--c-sage);
  color: var(--c-moss);
  min-height: 74px;
}
.rt-nr { font-size: 16px; font-weight: 700; }
.rt-titel { font-size: 22px; font-weight: 900; line-height: 1.15; }
.rt-les.is-geweest .rt-kop { background: var(--c-sage); color: var(--c-ink); }
.rt-les.is-nu .rt-kop { background: var(--c-forest); box-shadow: none; color: var(--c-cream); }
.rt-lijn {
  position: relative;
  height: 34px;
  margin-right: -14px;
  border-bottom: 3px solid var(--c-sage);
}
.rt-les:last-child .rt-lijn { margin-right: 0; }
.rt-punt {
  position: absolute;
  left: 14px;
  bottom: -9px;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: var(--c-sage);
}
.rt-les.is-geweest .rt-punt { background: var(--c-moss); }
.rt-les.is-nu .rt-punt { background: var(--c-sunflower); box-shadow: 0 0 0 3px var(--c-forest); }
.rt-mijlpaal {
  margin-top: 18px;
  font-size: 18px;
  line-height: 1.3;
  font-weight: 700;
  color: var(--c-moss);
  white-space: pre-wrap;
}
.rt-mijlpaal + .rt-mijlpaal { margin-top: 10px; }
.rt-les.is-nu .rt-mijlpaal { color: var(--c-ink); }
</style>
