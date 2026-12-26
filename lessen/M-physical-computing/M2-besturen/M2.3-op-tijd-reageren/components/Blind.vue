<script setup lang="ts">
/**
 * Twee manieren om elke 5 seconden iets te melden, naast elkaar op een tijdlijn van 12 s.
 * Boven: sleep(5000). Onder: korte rondes en running_time(). Een auto komt aan op 1,3 s.
 * Klik 1: de blinde stukken van de bovenste lus. Klik 2: wanneer de auto wordt gezien.
 * Klik 3: de onderste lus. Het beeld hangt alleen af van het kliknummer.
 *
 *   <Blind />        zet `clicks: 3` op de slide
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), 3))
const x0 = 70
const stageB = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960)) // 960 in the deck
const breedte = computed(() => (stageB.value < 700 ? Math.max(260, stageB.value - 40 - x0 - 10) : 820))
const EINDE = 12000
const px = (ms: number) => x0 + (ms / EINDE) * breedte.value
const auto = 1300
const boven = [0, 5000, 10000]                     // de blikken van sleep(5000)
const onder = Array.from({ length: 121 }, (_, i) => i * 100)
const zeg = computed(() => [
  'De lus moet elke 5 s melden dat alles werkt. Op 1,3 s komt een auto.',
  'Boven: de lus kijkt op 0 s en 5 s en slaapt ertussen. Dat is blind.',
  'De auto wordt pas op 5 s gezien. Hij wacht dan al 3,7 s, en de boom moet nog open.',
  'Onder: elke 0,1 s een blik. De melding komt toch elke 5 s.',
][stap.value])
</script>

<template>
  <div class="bl">
    <svg :viewBox="`0 0 ${x0 + breedte + 10} 230`" class="bl-svg">
      <text x="0" y="40" class="bl-lab">sleep</text>
      <text x="0" y="60" class="bl-lab">(5000)</text>
      <text x="0" y="148" class="bl-lab">korte</text>
      <text x="0" y="168" class="bl-lab">rondes</text>
      <line :x1="x0" :x2="x0 + breedte" y1="70" y2="70" class="bl-as" />
      <line :x1="x0" :x2="x0 + breedte" y1="176" y2="176" class="bl-as" />
      <template v-for="s in [0, 5, 10]" :key="s">
        <text :x="px(s * 1000)" y="224" class="bl-sec" text-anchor="middle">{{ s }} s</text>
      </template>
      <line :x1="px(auto)" :x2="px(auto)" y1="8" y2="190" class="bl-auto" />
      <text :x="px(auto) + 6" y="20" class="bl-sec">auto komt</text>
      <g v-if="stap >= 1">
        <rect
          v-for="(t, i) in boven.slice(0, -1)" :key="'b' + t"
          :x="px(t) + 3" y="30" :width="px(boven[i + 1]) - px(t) - 6" height="30"
          class="bl-blind" :class="{ 'is-auto': stap >= 2 && t === 0 }"
        />
        <line v-for="t in boven" :key="'k' + t" :x1="px(t)" :x2="px(t)" y1="26" y2="70" class="bl-kijk" />
      </g>
      <g v-if="stap >= 2">
        <rect :x="px(auto)" y="66" :width="px(5000) - px(auto)" height="8" class="bl-te-laat" />
        <text :x="px(auto) + 10" y="92" class="bl-tekst">3,7 s wachten op een blik</text>
      </g>
      <g v-if="stap >= 3">
        <line v-for="t in onder" :key="'o' + t" :x1="px(t)" :x2="px(t)" y1="146" y2="176" class="bl-kijk-dun" />
        <circle v-for="t in [5000, 10000]" :key="'m' + t" :cx="px(t)" cy="130" r="7" class="bl-meld" />
        <text :x="px(5000) + 12" y="134" class="bl-tekst">melding</text>
        <rect :x="px(auto)" y="172" :width="px(1400) - px(auto)" height="8" class="bl-goed" />
      </g>
    </svg>
    <p class="bl-zeg">{{ zeg }}</p>
  </div>
</template>

<style>
.bl-svg { width: 100%; display: block; margin-top: 10px; }
.bl-lab { font-size: 15px; font-weight: 700; fill: var(--c-moss); }
.bl-sec { font-size: 15px; fill: var(--c-moss); }
.bl-tekst { font-size: 16px; font-weight: 700; fill: var(--c-ink); }
.bl-as { stroke: var(--c-sage); stroke-width: 2; }
.bl-auto { stroke: var(--c-moss); stroke-width: 2; stroke-dasharray: 5 4; }
.bl-blind { fill: var(--c-sage); }
.bl-blind.is-auto { fill: var(--c-sunflower); }
.bl-kijk { stroke: var(--c-forest); stroke-width: 3; }
.bl-kijk-dun { stroke: var(--c-forest); stroke-width: 1; }
.bl-te-laat { fill: var(--c-sunflower); }
.bl-meld { fill: var(--c-forest); }
.bl-goed { fill: var(--c-forest); }
.slidev-layout p.bl-zeg { font-size: 21px; margin: 8px 0 0; max-width: none; min-height: 1.4em; }
@container dia (max-width: 700px) {
  .bl-lab, .bl-sec { font-size: 16px; }
  .slidev-layout p.bl-zeg { font-size: 20px; }
}
</style>
