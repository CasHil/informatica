<script setup lang="ts">
/**
 * Waarom rood en groen kunnen verdwijnen: drie soorten kegeltjes in het netvlies.
 * Sterk vereenvoudigd, met gekozen getallen. Het beeld hangt alleen af van het kliknummer:
 *   0 de twee lampjes en de drie soorten kegeltjes,
 *   1 hoe sterk elk soort reageert (L en M), de hersenen vergelijken die twee,
 *   2 zonder M-kegeltjes blijft alleen L over: twee lampjes, hetzelfde signaal.
 * Zet `clicks: 2` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(2, Math.max(0, $clicks.value ?? 0)))

const lampjes = [
  { naam: 'rood lampje', kleur: '#D32F2F', L: 70, M: 35 },
  { naam: 'groen lampje', kleur: '#388E3C', L: 70, M: 90 },
]
const soorten = [
  { k: 'L', naam: 'lang', tip: 'van de drie het gevoeligst voor rood licht' },
  { k: 'M', naam: 'middel', tip: 'meeste reactie bij groen licht' },
  { k: 'S', naam: 'kort', tip: 'meeste reactie bij blauw licht' },
]
</script>

<template>
  <div class="kg">
    <div class="kg-links">
      <p class="kg-kop">Kegeltjes: cellen in je oog die kleur meten</p>
      <div v-for="s in soorten" :key="s.k" class="kg-soort" :class="{ 'is-weg': stap === 2 && s.k === 'M' }">
        <b class="kg-letter">{{ s.k }}</b>
        <span>{{ s.naam }}<small>{{ s.tip }}</small></span>
      </div>
    </div>
    <div class="kg-rechts">
      <div v-for="l in lampjes" :key="l.naam" class="kg-lamp">
        <div class="kg-naam"><i class="kg-stip" :style="{ background: l.kleur }" />{{ l.naam }}</div>
        <div class="kg-balken" :class="{ 'is-zichtbaar': stap >= 1 }">
          <div class="kg-balkrij">
            <span>L</span>
            <div class="kg-vak"><div class="kg-vul" :style="{ width: l.L + '%' }" /></div>
            <em>{{ l.L }}</em>
          </div>
          <div class="kg-balkrij" :class="{ 'is-weg': stap === 2 }">
            <span>M</span>
            <div class="kg-vak"><div class="kg-vul is-m" :style="{ width: l.M + '%' }" /></div>
            <em>{{ l.M }}</em>
          </div>
        </div>
      </div>
      <p class="kg-zin" :class="{ 'is-zichtbaar': stap >= 1 }">
        {{ stap === 1 ? 'De hersenen vergelijken L en M. Verschil: rood of groen.' : stap === 2 ? 'Alleen L blijft over: beide lampjes geven 70. Geen verschil.' : '' }}
      </p>
    </div>
  </div>
</template>

<style>
.kg { display: grid; grid-template-columns: 330px 1fr; gap: 48px; margin-top: 8px; }
.kg-kop { font-weight: 700; font-size: 24px; margin: 0 0 12px; }
.kg-soort { display: flex; align-items: center; gap: 16px; padding: 10px 0; font-size: 24px; transition: opacity 0.3s; }
.kg-soort small { display: block; font-size: 16px; color: var(--c-moss); }
.kg-letter {
  width: 56px; height: 56px; border-radius: 50%;
  background: var(--c-forest); color: var(--c-cream);
  display: grid; place-items: center; font-size: 28px;
}
.kg-soort.is-weg { color: var(--c-muted); text-decoration: line-through; }
.kg-soort.is-weg small { color: var(--c-muted); }
.kg-soort.is-weg .kg-letter { background: var(--c-sage); color: var(--c-forest); text-decoration: none; }
.kg-lamp { margin-bottom: 18px; }
.kg-naam { display: flex; align-items: center; gap: 12px; font-size: 24px; font-weight: 700; }
.kg-stip { width: 28px; height: 28px; border-radius: 50%; display: inline-block; }
.kg-balken { opacity: 0; transition: opacity 0.3s; margin-top: 6px; }
.kg-balken.is-zichtbaar { opacity: 1; }
.kg-balkrij { display: grid; grid-template-columns: 30px 1fr 50px; align-items: center; gap: 10px; font-size: 22px; margin: 4px 0; transition: opacity 0.3s; }
.kg-balkrij.is-weg { color: var(--c-muted); }
.kg-balkrij.is-weg span, .kg-balkrij.is-weg em { text-decoration: line-through; }
.kg-balkrij.is-weg .kg-vak { outline: 2px dashed var(--c-muted); outline-offset: -2px; }
.kg-balkrij.is-weg .kg-vul { background: repeating-linear-gradient(45deg, var(--c-muted) 0 4px, transparent 4px 8px); }
.kg-vak { height: 22px; background: #d3d9e4; border-radius: 4px; overflow: hidden; }
.kg-vul { height: 100%; background: var(--c-forest); transition: width 0.3s; }
.kg-vul.is-m { background: var(--c-moss); }
.kg-balkrij em { font-style: normal; font-weight: 700; }
.kg-zin { font-size: 24px; font-weight: 700; color: var(--c-forest); min-height: 64px; margin: 8px 0 0; opacity: 0; transition: opacity 0.3s; }
.kg-zin.is-zichtbaar { opacity: 1; }
@container dia (max-width: 700px) {
  .kg { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .kg-zin { min-height: 0; font-size: 22px; }
}
</style>
