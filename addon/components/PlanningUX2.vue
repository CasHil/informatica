<script setup lang="ts">
/**
 * De route van de eindopdracht van thema UX in vier lessen (UX2.2 tot en met UX2.5):
 * vier lessen op een rij, met onder elke les de mijlpalen die daar worden afgetekend.
 * De les van vandaag is donker, wat geweest is licht. Geen klikken: het beeld staat stil.
 * Dezelfde component staat in de map components van alle vier de lessen
 * (kopie van addon/components/Route.vue met andere teksten; zie het lesplan van UX2.5).
 *
 *   <PlanningUX2 :nu="2" />      les 2 (UX2.3) is vandaag
 */
const props = withDefaults(defineProps<{ nu?: number }>(), { nu: 1 })
const lessen = [
  { code: 'UX2.2', titel: 'De reis', mijlpalen: ['1  Reis met dalpunt en ontwerpidee'] },
  { code: 'UX2.3', titel: 'Klikbaar prototype', mijlpalen: ['2  Schermenlijst klopt'] },
  { code: 'UX2.4', titel: 'Bouwen en bijsturen', mijlpalen: ['3  Versie 1 loopt', '4  Test gedaan', '5  Versie 2 klaar'] },
  { code: 'UX2.5', titel: 'Eindopdracht', mijlpalen: ['6  Verantwoording ingeleverd'] },
]
</script>

<template>
  <div class="pl">
    <div
      v-for="(les, i) in lessen" :key="i" class="pl-les"
      :class="{ 'is-nu': i + 1 === props.nu, 'is-geweest': i + 1 < props.nu }"
    >
      <div class="pl-kop">
        <span class="pl-nr">{{ les.code }}</span>
        <span class="pl-titel">{{ les.titel }}</span>
      </div>
      <div class="pl-lijn"><span class="pl-punt" /></div>
      <div v-for="m in les.mijlpalen" :key="m" class="pl-mijlpaal">{{ m }}</div>
    </div>
  </div>
</template>

<style>
.pl {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0;
  margin-top: 28px;
}
.pl-les { display: flex; flex-direction: column; padding-right: 14px; }
.pl-kop {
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
.pl-nr { font-size: 16px; font-weight: 700; }
.pl-titel { font-size: 22px; font-weight: 900; line-height: 1.15; }
.pl-les.is-geweest .pl-kop { background: var(--c-sage); color: var(--c-ink); }
.pl-les.is-nu .pl-kop { background: var(--c-forest); box-shadow: none; color: var(--c-cream); }
.pl-lijn {
  position: relative;
  height: 34px;
  margin-right: -14px;
  border-bottom: 3px solid var(--c-sage);
}
.pl-les:last-child .pl-lijn { margin-right: 0; }
.pl-punt {
  position: absolute;
  left: 14px;
  bottom: -9px;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: var(--c-sage);
}
.pl-les.is-geweest .pl-punt { background: var(--c-moss); }
.pl-les.is-nu .pl-punt { background: var(--c-sunflower); box-shadow: 0 0 0 3px var(--c-forest); }
.pl-mijlpaal {
  margin-top: 18px;
  font-size: 18px;
  line-height: 1.3;
  font-weight: 700;
  color: var(--c-moss);
  white-space: pre-wrap;
}
.pl-mijlpaal + .pl-mijlpaal { margin-top: 10px; }
.pl-les.is-nu .pl-mijlpaal { color: var(--c-ink); }
</style>
