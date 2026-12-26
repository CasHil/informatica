<script setup lang="ts">
/**
 * Een kaartverkoop: eigen server (gekocht) naast cloud (gehuurd).
 * Klik 0: gewone dag. Klik 1: de verkoop opent, beide servers zijn te druk.
 * Klik 2: de cloud zet er servers bij, de eigen server kan dat niet.
 * Klik 3: de drukte is voorbij, de cloud geeft de servers terug.
 * Elke server kan 500 bezoekers tegelijk aan. Het beeld hangt alleen aan het kliknummer.
 * Zet `clicks: 3` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(3, $clicks.value ?? 0))

const KAN = 500
const bezoekers = computed(() => (stap.value === 1 || stap.value === 2 ? 2400 : 300))
const eigen = 1
const cloud = computed(() => (stap.value === 2 ? 5 : 1))

const eigenBelast = computed(() => bezoekers.value / (eigen * KAN))
const cloudBelast = computed(() => bezoekers.value / (cloud.value * KAN))

const tekst = computed(() => [
  'Een gewone dag: 300 bezoekers.',
  'De kaartverkoop opent: 2400 bezoekers tegelijk.',
  'De cloud zet er vier servers bij. De eigen server blijft er één.',
  'De drukte is voorbij. De cloud geeft vier servers terug.',
][stap.value])

function pct(b: number) { return `${Math.round(Math.min(b, 1) * 100)}%` }
</script>

<template>
  <div class="cs">
    <p class="cs-zin">{{ tekst }}</p>
    <div class="cs-rij">
      <div class="cs-kop"><strong>Eigen server</strong><span>gekocht</span></div>
      <div class="cs-servers">
        <div v-for="n in eigen" :key="n" class="cs-server" :class="{ 'is-vol': eigenBelast > 1 }">
          <span class="cs-balk" :style="{ height: pct(eigenBelast) }" />
        </div>
      </div>
      <div class="cs-oordeel" :class="{ 'is-fout': eigenBelast > 1 }">{{ eigenBelast > 1 ? 'valt om' : 'werkt' }}</div>
    </div>
    <div class="cs-rij">
      <div class="cs-kop"><strong>Cloud</strong><span>gehuurd per uur</span></div>
      <div class="cs-servers">
        <div v-for="n in cloud" :key="n" class="cs-server" :class="{ 'is-vol': cloudBelast > 1 }">
          <span class="cs-balk" :style="{ height: pct(cloudBelast) }" />
        </div>
      </div>
      <div class="cs-oordeel" :class="{ 'is-fout': cloudBelast > 1 }">{{ cloudBelast > 1 ? 'valt om' : 'werkt' }}</div>
    </div>
    <p class="cs-onder">Je betaalt voor: eigen server {{ eigen }}, cloud {{ cloud }}</p>
  </div>
</template>

<style>
.cs { margin-top: 6px; }
.slidev-layout p.cs-zin { font-size: var(--t-heading); font-weight: 700; margin: 0 0 18px; min-height: 36px; }
.cs-rij { display: grid; grid-template-columns: 230px 1fr 140px; align-items: center; gap: 20px; margin-bottom: 18px; }
.cs-kop { display: flex; flex-direction: column; font-size: 24px; }
.cs-kop span { font-size: var(--t-caption); color: var(--c-moss); }
.cs-servers { display: flex; gap: 12px; height: 92px; }
.cs-server {
  position: relative; width: 78px; height: 92px; border-radius: 8px;
  background: var(--c-cream); box-shadow: inset 0 0 0 3px var(--c-forest);
  overflow: hidden; display: flex; align-items: flex-end;
  animation: cs-in 0.35s cubic-bezier(0.33, 1, 0.68, 1) both;
}
.cs-balk { display: block; width: 100%; background: var(--c-moss); transition: height 0.4s; }
.cs-server.is-vol .cs-balk { background: var(--c-sunflower); }
.cs-oordeel { font-size: 26px; font-weight: 900; color: var(--c-forest); }
.cs-oordeel.is-fout { color: var(--c-ink); background: var(--c-sunflower); padding: 4px 10px; border-radius: 6px; width: fit-content; }
.slidev-layout p.cs-onder { font-size: var(--t-caption); color: var(--c-moss); margin: 4px 0 0; }
@keyframes cs-in { from { transform: scale(0.6); opacity: 0; } to { transform: scale(1); opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .cs-server { animation: none; } .cs-balk { transition: none; } }
@container dia (max-width: 700px) {
  .cs-rij { grid-template-columns: 1fr auto; gap: 8px 12px; }
  .cs-kop { grid-column: 1 / -1; flex-direction: row; align-items: baseline; gap: 12px; }
  .cs-servers { gap: 8px; flex-wrap: wrap; height: auto; }
  .cs-server { width: 52px; height: 80px; }
  .cs-oordeel { font-size: 24px; }
}
</style>
