<script setup lang="ts">
/**
 * De route van het thema-afsluitende werk van G2: twee lessen, vijf mijlpalen, en wie elke mijlpaal aftekent.
 * Het beeld staat stil. De les van vandaag is donker, wat geweest is licht.
 *
 *   <MijlpalenG2 :nu="1" />   les G2.4 is vandaag (het practicum)
 *   <MijlpalenG2 :nu="2" />   les G2.5 is vandaag (de eindopdracht)
 *
 * Staat in G2.4 en in G2.5 (zelfde bestand): een derde les die dit nodig heeft, kan het naar addon/components verplaatsen.
 */
const props = withDefaults(defineProps<{ nu?: number }>(), { nu: 1 })
const lessen = [
  {
    code: 'G2.4', titel: 'Practicum',
    mijlpalen: ['1  De voorspelling klopt\nafgetekend door: buurtweetal', '2  De kwaliteit is gemeten\nafgetekend door: docent', '3  De meetkaart is af\nafgetekend door: buurtweetal'],
  },
  {
    code: 'G2.5', titel: 'Eindopdracht',
    mijlpalen: ['4  Het advies heeft cijfers\nafgetekend door: docent', '5  Het advies is ingeleverd\nafgetekend door: docent'],
  },
]
</script>

<template>
  <div class="ml">
    <div
      v-for="(les, i) in lessen" :key="i" class="ml-les"
      :class="{ 'is-nu': i + 1 === props.nu, 'is-geweest': i + 1 < props.nu }"
    >
      <div class="ml-kop">
        <span class="ml-nr">{{ les.code }}</span>
        <span class="ml-titel">{{ les.titel }}</span>
      </div>
      <div class="ml-lijn"><span class="ml-punt" /></div>
      <div v-for="m in les.mijlpalen" :key="m" class="ml-mijlpaal">{{ m }}</div>
    </div>
  </div>
</template>

<style>
.ml {
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 0;
  margin-top: 24px;
}
.ml-les { display: flex; flex-direction: column; padding-right: 18px; }
.ml-kop {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 12px 14px;
  border-radius: var(--r-sm);
  box-shadow: inset 0 0 0 2px var(--c-sage);
  color: var(--c-moss);
}
.ml-nr { font-size: 16px; font-weight: 700; }
.ml-titel { font-size: 24px; font-weight: 900; line-height: 1.15; }
.ml-les.is-geweest .ml-kop { background: var(--c-sage); color: var(--c-ink); box-shadow: none; }
.ml-les.is-nu .ml-kop { background: var(--c-forest); box-shadow: none; color: var(--c-cream); }
.ml-lijn { position: relative; height: 30px; border-bottom: 3px solid var(--c-sage); margin-right: -18px; }
.ml-les:last-child .ml-lijn { margin-right: 0; }
.ml-punt { position: absolute; left: 14px; bottom: -9px; width: 15px; height: 15px; border-radius: 50%; background: var(--c-sage); }
.ml-les.is-geweest .ml-punt { background: var(--c-moss); }
.ml-les.is-nu .ml-punt { background: var(--c-sunflower); box-shadow: 0 0 0 3px var(--c-forest); }
.ml-mijlpaal { margin-top: 16px; font-size: 20px; line-height: 1.3; font-weight: 700; color: var(--c-moss); white-space: pre-line; }
.ml-les.is-nu .ml-mijlpaal { color: var(--c-ink); }
</style>
