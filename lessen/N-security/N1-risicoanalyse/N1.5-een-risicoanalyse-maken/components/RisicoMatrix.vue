<script setup lang="ts">
/**
 * Zes zorgen van een verzonnen zwemclub in een risicomatrix. De fasen:
 *   0  de zes zorgen als lijst (de matrix is nog leeg en onzichtbaar)
 *   1  de bolletjes gaan naar de kolom van hun kans (alleen kans)
 *   2  ze gaan naar het vakje van kans en gevolg (de matrix)
 *   3  de vakjes krijgen kleur en getal (kans maal gevolg)
 *   4  de lijst staat op volgorde van risico, hoogste bovenaan
 * Het beeld hangt alleen van het kliknummer af (of van `vast`, voor een slide zonder klikken).
 * Zet `clicks: 4` op de slide.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Zorg { letter: string; tekst: string; kans: number; gevolg: number }

const props = withDefaults(defineProps<{
  zorgen?: Zorg[]
  /** Vaste fase voor een slide zonder klikken. */
  vast?: number
}>(), {
  zorgen: () => [
    { letter: 'A', tekst: 'Penningmeester: één wachtwoord overal', kans: 3, gevolg: 3 },
    { letter: 'B', tekst: 'Laptop met ledenlijst uit een auto gestolen', kans: 2, gevolg: 3 },
    { letter: 'C', tekst: 'Geen back-up, pc in natte kelder', kans: 1, gevolg: 3 },
    { letter: 'D', tekst: 'Wedstrijdschema op de site gewijzigd', kans: 2, gevolg: 1 },
    { letter: 'E', tekst: 'Nepbericht vraagt inlog van trainersapp', kans: 3, gevolg: 2 },
    { letter: 'F', tekst: 'Wifi-wachtwoord al vijf jaar op een briefje', kans: 3, gevolg: 1 },
  ],
})

const { $clicks } = useSlideContext()
const fase = computed(() => props.vast ?? Math.min(4, Math.max(0, $clicks.value ?? 0)))

// Breedte van het podium: 960 in de dia's. Op een smalle telefoon staat de lijst boven en de matrix eronder.
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => breedte.value < 700)
const MX = computed(() => (smal.value ? 40 : 410))
const MY = computed(() => (smal.value ? 360 : 14))
const CW = computed(() => (smal.value ? 120 : 140))
const CH = computed(() => (smal.value ? 76 : 90))
const RIJ = 54

const volgorde = computed(() =>
  [...props.zorgen].sort((a, b) => b.kans * b.gevolg - a.kans * a.gevolg || a.letter.localeCompare(b.letter)),
)
function rij(z: Zorg) {
  const i = fase.value >= 4 ? volgorde.value.findIndex((v) => v.letter === z.letter) : props.zorgen.indexOf(z)
  return i
}
function klasse(score: number) {
  return score >= 6 ? 'hoog' : score >= 3 ? 'midden' : 'laag'
}

const tokens = computed(() =>
  props.zorgen.map((z) => {
    let x = 0
    let y = 0
    if (fase.value === 0) {
      x = 0
      y = 11 + props.zorgen.indexOf(z) * RIJ
    } else if (fase.value === 1) {
      const kolom = props.zorgen.filter((o) => o.kans === z.kans)
      x = MX.value + (z.kans - 1) * CW.value + CW.value / 2 - 20
      y = MY.value + 8 + kolom.indexOf(z) * 46
    } else {
      x = MX.value + (z.kans - 1) * CW.value + CW.value / 2 - 20
      y = MY.value + (3 - z.gevolg) * CH.value + CH.value / 2 - 20
    }
    return { z, x, y }
  }),
)

const cellen = computed(() => {
  const uit = []
  for (let g = 3; g >= 1; g--) {
    for (let k = 1; k <= 3; k++) {
      uit.push({ k, g, score: k * g, x: MX.value + (k - 1) * CW.value, y: MY.value + (3 - g) * CH.value })
    }
  }
  return uit
})
</script>

<template>
  <div class="rm">
    <div class="rm-matrix" :class="{ 'is-aan': fase >= 1 }">
      <div
        v-for="c in cellen"
        :key="`${c.k}${c.g}`"
        class="rm-cel"
        :class="fase >= 3 ? `is-${klasse(c.score)}` : ''"
        :style="{ left: `${c.x}px`, top: `${c.y}px`, width: `${CW - 4}px`, height: `${CH - 4}px` }"
      >
        <span v-if="fase >= 3" class="rm-score">{{ c.score }}</span>
      </div>
      <span v-for="k in 3" :key="`k${k}`" class="rm-as" :style="{ left: `${MX + (k - 1) * CW}px`, top: `${MY + 3 * CH + 4}px`, width: `${CW}px` }">{{ k }}</span>
      <span v-for="g in 3" :key="`g${g}`" class="rm-as rm-as-g" :style="{ left: `${MX - 34}px`, top: `${MY + (3 - g) * CH + CH / 2 - 14}px` }">{{ g }}</span>
      <span class="rm-naam" :style="{ left: `${MX}px`, top: `${MY + 3 * CH + 34}px`, width: `${3 * CW}px` }">kans →</span>
      <span class="rm-naam rm-naam-g" :style="{ left: `${MX - 34}px`, top: `${MY - 20}px` }">gevolg</span>
    </div>
    <div
      v-for="z in zorgen"
      :key="`t${z.letter}`"
      class="rm-rij"
      :style="{ top: `${6 + rij(z) * RIJ}px` }"
    >
      <span class="rm-spook" />
      <span class="rm-tekst">{{ z.tekst }}</span>
      <span class="rm-getal" :class="{ 'is-aan': fase >= 3 }">{{ z.kans * z.gevolg }}</span>
    </div>
    <span
      v-for="t in tokens"
      :key="`b${t.z.letter}`"
      class="rm-bol"
      :style="{ left: `${t.x}px`, top: `${t.y}px` }"
    >{{ t.z.letter }}</span>
  </div>
</template>

<style>
.rm { position: relative; height: 345px; width: 848px; margin-top: 6px; }
.rm-matrix { opacity: 0; transition: opacity 0.4s; }
.rm-matrix.is-aan { opacity: 1; }
.rm-cel { position: absolute; background: transparent; box-shadow: inset 0 0 0 2px var(--c-sage); border-radius: var(--r-sm); transition: background 0.4s; }
.rm-cel.is-hoog { background: var(--c-forest); box-shadow: none; }
.rm-cel.is-midden { background: var(--c-sunflower); box-shadow: none; }
.rm-cel.is-laag { background: var(--c-sage); box-shadow: none; }
.rm-score { position: absolute; right: 10px; bottom: 4px; font-size: 26px; font-weight: 900; color: var(--c-ink); }
.rm-cel.is-hoog .rm-score { color: var(--c-cream); }
.rm-as { position: absolute; font-size: 22px; font-weight: 700; text-align: center; color: var(--c-moss); }
.rm-as-g { width: 28px; }
.rm-naam { position: absolute; font-size: var(--t-caption); color: var(--c-moss); text-align: center; }
.rm-naam-g { width: 80px; text-align: left; }
.rm-rij { position: absolute; left: 0; width: 336px; height: 50px; display: flex; align-items: center; gap: 12px; transition: top 0.55s cubic-bezier(0.33, 1, 0.68, 1); }
.rm-spook { flex: none; width: 40px; height: 40px; border-radius: 50%; box-shadow: inset 0 0 0 2px var(--c-sage); }
.rm-tekst { font-size: 18px; line-height: 1.15; flex: 1; }
.rm-getal { flex: none; width: 28px; text-align: right; font-size: 26px; font-weight: 900; color: var(--c-forest); opacity: 0; transition: opacity 0.4s; }
.rm-getal.is-aan { opacity: 1; }
.rm-bol {
  position: absolute; width: 40px; height: 40px; border-radius: 50%;
  background: var(--c-cream); color: var(--c-ink); box-shadow: 0 0 0 3px var(--c-ink);
  display: flex; align-items: center; justify-content: center;
  font-size: 22px; font-weight: 900;
  transition: left 0.6s cubic-bezier(0.33, 1, 0.68, 1), top 0.6s cubic-bezier(0.33, 1, 0.68, 1);
}
@media (prefers-reduced-motion: reduce) { .rm-bol, .rm-rij, .rm-matrix, .rm-cel { transition: none; } }
@container dia (max-width: 700px) {
  .rm { width: 100%; height: 690px; }
  .rm-rij { width: 100%; }
}
</style>
