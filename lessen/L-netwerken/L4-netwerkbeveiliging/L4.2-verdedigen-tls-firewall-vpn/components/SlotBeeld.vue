<script setup lang="ts">
/**
 * Het slotje in de adresbalk, in vier stappen.
 * Klik 0: alleen het slotje. Klik 1: versleuteld. Klik 2: niet veranderd.
 * Klik 3: de naam klopt (certificaat). Klik 4: wat het slotje niet zegt.
 * Het beeld hangt alleen aan het kliknummer. Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
const { $clicks } = useSlideContext()
const n = computed(() => Math.min(4, $clicks.value ?? 0))
const adres = computed(() => (n.value === 4 ? 'inlog-bank-sam.example' : 'bank-van-sam.example'))
const regels = [
  { kop: 'Versleuteld', tekst: 'Een tussenman ziet alleen onzin. (tegen lezen)' },
  { kop: 'Niet veranderd', tekst: 'De ontvanger merkt dat een pakketje is veranderd. (tegen veranderen)' },
  { kop: 'De naam klopt', tekst: 'Een certificaat bewijst dat deze sleutel bij deze naam hoort. (tegen vervalsen)' },
  { kop: 'Niet beloofd', tekst: 'Of de site te vertrouwen is. Ook een nepsite kan een slotje hebben.' },
]
</script>

<template>
  <div class="sb">
    <div class="sb-balk">
      <span class="sb-slot">&#128274;</span>
      <span class="sb-adres">https://{{ adres }}</span>
    </div>
    <ol class="sb-lijst">
      <li v-for="(r, i) in regels" :key="i" :class="{ 'is-zicht': n > i, 'is-nu': n === i + 1, 'is-niet': i === 3 }">
        <strong>{{ r.kop }}</strong> {{ r.tekst }}
      </li>
    </ol>
  </div>
</template>

<style>
.sb { margin-top: 6px; }
.sb-balk { display: flex; align-items: center; gap: 12px; width: 640px; padding: 10px 18px; border-radius: 40px; background: var(--c-cream); box-shadow: inset 0 0 0 3px var(--c-forest); font-size: 26px; }
.sb-slot { font-size: 28px; }
.sb-adres { font-weight: 700; }
.slidev-layout ol.sb-lijst { list-style: none; padding: 0; margin: 14px 0 0; }
.slidev-layout ol.sb-lijst > li { font-size: 22px; margin: 0 0 6px; padding: 6px 12px; border-radius: 6px; opacity: 0; transition: opacity 0.3s; }
.slidev-layout ol.sb-lijst > li.is-zicht { opacity: 1; }
.slidev-layout ol.sb-lijst > li.is-nu { background: var(--c-sage); }
.slidev-layout ol.sb-lijst > li.is-niet.is-nu { background: var(--c-sunflower); }
@media (prefers-reduced-motion: reduce) { .slidev-layout ol.sb-lijst > li { transition: none; } }
@container dia (max-width: 700px) {
  .sb-balk { width: 100%; box-sizing: border-box; padding: 10px 14px; }
  .sb-adres { overflow-wrap: anywhere; }
}
</style>
