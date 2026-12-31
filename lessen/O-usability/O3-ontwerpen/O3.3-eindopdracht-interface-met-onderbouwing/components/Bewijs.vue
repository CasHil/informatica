<script setup lang="ts">
/**
 * Vier uitspraken over dezelfde knop, van een mening tot een onderbouwing met model, test en aanpassing.
 * Klik 0: door elkaar, met de letters A tot en met D (de klas zet ze op volgorde).
 * Klik 1: de rijen schuiven op volgorde van sterkte, de sterkste bovenaan, met een naam per laag.
 * Klik 2: wat de sterke uitspraken gemeen hebben.
 * Het beeld hangt alleen af van het kliknummer (zet `clicks:` op 2).
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, Math.min(2, $clicks.value ?? 0)))
// sterkte 1 (zwakst) tot 4 (sterkst); letter is de letter die de klas ziet
const zinnen = [
  { l: 'A', sterkte: 2, naam: 'Model', tekst: 'De knop is groot. Groot en dichtbij raak je sneller (Fitts).' },
  { l: 'B', sterkte: 4, naam: 'Model, test en aanpassing', tekst: 'De knop is groot (Fitts). 1 van 2 testers tikte toch ernaast. Ik maakte hem breder en controleer dat bij de volgende test.' },
  { l: 'C', sterkte: 1, naam: 'Mening', tekst: 'Ik vind de knop mooi.' },
  { l: 'D', sterkte: 3, naam: 'Model en test', tekst: 'De knop is groot (Fitts). 2 van 2 testers tikten hem de eerste keer goed.' },
]
const stageB = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960)) // 960 in the deck
const smal = computed(() => stageB.value < 700)
const RIJ = computed(() => (smal.value ? 160 : 80)) // narrow: every row is a card of two lines
const volgorde = zinnen.toSorted((a, b) => b.sterkte - a.sterkte).map((z) => z.l)
const plek = (l: string) => (klik.value >= 1 ? volgorde.indexOf(l) : zinnen.findIndex((z) => z.l === l))
</script>

<template>
  <p v-if="klik === 0" class="bw-vraag">Schrijf de vier letters op, van sterkst naar zwakst.</p>
  <div class="bw" :style="{ height: zinnen.length * RIJ + 'px' }">
    <div v-for="z in zinnen" :key="z.l" class="bw-rij" :style="{ top: plek(z.l) * RIJ + 'px', height: RIJ - 10 + 'px' }">
      <b class="bw-l">{{ z.l }}</b>
      <span class="bw-t">{{ z.tekst }}</span>
      <span class="bw-s" :class="{ 'is-aan': klik >= 1 }"><i :style="{ width: z.sterkte * 25 + '%' }" /><em>{{ z.naam }}</em></span>
    </div>
  </div>
  <p class="bw-regel" :class="{ 'is-aan': klik >= 2 }">Elke laag kan de lezer nakijken. Een mening kan dat niet.</p>
</template>

<style>
.slidev-layout p.bw-vraag { font-size: 22px; font-weight: 700; margin: 0; }
.bw { position: relative; width: 846px; margin-top: 6px; }
.bw-rij { position: absolute; left: 0; right: 0; display: grid; grid-template-columns: 34px 1fr 230px; gap: 14px; align-items: center; background: var(--c-track); border-radius: var(--r-sm); padding: 0 12px 0 8px; transition: top 0.7s ease; }
.bw-l { color: var(--c-forest); font-size: 26px; text-align: center; }
.bw-t { font-size: 19px; line-height: 1.2; }
.bw-s { display: flex; flex-direction: column; gap: 4px; opacity: 0; transition: opacity 0.4s; }
.bw-s.is-aan { opacity: 1; }
.bw-s i { display: block; height: 12px; background: var(--c-sunflower); border-radius: 3px; }
.bw-s em { font-style: normal; font-size: 16px; font-weight: 700; line-height: 1.1; }
.slidev-layout p.bw-regel { font-size: 22px; font-weight: 700; margin: 14px 0 0; opacity: 0; transition: opacity 0.4s; }
.slidev-layout p.bw-regel.is-aan { opacity: 1; }
@media (prefers-reduced-motion: reduce) { .bw-rij, .bw-s, .bw-regel { transition: none; } }
@container dia (max-width: 700px) {
  .bw { width: 100%; }
  .bw-rij { grid-template-columns: 30px minmax(0, 1fr); grid-template-rows: 1fr auto; row-gap: 6px; padding: 8px 10px 8px 6px; }
  .bw-l { grid-row: 1 / 3; align-self: start; }
  .bw-t { font-size: 18px; align-self: start; }
  .bw-s { grid-column: 2; }
  .slidev-layout p.bw-regel { font-size: 20px; }
}
</style>
