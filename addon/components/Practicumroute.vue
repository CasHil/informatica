<script setup lang="ts">
/**
 * De route van het practicum van keuzethema M (M2.4 tot en met M2.6): drie lessen met
 * onder elke les de mijlpalen die daar worden afgetekend. De les van vandaag is donker.
 * Geen klikken: het beeld staat stil. Dezelfde onderdelen staan in de mappen van M2.4, M2.5 en M2.6.
 *
 *   <Practicumroute :nu="1" />      les 1 is vandaag
 */
const props = withDefaults(defineProps<{ nu?: number }>(), { nu: 1 })
const lessen = [
  { titel: 'Modelleren en bouwen', mijlpalen: ['1  Het model is goedgekeurd', '2  De opstelling meet goed'] },
  { titel: 'Programmeren en testen', mijlpalen: ['3  De besturing draait', '4  De proefronde is getest'] },
  { titel: 'Afronden en laten zien', mijlpalen: ['5  De toets is gedaan', '6  Ingeleverd en gedemonstreerd'] },
]
</script>

<template>
  <div class="pr">
    <div
      v-for="(les, i) in lessen" :key="i" class="pr-les"
      :class="{ 'is-nu': i + 1 === props.nu, 'is-geweest': i + 1 < props.nu }"
    >
      <div class="pr-kop">
        <span class="pr-nr">Les {{ i + 1 }}</span>
        <span class="pr-titel">{{ les.titel }}</span>
      </div>
      <div class="pr-lijn"><span class="pr-punt" /></div>
      <div v-for="m in les.mijlpalen" :key="m" class="pr-mijlpaal">{{ m }}</div>
    </div>
  </div>
</template>

<style>
.pr { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0; margin-top: 28px; }
.pr-les { display: flex; flex-direction: column; padding-right: 18px; }
.pr-kop { display: flex; flex-direction: column; margin-bottom: 14px; }
.pr-nr { font-size: 18px; font-weight: 700; color: var(--c-moss); }
.pr-titel { font-size: 24px; font-weight: 900; color: var(--c-muted); line-height: 1.15; font-style: italic; }
.pr-les.is-nu .pr-titel { color: var(--c-forest); }
.pr-les.is-geweest .pr-titel { color: var(--c-moss); }
.pr-lijn { position: relative; height: 3px; background: var(--c-sage); margin-bottom: 16px; }
.pr-punt { position: absolute; left: 0; top: -8px; width: 19px; height: 19px; border-radius: 50%; background: var(--c-sage); }
.pr-les.is-nu .pr-punt { background: var(--c-sunflower); }
.pr-les.is-geweest .pr-punt { background: var(--c-forest); }
.pr-mijlpaal { font-size: 21px; font-weight: 300; line-height: 1.25; margin-bottom: 8px; color: var(--c-moss); }
.pr-les.is-nu .pr-mijlpaal { color: var(--c-ink); font-weight: 700; }
</style>
