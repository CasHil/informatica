<script setup lang="ts">
/**
 * Een HTTP-uitwisseling als gesprek tussen client (browser) en server, één klik per stap.
 * Klik 1: het verzoek. 2: de delen van het verzoek. 3: het antwoord. 4: de statusregel.
 * 5: de kopregels en de inhoud. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 5` op de slide. Met `vast` (een stapnummer) negeert het onderdeel de klikken
 * en toont altijd die stap.
 *
 *   <HttpGesprek />   <HttpGesprek :vast="3" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number; vast?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() =>
  props.vast !== undefined ? props.vast : Math.min(5, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const zinnen = [
  'De browser is de client. De server is de computer met de website.',
  'De browser stuurt een verzoek. Het is gewone tekst.',
  'Drie dingen staan erin: de methode, het pad en de host.',
  'De server stuurt een antwoord, ook gewone tekst. Eerste regel: de statusregel.',
  '200 betekent: gelukt. Daaronder staat wat de server nog meer weet over het antwoord.',
  'Na een lege regel komt de inhoud: de pagina zelf, als HTML.',
]
</script>

<template>
  <div class="hg">
    <div class="hg-kolommen">
      <div class="hg-kolom">
        <div class="hg-kop">Browser (client)</div>
        <pre class="hg-blok" :class="{ 'is-aan': stap >= 1 }"><span :class="{ 'is-merk': stap === 2 }">GET</span> <span :class="{ 'is-merk': stap === 2 }">/over.html</span> HTTP/1.1
<span :class="{ 'is-merk': stap === 2 }">Host: example.com</span>
Accept: text/html
</pre>
      </div>
      <div class="hg-kolom">
        <div class="hg-kop">Server</div>
        <pre class="hg-blok" :class="{ 'is-aan': stap >= 3 }"><span :class="{ 'is-merk': stap === 4 }">HTTP/1.1 200 OK</span>
<span :class="{ 'is-sage': stap === 5 }">Content-Type: text/html
Content-Length: 1256</span>

<span :class="{ 'is-merk': stap === 5 }">&lt;!doctype html&gt;
&lt;html&gt;&lt;head&gt;
&lt;title&gt;Over ons&lt;/title&gt; ...</span></pre>
      </div>
    </div>
    <p class="hg-zin">{{ zinnen[stap] }}</p>
  </div>
</template>

<style>
.hg { margin-top: 8px; }
.hg-kolommen { display: flex; gap: 32px; align-items: flex-start; }
.hg-kolom { flex: 1; min-width: 0; }
.hg-kop { font-size: 20px; font-weight: 700; color: var(--c-moss); margin-bottom: 6px; }
.slidev-layout pre.hg-blok {
  font-family: var(--f-mono);
  font-size: 18px;
  line-height: 1.5;
  background: var(--c-track);
  border-radius: var(--r-sm);
  padding: 12px 16px;
  margin: 0;
  min-height: 190px;
  opacity: 0;
  transition: opacity 0.4s ease;
  white-space: pre;
  overflow: hidden;
}
.slidev-layout pre.hg-blok.is-aan { opacity: 1; }
.hg-blok span { border-radius: 4px; transition: background-color 0.3s ease; }
.hg-blok span.is-merk { background: var(--c-sunflower); }
.hg-blok span.is-sage { background: var(--c-sage); }
.slidev-layout p.hg-zin { font-size: 24px; margin-top: 22px; min-height: 2.7em; max-width: 820px; }
</style>
