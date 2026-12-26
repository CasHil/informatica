<script setup lang="ts">
/**
 * Een vertrekbord waarop de status alleen in kleur staat, bekeken op vier manieren.
 * Het beeld hangt alleen af van het kliknummer:
 *   0 zoals jij het ziet, 1 rood-groenblind (benadering), 2 grijstinten,
 *   3 verbeterd bord (tekst en vorm naast kleur) in grijstinten.
 * Zet `clicks: 3` op de slide.
 */
import { computed, useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const filterId = `kb-deut-${useId()}`

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(3, Math.max(0, $clicks.value ?? 0)))

const treinen = [
  { tijd: '8.04', naar: 'Utrecht', spoor: '4', laat: 0 },
  { tijd: '8.11', naar: 'Zwolle', spoor: '7', laat: 8 },
  { tijd: '8.19', naar: 'Arnhem', spoor: '2', laat: 0 },
  { tijd: '8.26', naar: 'Den Haag', spoor: '5', laat: 12 },
  { tijd: '8.33', naar: 'Leiden', spoor: '9', laat: 5 },
  { tijd: '8.41', naar: 'Breda', spoor: '3', laat: 0 },
]

const namen = [
  'Zoals jij het ziet',
  'Rood-groenblind (benadering)',
  'Grijstinten',
  'Verbeterd bord, in grijstinten',
]
const verbeterd = computed(() => stap.value === 3)
const filter = computed(() => {
  if (stap.value === 1) return `url(#${filterId})`
  if (stap.value >= 2) return 'grayscale(1)'
  return 'none'
})
</script>

<template>
  <div class="kb">
    <svg width="0" height="0" style="position: absolute" aria-hidden="true">
      <filter :id="filterId" color-interpolation-filters="linearRGB">
        <feColorMatrix
          type="matrix"
          values="0.29275 0.70725 0 0 0  0.29275 0.70725 0 0 0  -0.02234 0.02234 1 0 0  0 0 0 1 0"
        />
      </filter>
    </svg>
    <div class="kb-bord" :style="{ filter }">
      <div class="kb-rij kb-kop">
        <span>Tijd</span><span>Naar</span><span>Spoor</span><span>Status</span>
      </div>
      <div v-for="t in treinen" :key="t.tijd" class="kb-rij">
        <span>{{ t.tijd }}</span>
        <span>{{ t.naar }}</span>
        <span>{{ t.spoor }}</span>
        <span class="kb-status">
          <i v-if="!verbeterd" class="kb-stip" :class="t.laat ? 'is-laat' : 'is-goed'" />
          <template v-else>
            <i class="kb-vorm" :class="t.laat ? 'is-laat' : 'is-goed'">{{ t.laat ? '▲' : '●' }}</i>
            <b>{{ t.laat ? `+${t.laat} min` : 'op tijd' }}</b>
          </template>
        </span>
      </div>
    </div>
    <p class="les-bijschrift kb-naam">{{ namen[stap] }}</p>
  </div>
</template>

<style>
.kb { margin-top: 6px; }
.kb-bord {
  width: 760px;
  background: #fff;
  color: var(--c-ink);
  border-radius: var(--r-sm);
  padding: 14px 24px 10px;
  font-size: 26px;
}
.kb-rij {
  display: grid;
  grid-template-columns: 110px 1fr 100px 230px;
  align-items: center;
  height: 46px;
  border-bottom: 1px solid #ddd;
}
.kb-rij:last-child { border-bottom: 0; }
.kb-kop { font-size: 20px; font-weight: 700; color: #555; height: 36px; }
.kb-status { display: flex; align-items: center; gap: 12px; }
.kb-stip { width: 26px; height: 26px; border-radius: 50%; display: inline-block; }
.kb-stip.is-laat, .kb-vorm.is-laat { background: #D32F2F; color: #D32F2F; }
.kb-stip.is-goed, .kb-vorm.is-goed { background: #286428; color: #286428; }
.kb-vorm { background: none !important; font-style: normal; font-size: 26px; }
.kb-naam { font-size: 22px; font-weight: 700; margin-top: 12px; color: var(--c-forest); }
@container dia (max-width: 700px) {
  .kb-bord { width: 100%; box-sizing: border-box; padding: 12px 14px 8px; font-size: 20px; }
  .kb-rij { grid-template-columns: 56px minmax(0, 1fr) 52px 128px; height: 44px; }
  .kb-kop { font-size: 16px; }
  .kb-vorm { font-size: 20px; }
  .kb-stip { width: 22px; height: 22px; }
  .kb-status { gap: 8px; }
}
</style>
