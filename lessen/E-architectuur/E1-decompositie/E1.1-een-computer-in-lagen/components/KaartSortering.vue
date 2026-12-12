<script setup lang="ts">
/**
 * Twaalf kaartjes die in drie lagen uit elkaar vallen. De klas legt eerst zelf een stapel
 * (wat onderaan ligt, heeft niets anders nodig); daarna onthult elke klik één laag.
 * Het beeld hangt alleen af van het kliknummer: klik 0 is de losse hoop, klik 1 de onderste
 * laag, klik 2 de middelste, klik 3 de bovenste.
 *
 * `namen` zet de naam en omschrijving van de lagen erbij (voor de slide waar de namen
 * pas komen); `klaar` toont meteen de hele stapel.
 *
 *   <KaartSortering />                      zonder namen, met drie klikken
 *   <KaartSortering namen klaar />          de stapel met namen, zonder klikken
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Kaart { tekst: string; laag: 0 | 1 | 2 }
/** laag 0 = fysiek, 1 = logisch, 2 = toepassing. De volgorde is bewust door elkaar. */
const props = withDefaults(defineProps<{
  kaarten?: Kaart[]
  namen?: boolean
  klaar?: boolean
  at?: number
}>(), {
  kaarten: () => [
    { tekst: 'WhatsApp', laag: 2 },
    { tekst: 'Processor', laag: 0 },
    { tekst: 'Windows', laag: 1 },
    { tekst: 'Scherm', laag: 0 },
    { tekst: 'Minecraft', laag: 2 },
    { tekst: 'Stuurprogramma printer', laag: 1 },
    { tekst: 'Accu', laag: 0 },
    { tekst: 'Camera-app', laag: 2 },
    { tekst: 'Android', laag: 1 },
    { tekst: 'Werkgeheugen', laag: 0 },
    { tekst: 'Thonny', laag: 2 },
    { tekst: 'iOS', laag: 1 },
  ],
  namen: false,
  klaar: false,
  at: 1,
})

const { $clicks } = useSlideContext()
const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))

const LAGEN = [
  { naam: 'fysieke laag', uitleg: 'kun je aanraken' },
  { naam: 'logische laag', uitleg: 'regelt de onderdelen' },
  { naam: 'toepassingslaag', uitleg: 'apps voor jou' },
]
/** Band van boven naar beneden: toepassing, logisch, fysiek. */
const bandRij = (laag: number) => 2 - laag
/** Op welke klik een laag verschijnt: fysiek eerst. */
const klik = (laag: number) => laag + 1
const gesorteerd = (laag: number) => props.klaar || stap.value >= klik(laag)

const plekken = computed(() => {
  const teller = [0, 0, 0]
  // The cards still on the pile close up, so the pile never covers a layer that is already sorted.
  let hoop = 0
  return props.kaarten.map((k) => {
    const slot = teller[k.laag]++
    const sorteer = gesorteerd(k.laag)
    const i = sorteer ? 0 : hoop++
    return {
      ...k,
      slot,
      nr: i,
      sorteer,
      left: sorteer ? 214 + slot * 154 : (i % 5) * 160,
      top: sorteer ? bandRij(k.laag) * 76 + 8 : Math.floor(i / 5) * 66 + 8,
    }
  })
})
const alleenHoop = computed(() => !props.klaar && stap.value === 0)
</script>

<template>
  <div class="ks" :class="{ 'ks-namen': namen }">
    <div v-for="l in [2, 1, 0]" :key="l" class="ks-band" :class="{ 'is-aan': gesorteerd(l) }" :style="{ top: `${bandRij(l) * 76}px`, '--bi': bandRij(l) }">
      <div v-if="namen" class="ks-naam">
        <b>{{ LAGEN[l].naam }}</b>
        <span>{{ LAGEN[l].uitleg }}</span>
      </div>
    </div>
    <div
      v-for="k in plekken"
      :key="k.tekst"
      class="ks-kaart"
      :class="{ 'is-gelegd': k.sorteer }"
      :style="{ left: `${k.left}px`, top: `${k.top}px`, '--pc': k.nr % 3, '--pr': Math.floor(k.nr / 3), '--sc': k.slot % 2, '--sr': Math.floor(k.slot / 2), '--bi': bandRij(k.laag) }"
    >
      {{ k.tekst }}
    </div>
    <p v-if="alleenHoop" class="les-bijschrift ks-hint">Wat heeft wat nodig om te werken?</p>
  </div>
</template>

<style>
.ks { position: relative; width: 848px; height: 240px; margin-top: 6px; }
.ks-band {
  position: absolute;
  left: 0;
  width: 848px;
  height: 64px;
  border-radius: var(--r-sm);
  opacity: 0;
  transition: opacity 0.4s ease;
}
.ks-band::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: var(--r-sm);
  background: var(--c-sage);
  opacity: 0.4;
}
.ks-band.is-aan { opacity: 1; }
.ks-naam { position: absolute; left: 12px; top: 8px; width: 196px; line-height: 1.1; }
.ks-naam b { display: block; font-size: 20px; font-weight: 700; color: var(--c-forest); white-space: nowrap; }
.ks-naam span { display: block; font-size: 18px; color: var(--c-ink); margin-top: 3px; white-space: nowrap; }
.ks-kaart {
  position: absolute;
  box-sizing: border-box;
  width: 146px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 0 6px;
  line-height: 1.1;
  font-size: 18px;
  font-weight: 700;
  border-radius: var(--r-sm);
  background: var(--c-sage);
  color: var(--c-ink);
  transition: left 0.6s cubic-bezier(0.65, 0, 0.35, 1), top 0.6s cubic-bezier(0.65, 0, 0.35, 1), background-color 0.4s ease, color 0.4s ease;
}
.ks-kaart.is-gelegd { background: var(--c-forest); color: var(--c-cream); }
.ks-hint { position: absolute; left: 0; top: 214px; margin: 0; }
/* Telefoon: de stapel in drie kolommen, elke laag met twee kaarten naast elkaar (maten in cqw, de breedte van .ks). */
@container dia (max-width: 700px) {
  .ks { --B: 112px; --K: 6px; width: 100%; height: 3 * 112px; height: 336px; container-type: inline-size; }
  .ks.ks-namen { --B: 144px; --K: 38px; height: 432px; }
  .ks-band { width: 100%; height: calc(var(--B) - 8px); top: calc(var(--bi) * var(--B)) !important; }
  .ks-naam { width: auto; right: 12px; display: flex; gap: 12px; align-items: baseline; }
  .ks-naam span { margin-top: 0; }
  .ks-kaart { height: 46px; left: calc(var(--pc) * 33.333cqw) !important; top: calc(var(--pr) * 56px + 8px) !important; width: calc(33.333cqw - 4px); }
  .ks-kaart.is-gelegd { left: calc(var(--sc) * 50cqw + 2px) !important; top: calc(var(--bi) * var(--B) + var(--K) + var(--sr) * 52px) !important; width: calc(50cqw - 6px); }
  .ks-hint { top: 236px; }
}
</style>
