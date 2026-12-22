<script setup lang="ts">
/**
 * De laadvolgorde van een webpagina, zoals het tabblad Netwerk van een browser:
 * eerst DNS en de HTML, pas daarna de bestanden die in de HTML genoemd worden.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

// start en duur in tijdvakken van 0 tot 7; klik = vanaf welke stap de rij zichtbaar is
const rijen = [
  { naam: 'DNS: www.example.nl', code: '', start: 0, duur: 1, vanaf: 1, soort: 'dns' },
  { naam: 'GET /nieuws.html', code: '200', start: 1, duur: 2, vanaf: 2, soort: 'html' },
  { naam: 'GET /stijl.css', code: '200', start: 3, duur: 1, vanaf: 3, soort: 'rest' },
  { naam: 'GET /logo.png', code: '200', start: 3, duur: 2, vanaf: 3, soort: 'rest' },
  { naam: 'GET /foto.jpg', code: '200', start: 3, duur: 3, vanaf: 3, soort: 'rest' },
]
const zinnen = [
  'Je typt www.example.nl/nieuws.html. Wat doet de browser?',
  'Eerst DNS: de naam wordt een adres. Dat is nog geen HTTP-verzoek.',
  'Dan het verzoek om de HTML. De browser leest die pas als hij binnen is.',
  'In de HTML staan drie bestanden. Voor elk stuurt de browser een nieuw verzoek.',
  'Alles is binnen: de pagina is compleet. De tekst zag je vaak al eerder. Eén pagina, vier verzoeken.',
]
const kolom = 100
</script>

<template>
  <div class="wv">
    <div class="wv-tabel">
      <div v-for="(r, i) in rijen" :key="i" class="wv-rij" :class="{ 'is-aan': stap >= r.vanaf }">
        <div class="wv-naam">{{ r.naam }}</div>
        <div class="wv-code">{{ r.code }}</div>
        <div class="wv-baan">
          <div
            class="wv-balk" :class="'is-' + r.soort"
            :style="{ left: `${(r.start / 7) * 100}%`, width: `${(r.duur / 7) * 100}%` }"
          />
        </div>
      </div>
      <div class="wv-rij wv-klaar" :class="{ 'is-aan': stap >= 4 }">
        <div class="wv-naam">Pagina compleet</div>
        <div class="wv-code" />
        <div class="wv-baan"><div class="wv-streep" :style="{ left: `${(6 / 7) * 100}%` }" /></div>
      </div>
    </div>
    <p class="wv-zin">{{ zinnen[stap] }}</p>
  </div>
</template>

<style>
.wv { margin-top: 10px; }
.wv-tabel { display: flex; flex-direction: column; gap: 10px; }
.wv-rij { display: flex; align-items: center; gap: 12px; }
.wv-rij:not(.is-aan) .wv-naam, .wv-rij:not(.is-aan) .wv-code { color: #5F5D84; font-weight: 400; }
.wv-rij:not(.is-aan) .wv-balk { background: transparent; outline: 2px dashed #5F5D84; outline-offset: -2px; }
.wv-rij:not(.is-aan) .wv-streep { opacity: 0; }
.wv-naam { width: 260px; font-family: var(--f-mono); font-size: 20px; font-weight: 700; flex: none; }
.wv-code { width: 56px; font-size: 20px; font-weight: 700; color: var(--c-moss); flex: none; }
.wv-baan { position: relative; flex: 1; height: 28px; background: transparent; border-bottom: 1px solid var(--c-sage); }
.wv-balk { position: absolute; top: 2px; height: 24px; border-radius: 4px; }
.wv-balk.is-dns { background: var(--c-sage); }
.wv-balk.is-html { background: var(--c-forest); }
.wv-balk.is-rest { background: var(--c-moss); }
.wv-streep { position: absolute; top: 0; width: 5px; height: 28px; background: var(--c-sunflower); border-radius: 2px; }
.slidev-layout p.wv-zin { margin-top: 26px; font-size: 24px; min-height: 2.7em; max-width: 820px; }
</style>
