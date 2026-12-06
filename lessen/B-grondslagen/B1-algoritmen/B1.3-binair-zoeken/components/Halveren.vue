<script setup lang="ts">
/**
 * Waarom binair zoeken zo weinig stappen kost: elke stap halveert wat overblijft.
 * Kies een lengte; elke balk is wat er nog over is op het moment dat je in het
 * midden kijkt. Het aantal balken is het aantal vergelijkingen in het ergste geval.
 */
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{
  keuzes?: { n: number; naam: string }[]
  start?: number
}>(), {
  keuzes: () => [
    { n: 16, naam: '16' },
    { n: 1000, naam: '1000' },
    { n: 1_000_000, naam: '1 miljoen' },
    { n: 8_000_000_000, naam: '8 miljard' },
  ],
  start: 0,
})

const gekozen = ref(props.start)
const n = computed(() => props.keuzes[gekozen.value].n)
const ronde = ref(0)

const rijen = computed(() => {
  const uit: number[] = [n.value]
  let rest = n.value
  while (rest > 1) {
    rest = Math.floor(rest / 2)
    uit.push(rest)
  }
  return uit
})
const stappen = computed(() => rijen.value.length)
const getal = new Intl.NumberFormat('nl-NL')

function kies(i: number) {
  gekozen.value = i
  ronde.value++
}
</script>

<template>
  <div class="halveer">
    <div class="halveer-links">
      <div class="halveer-knoppen">
        <button
          v-for="(k, i) in keuzes"
          :key="k.n"
          class="les-knop"
          :class="{ 'is-stil': i !== gekozen }"
          @click.stop="kies(i)"
        >
          {{ k.naam }}
        </button>
      </div>
      <p class="halveer-getal">{{ stappen }}</p>
      <p class="halveer-label">vergelijkingen in het ergste geval</p>
      <p class="les-bijschrift">Lineair zoeken: tot {{ getal.format(n) }} vergelijkingen</p>
    </div>
    <div :key="ronde" class="halveer-balken" :style="{ '--rijen': rijen.length }">
      <div
        v-for="(r, i) in rijen"
        :key="i"
        class="halveer-balk"
        :style="{ width: `max(3px, ${(r / n) * 100}%)`, animationDelay: `${i * 70}ms` }"
      />
    </div>
  </div>
</template>

<style>
.halveer {
  display: grid;
  grid-template-columns: 360px 1fr;
  gap: var(--s-gap);
  align-items: start;
  margin-top: 4px;
}
.halveer-knoppen { display: flex; gap: 6px; }
.halveer-knoppen .les-knop { padding: 6px 10px; white-space: nowrap; }
.slidev-layout p.halveer-getal {
  font-size: 150px;
  font-weight: 900;
  line-height: 0.9;
  color: var(--c-forest);
  margin: 26px 0 0;
  font-variant-numeric: tabular-nums;
}
.slidev-layout p.halveer-label {
  font-size: var(--t-heading);
  font-weight: 700;
  line-height: 1.2;
  margin: 8px 0 0;
}
.halveer-balken {
  height: 350px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.halveer-balk {
  flex: 1 1 0;
  max-height: 34px;
  min-height: 3px;
  background: var(--c-forest);
  border-radius: 3px;
  transform-origin: left center;
  animation: halveer-in 0.35s cubic-bezier(0.33, 1, 0.68, 1) both;
}
.halveer-balk:first-child { background: var(--c-moss); }
@keyframes halveer-in {
  from { transform: scaleX(0); opacity: 0; }
  to { transform: scaleX(1); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .halveer-balk { animation: none; }
}
</style>
