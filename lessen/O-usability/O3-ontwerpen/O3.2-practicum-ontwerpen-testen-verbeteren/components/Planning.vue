<script setup lang="ts">
/**
 * De planning van het practicum: de blokken van de les op een tijdlijn met vier mijlpalen.
 * Geen klikken: het beeld staat stil. Prop `nu` (0 = geen) licht één blok op.
 *
 *   <Planning :nu="2" />
 */
const props = withDefaults(defineProps<{ nu?: number }>(), { nu: 0 })
const blokken = [
  { naam: 'Ontwerp v1', min: 11, tot: '0:23' },
  { naam: 'Testen', min: 10, tot: '0:34' },
  { naam: 'Ordenen', min: 4, tot: '0:39' },
  { naam: 'Verbeteren', min: 7, tot: '0:46' },
  { naam: 'Afsluiten', min: 4, tot: '0:50' },
]
const mijlpalen = [
  { nr: 1, blok: 0, plek: 1, tekst: 'Ontwerp v1 klaar', wie: 'ik kijk mee' },
  { nr: 2, blok: 1, plek: 1, tekst: 'Twee tests gedaan', wie: 'testers tekenen' },
  { nr: 3, blok: 3, plek: 0.71, tekst: 'Verbeterlijst', wie: 'ik, met een vraag' },
  { nr: 4, blok: 3, plek: 1, tekst: 'Versie 2 in het dossier', wie: 'ik, volgende les' },
]
</script>

<template>
  <div class="pl">
    <div class="pl-balk">
      <div v-for="(b, i) in blokken" :key="i" class="pl-blok" :class="{ 'is-nu': props.nu === i + 1 }" :style="{ flexGrow: b.min }">
        <b>{{ b.naam }}</b><span>{{ b.min }} min, tot {{ b.tot }}</span>
        <i v-for="m in mijlpalen.filter((x) => x.blok === i)" :key="m.nr" class="pl-punt" :style="{ left: `calc(${m.plek * 100}% - 14px)` }">{{ m.nr }}</i>
      </div>
    </div>
    <div class="pl-lijst">
      <div v-for="m in mijlpalen" :key="m.nr" class="pl-m"><i>{{ m.nr }}</i><b>{{ m.tekst }}</b><span>{{ m.wie }}</span></div>
    </div>
  </div>
</template>

<style>
.pl { margin-top: 10px; }
.pl-balk { display: flex; gap: 4px; width: 846px; }
.pl-blok { position: relative; flex-basis: 0; min-width: 0; background: #F3EDDD; border-radius: var(--r-sm); padding: 12px 8px 22px; font-size: 15px; line-height: 1.2; display: flex; flex-direction: column; gap: 4px; }
.pl-blok b { color: var(--c-forest); font-size: 17px; }
.pl-blok.is-nu { background: var(--c-sunflower); }
.pl-punt { position: absolute; bottom: -16px; z-index: 2; width: 28px; height: 28px; border-radius: 50%; background: var(--c-forest); color: var(--c-cream); font-style: normal; font-weight: 900; font-size: 16px; display: flex; align-items: center; justify-content: center; border: 3px solid var(--c-cream); }
.pl-lijst { margin-top: 50px; display: flex; flex-direction: column; gap: 10px; }
.pl-m { display: grid; grid-template-columns: 36px 330px 1fr; align-items: center; font-size: 22px; }
.pl-m i { width: 28px; height: 28px; border-radius: 50%; background: var(--c-forest); color: var(--c-cream); font-style: normal; font-weight: 900; font-size: 16px; display: flex; align-items: center; justify-content: center; }
.pl-m span { color: var(--c-moss); }
</style>
