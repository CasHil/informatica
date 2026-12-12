<script setup lang="ts">
/**
 * Klachten van gebruikers sorteren onder de drie gebruikersvragen. Elke klacht heeft twee
 * klikken: eerst verschijnt de klacht in het midden (de klas beslist), dan gaat hij naar zijn
 * kolom. `van` en `tot` kiezen welke klachten op deze slide aan de beurt komen; klachten voor
 * `van` staan al op hun plek. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks:` op de slide gelijk aan 2 * (tot - van).
 *
 *   <Sorteer :van="0" :tot="2" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ van?: number; tot?: number }>(), { van: 0, tot: 6 })

const vragen = ['Wat kan ik hier doen?', 'Wat gebeurt er nu?', 'Wat als ik iets fout doe?']
// kolom: 0, 1 of 2
const klachten: { tekst: string; kolom: number }[] = [
  { tekst: 'Het handvat zegt: trekken. Het moet duwen.', kolom: 0 },
  { tekst: 'Na Verzenden gebeurt drie seconden niets.', kolom: 1 },
  { tekst: 'Wissen wist alles. Terug kan niet.', kolom: 2 },
  { tekst: 'Je ziet niet welk pictogram wat doet.', kolom: 0 },
  { tekst: 'De prullenbak verwijdert niets, hij archiveert.', kolom: 1 },
  { tekst: 'Je kunt een datum typen die niet kan.', kolom: 2 },
]

const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))
const nu = computed(() => {
  const i = Math.floor(klik.value / 2) + props.van
  return i < props.tot && klik.value % 2 === 1 ? i : -1
})
const geplaatst = (k: number) => {
  const idx = klachten.map((c, i) => i).filter((i) => {
    if (i < props.van) return true
    const stap = i - props.van
    return stap < props.tot - props.van && klik.value >= 2 * stap + 2
  })
  return idx.filter((i) => klachten[i].kolom === k)
}
</script>

<template>
  <div class="so">
    <div class="so-kolommen">
      <div v-for="(v, k) in vragen" :key="k" class="so-kolom">
        <p class="so-vraag">{{ k + 1 }}. {{ v }}</p>
        <p v-for="i in geplaatst(k)" :key="i" class="so-klacht" :class="{ 'is-nieuw': klik % 2 === 0 && klik > 0 && i === Math.floor((klik - 2) / 2) + props.van }">{{ klachten[i].tekst }}</p>
      </div>
    </div>
    <p v-if="nu >= 0" class="so-nu">{{ klachten[nu].tekst }}</p>
  </div>
</template>

<style>
.so { position: relative; }
.so-kolommen { display: grid; grid-template-columns: repeat(3, 1fr); gap: 36px; }
.slidev-layout p.so-vraag { font-size: 26px; font-weight: 900; color: var(--c-forest); margin: 0 0 10px; padding-bottom: 6px; border-bottom: 2px solid var(--c-forest); }
.slidev-layout p.so-klacht { font-size: 22px; line-height: 1.25; margin: 0 0 10px; animation: so-in 0.4s ease both; }
.slidev-layout p.so-klacht.is-nieuw { background: var(--c-sunflower); border-radius: var(--r-sm); padding: 2px 6px; }
.slidev-layout p.so-nu {
  position: absolute; left: 0; top: 170px; width: 640px;
  font-size: 34px; font-weight: 900; background: var(--c-sunflower); color: var(--c-ink);
  border-radius: var(--r-sm); padding: 14px 20px;
}
@keyframes so-in { from { opacity: 0; transform: translateY(-14px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .slidev-layout p.so-klacht { animation: none; } }
@container dia (max-width: 700px) {
  .so-kolommen { gap: 12px; }
  .slidev-layout p.so-vraag { font-size: 20px; }
  .slidev-layout p.so-klacht { font-size: 19px; }
  .slidev-layout p.so-nu { width: auto; right: 0; font-size: 26px; padding: 12px 16px; }
}
</style>
