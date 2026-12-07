<script setup lang="ts">
/**
 * De vier lagen van buiten naar binnen: de naam, het protocol en wat de kop van die laag bevat.
 * Elke klik toont de volgende laag. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const rijen = [
  { laag: 'Verbinding', protocol: 'wifi of kabel', kop: 'Van en naar de volgende buur' },
  { laag: 'Internet', protocol: 'IP', kop: 'Van en aan: het adres' },
  { laag: 'Transport', protocol: 'TCP', kop: 'Poorten en stuknummer' },
  { laag: 'Toepassing', protocol: 'HTTP', kop: 'Het bericht zelf' },
]
</script>

<template>
  <div class="lt">
    <div class="lt-rij lt-kop">
      <span>Laag</span><span>Protocol</span><span>De kop bevat</span>
    </div>
    <div v-for="(r, i) in rijen" :key="i" class="lt-rij" :class="{ 'is-open': stap > i, 'is-nu': stap === i + 1 }">
      <span class="lt-laag">{{ r.laag }}</span>
      <span class="lt-protocol">{{ r.protocol }}</span>
      <span>{{ r.kop }}</span>
    </div>
  </div>
</template>

<style>
.lt { margin-top: 14px; display: flex; flex-direction: column; gap: 10px; }
.lt-rij {
  display: grid;
  grid-template-columns: 210px 220px 1fr;
  align-items: center;
  height: 56px;
  padding: 0 16px;
  font-size: 26px;
  border-radius: var(--r-sm);
  opacity: 0;
  background: var(--c-sage);
  transition: opacity 0.3s ease, background-color 0.3s ease;
}
.lt-rij.lt-kop { opacity: 1; background: none; font-size: 20px; font-weight: 900; color: var(--c-moss); height: 32px; }
.lt-rij.is-open { opacity: 1; }
.lt-rij.is-nu { background: var(--c-sunflower); }
.lt-laag { font-weight: 900; color: var(--c-forest); }
.lt-rij.is-nu .lt-laag { color: var(--c-ink); }
.lt-protocol { font-family: var(--f-mono); font-weight: 700; }
</style>
