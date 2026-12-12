<script setup lang="ts">
/**
 * De helling meten met twee fouten, één klik per regel:
 * 1 de fout bij a = 0, 2 de fout bij a = 0,01, 3 het verschil, 4 het verschil gedeeld
 * door het stapje. Rechts een driehoek (niet op schaal). Het beeld hangt alleen af van
 * het kliknummer. Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const n = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), 4))

const UREN = [1, 2, 3, 4, 5, 6, 7, 8]
const CIJFERS = [3.5, 4.5, 4.0, 6.0, 6.5, 6.0, 8.0, 8.5]
const fout = (a: number) => UREN.reduce((s, x, i) => s + (a * x + 2.7 - CIJFERS[i]) ** 2, 0)
const f0 = Math.round(fout(0) * 100) / 100
const f1 = Math.round(fout(0.01) * 100) / 100
const verschil = Math.round((f1 - f0) * 100) / 100
const helling = Math.round(verschil / 0.01)
const nl = (v: number) => v.toFixed(2).replace('.', ',').replace('-', '−')
</script>

<template>
  <div class="hm">
    <div class="hm-regels">
      <div class="hm-regel" :class="{ 'is-open': n >= 1 }"><span>fout bij a = 0</span><b>{{ nl(f0) }}</b></div>
      <div class="hm-regel" :class="{ 'is-open': n >= 2 }"><span>fout bij a = 0,01</span><b>{{ nl(f1) }}</b></div>
      <div class="hm-regel" :class="{ 'is-open': n >= 3 }"><span>verschil</span><b>{{ nl(verschil) }}</b></div>
      <div class="hm-regel is-groot" :class="{ 'is-open': n >= 4 }"><span>helling (verschil : 0,01)</span><b>{{ String(helling).replace('-', '−') }}</b></div>
    </div>
    <svg viewBox="0 0 340 220" class="hm-plaat" role="img" aria-label="Driehoek: 0,01 naar rechts, de fout daalt 2,86">
      <g :class="{ 'is-open': n >= 2 }" class="hm-driehoek">
        <line x1="40" y1="40" x2="260" y2="40" class="hm-been" />
        <line x1="260" y1="40" x2="260" y2="170" class="hm-been" />
        <line x1="40" y1="40" x2="260" y2="170" class="hm-schuin" />
        <text x="150" y="30" text-anchor="middle" class="hm-t1">0,01 naar rechts</text>
        <text x="268" y="112" class="hm-t2" :class="{ 'is-open': n >= 3 }">{{ nl(verschil) }}</text>
      </g>
      <circle cx="40" cy="40" r="7" class="hm-punt" :class="{ 'is-open': n >= 1 }" />
      <circle cx="260" cy="170" r="7" class="hm-punt" :class="{ 'is-open': n >= 2 }" />
      <text x="150" y="210" text-anchor="middle" class="hm-klein">niet op schaal</text>
    </svg>
  </div>
</template>

<style>
.hm { display: grid; grid-template-columns: 1fr 340px; gap: 30px; align-items: center; margin-top: 14px; }
.hm-regels { display: flex; flex-direction: column; gap: 14px; font-size: 28px; }
.hm-regel { display: flex; justify-content: space-between; border-bottom: 1px solid var(--c-sage); padding-bottom: 5px; opacity: 0; transition: opacity 0.4s; }
.hm-regel.is-open { opacity: 1; }
.hm-regel b { font-variant-numeric: tabular-nums; color: var(--c-forest); }
.hm-regel.is-groot b { background: var(--c-sunflower); color: var(--c-ink); padding: 0 14px; border-radius: var(--r-sm); }
.hm-plaat { width: 340px; height: auto; }
.hm-driehoek, .hm-punt, .hm-t2 { opacity: 0; transition: opacity 0.4s; }
.hm-driehoek.is-open, .hm-punt.is-open, .hm-t2.is-open { opacity: 1; }
.hm-been { stroke: var(--c-moss); stroke-width: 3; stroke-dasharray: 6 6; }
.hm-schuin { stroke: var(--c-forest); stroke-width: 5; stroke-linecap: round; }
.hm-punt { fill: var(--c-sunflower); stroke: var(--c-ink); stroke-width: 2; }
.hm-t1, .hm-t2 { fill: var(--c-forest); font-size: 18px; font-family: var(--f-sans); font-weight: 700; }
.hm-klein { fill: var(--c-moss); font-size: 14px; font-family: var(--f-sans); }
@container dia (max-width: 700px) {
  .hm { grid-template-columns: minmax(0, 1fr); gap: 14px; }
  .hm-plaat { width: 100%; max-width: 400px; }
  .hm-klein { font-size: 15px; }
  .hm-regels { font-size: 26px; }
}
</style>
