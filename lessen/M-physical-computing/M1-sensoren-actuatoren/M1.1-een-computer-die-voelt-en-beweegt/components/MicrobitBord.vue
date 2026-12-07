<script setup lang="ts">
/**
 * De micro:bit als microcontroller met sensoren en actuatoren. Eén klik per laag:
 * klik 1 licht de sensoren op, klik 2 de actuatoren, klik 3 de pinnen.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 3` op de slide.
 *
 * <MicrobitBord />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const s = computed(() => $clicks.value ?? 0)
</script>

<template>
  <div class="mbd">
    <ul class="mbd-lijst mbd-links" :class="{ 'is-zichtbaar': s >= 1 }">
      <li>knoppen A en B</li>
      <li>temperatuur</li>
      <li>licht</li>
      <li>bewegen en kompas</li>
    </ul>

    <svg viewBox="0 0 360 330" width="360" height="330" class="mbd-bord">
      <rect x="10" y="10" width="340" height="260" rx="26" fill="var(--c-forest)" />
      <text x="180" y="34" text-anchor="middle" class="mbd-svgtekst" fill="var(--c-cream)">microcontroller</text>
      <!-- 25 lampjes -->
      <rect x="95" y="55" width="170" height="170" rx="14" fill="none" stroke="var(--c-sunflower)" stroke-width="5"
            class="mbd-ring" :class="{ 'is-zichtbaar': s >= 2 }" />
      <g fill="var(--c-cream)" opacity="0.8">
        <template v-for="r in 5" :key="r">
          <circle v-for="k in 5" :key="k" :cx="95 + 17 + (k - 1) * 34" :cy="55 + 17 + (r - 1) * 34" r="9" />
        </template>
      </g>
      <!-- knoppen -->
      <circle cx="52" cy="140" r="24" fill="var(--c-sage)" />
      <circle cx="308" cy="140" r="24" fill="var(--c-sage)" />
      <text x="52" y="148" text-anchor="middle" class="mbd-svgtekst" fill="var(--c-forest)">A</text>
      <text x="308" y="148" text-anchor="middle" class="mbd-svgtekst" fill="var(--c-forest)">B</text>
      <circle cx="52" cy="140" r="30" fill="none" stroke="var(--c-sage)" stroke-width="5"
              class="mbd-ring" :class="{ 'is-zichtbaar': s >= 1 }" />
      <circle cx="308" cy="140" r="30" fill="none" stroke="var(--c-sage)" stroke-width="5"
              class="mbd-ring" :class="{ 'is-zichtbaar': s >= 1 }" />
      <!-- chip met temperatuur, kompas, versnelling -->
      <rect x="150" y="236" width="60" height="26" rx="5" fill="var(--c-moss)" />
      <rect x="146" y="232" width="68" height="34" rx="7" fill="none" stroke="var(--c-sage)" stroke-width="5"
            class="mbd-ring" :class="{ 'is-zichtbaar': s >= 1 }" />
      <!-- pinnen -->
      <rect x="40" y="276" width="280" height="40" rx="6" fill="var(--c-sunflower)" opacity="0.35" />
      <g fill="var(--c-sunflower)">
        <rect x="70" y="276" width="34" height="40" rx="5" />
        <rect x="140" y="276" width="34" height="40" rx="5" />
        <rect x="210" y="276" width="34" height="40" rx="5" />
      </g>
      <g class="mbd-svgtekst" fill="var(--c-forest)" text-anchor="middle">
        <text x="87" y="302">0</text><text x="157" y="302">1</text><text x="227" y="302">2</text>
      </g>
      <rect x="34" y="272" width="292" height="48" rx="8" fill="none" stroke="var(--c-sunflower)" stroke-width="5"
            class="mbd-ring" :class="{ 'is-zichtbaar': s >= 3 }" />
    </svg>

    <ul class="mbd-lijst mbd-rechts" :class="{ 'is-zichtbaar': s >= 2 }">
      <li>25 lampjes</li>
      <li>luidspreker (v2)</li>
      <li :class="{ 'is-mist': s < 3 }">pinnen voor wat je zelf aansluit</li>
    </ul>
  </div>
</template>

<style>
.mbd { display: grid; grid-template-columns: 1fr 360px 1fr; gap: 24px; align-items: center; margin-top: 6px; }
.slidev-layout ul.mbd-lijst { list-style: none; padding: 0; margin: 0; opacity: 0; transition: opacity 0.3s; }
.slidev-layout ul.mbd-lijst.is-zichtbaar { opacity: 1; }
.slidev-layout ul.mbd-lijst li::before { display: none; }
.slidev-layout ul.mbd-lijst li { font-size: 24px; font-weight: 700; margin: 0 0 14px; padding: 6px 12px; border-radius: 8px; }
.slidev-layout ul.mbd-links li { background: var(--c-sage); color: var(--c-forest); text-align: right; }
.slidev-layout ul.mbd-rechts li { background: var(--c-sunflower); color: var(--c-forest); }
.slidev-layout ul.mbd-rechts li.is-mist { opacity: 0; }
.mbd-ring { opacity: 0; transition: opacity 0.3s; }
.mbd-ring.is-zichtbaar { opacity: 1; }
.mbd-svgtekst { font-family: var(--f-sans); font-size: 22px; font-weight: 900; }
@media (prefers-reduced-motion: reduce) {
  .mbd-lijst, .mbd-ring { transition: none; }
}
</style>
