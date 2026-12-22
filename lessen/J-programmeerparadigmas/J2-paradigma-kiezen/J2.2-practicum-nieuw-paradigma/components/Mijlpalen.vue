<script setup lang="ts">
/**
 * De vier mijlpalen van het practicum J2.2 op een rij, met de tijd waarop ik ze aftekenen kan.
 * `nu` kleurt de mijlpaal waar de klas aan werkt. Geen klikken: het beeld staat stil.
 *
 *   <Mijlpalen :nu="1" />
 */
const props = withDefaults(defineProps<{ nu?: number }>(), { nu: 1 })
const stappen = [
  { titel: 'Route en vangnet', wat: 'Je hebt een route gekozen. De uitvoer van het oude programma komt overeen met het vangnet.', tijd: '0:20' },
  { titel: 'Eerste stuk omgezet', wat: 'Eén stuk werkt in het nieuwe paradigma. De uitvoer klopt nog.', tijd: '0:30 tot 0:36' },
  { titel: 'De uitvoer is gelijk', wat: 'Havo: namen_voldoende en beste zijn omgezet. Vwo: ook rapport. De uitvoer is gelijk.', tijd: '0:46' },
  { titel: 'De vergelijking', wat: 'Vier zinnen: wat is beter of slechter, en waarom.', tijd: 'huiswerk' },
]
</script>

<template>
  <div class="mp">
    <div v-for="(s, i) in stappen" :key="i" class="mp-stap" :class="{ 'is-nu': i + 1 === props.nu }">
      <span class="mp-nr">{{ i + 1 }}</span>
      <h3>{{ s.titel }}</h3>
      <p>{{ s.wat }}</p>
      <span class="mp-tijd">{{ s.tijd }}</span>
    </div>
  </div>
</template>

<style>
.mp { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-top: 8px; }
.mp-stap {
  position: relative; padding: 14px 14px 36px; min-height: 250px;
  border-radius: var(--r-sm); background: var(--c-sage); color: var(--c-ink);
}
.mp-stap.is-nu { background: var(--c-forest); color: var(--c-cream); }
.mp-nr {
  display: inline-flex; align-items: center; justify-content: center;
  width: 38px; height: 38px; border-radius: 50%; font-weight: 900; font-size: 22px;
  background: var(--c-sunflower); color: var(--c-ink);
}
.mp-stap h3 { font-size: 22px; line-height: 1.15; margin: 10px 0 6px; }
.slidev-layout .mp-stap p { font-size: 18px; line-height: 1.3; margin: 0; }
.mp-tijd { position: absolute; left: 14px; bottom: 10px; font-size: 16px; font-weight: 700; color: var(--c-moss); }
.mp-stap.is-nu .mp-tijd { color: var(--c-sunflower); }
</style>
