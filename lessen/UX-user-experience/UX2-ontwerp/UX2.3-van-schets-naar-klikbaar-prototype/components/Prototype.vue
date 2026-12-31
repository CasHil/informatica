<script setup lang="ts">
/**
 * Het klikbare prototype van Fietsklaar: schermen met knoppen, en de code erachter.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   fase="pad"      (clicks: 3)  klik 0 scherm start, klik 1 scherm tijd, klik 2 scherm gegevens,
 *                                klik 3 tik op Bevestig: er gebeurt niets
 *   fase="code"     (clicks: 3)  de knop en het scherm naast elkaar; klik 1 de twee namen,
 *                                klik 2 "niet gelijk", klik 3 de knop is gerepareerd
 *   fase="scherm"   (clicks: 2)  een scherm en zijn code; klik 1 de naam, klik 2 de tekst
 *   fase="knop"     (clicks: 3)  twee schermen en de code van een knop; klik 1 de naam achter #,
 *                                klik 2 de pijl naar het scherm, klik 3 "de pijl tussen twee schermen"
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = defineProps<{ fase: 'pad' | 'code' | 'scherm' | 'knop' }>()
const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))

type Item = { k: 'rij' | 'knop' | 'stil' | 'tekst'; t: string; hot?: boolean }
const S: Record<string, { titel: string; items: Item[] }> = {
  start: { titel: 'Fietsklaar', items: [
    { k: 'tekst', t: 'Fiets stuk? Maak een afspraak.' },
    { k: 'knop', t: 'Afspraak maken' },
  ] },
  tijd: { titel: 'Kies een tijd', items: [
    { k: 'knop', t: 'Woensdag 16:00' },
    { k: 'knop', t: 'Donderdag 10:00' },
    { k: 'stil', t: 'Terug' },
  ] },
  gegevens: { titel: 'Wat is er stuk?', items: [
    { k: 'rij', t: 'Je naam: Noor' },
    { k: 'rij', t: 'Probleem: lekke band' },
    { k: 'knop', t: 'Bevestig' },
    { k: 'stil', t: 'Andere tijd kiezen' },
  ] },
}
const padScherm = computed(() => ['start', 'tijd', 'gegevens', 'gegevens'][Math.min(3, klik.value)])
const padTik = computed(() => ['', 'Afspraak maken', 'Woensdag 16:00', 'Bevestig'])
const tikken = computed(() => padTik.value.slice(1, klik.value + 1))
const hotTekst = computed(() => '')  // de klas zegt waar de docent tikt: geen hint vooraf
</script>

<template>
  <!-- pad: de klas zegt waar de docent moet tikken -->
  <div v-if="fase === 'pad'" class="pt">
    <div class="pt-tel">
      <div class="pt-kop">{{ S[padScherm].titel }}</div>
      <div v-for="(it, j) in S[padScherm].items" :key="j" class="pt-item" :class="['k-' + it.k, { 'is-hot': it.t === hotTekst }]">{{ it.t }}</div>
    </div>
    <div class="pt-zij">
      <b>Tikken tot nu toe</b>
      <ol><li v-for="(t, i) in tikken" :key="i">{{ t }}</li></ol>
      <p class="pt-niets" :class="{ 'is-zicht': klik >= 3 }">Er gebeurt niets.</p>
    </div>
  </div>

  <!-- code: de knop wijst naar een naam die niet bestaat -->
  <div v-else-if="fase === 'code'" class="pt pt-code">
    <div class="pt-blok">
      <b>De knop</b>
      <pre><code>&lt;a class="knop" href="#<span :class="{ 'is-naam': klik >= 1 && klik < 3, 'is-goed': klik >= 3 }">{{ klik >= 3 ? 'klaar' : 'bevestigd' }}</span>"&gt;Bevestig&lt;/a&gt;</code></pre>
    </div>
    <div class="pt-blok">
      <b>Het scherm waar hij heen moet</b>
      <pre><code>&lt;section class="scherm" id="<span :class="{ 'is-naam': klik >= 1 && klik < 3, 'is-goed': klik >= 3 }">klaar</span>"&gt;
  &lt;h1&gt;Gelukt&lt;/h1&gt;
  ...
&lt;/section&gt;</code></pre>
    </div>
    <p class="pt-zin" :class="{ 'is-zicht': klik >= 2 }">{{ klik >= 3 ? 'De namen zijn gelijk: de knop werkt.' : 'De namen zijn niet gelijk. De knop wijst naar niets.' }}</p>
  </div>

  <!-- scherm: een scherm is een blok met een naam -->
  <div v-else-if="fase === 'scherm'" class="pt">
    <div class="pt-tel">
      <div class="pt-kop">{{ S.tijd.titel }}</div>
      <div v-for="(it, j) in S.tijd.items" :key="j" class="pt-item" :class="'k-' + it.k">{{ it.t }}</div>
    </div>
    <div class="pt-blok pt-groot">
      <pre><code>&lt;section class="scherm" id="<span :class="{ 'is-naam': klik === 1 }">tijd</span>"&gt;
  &lt;h1&gt;<span :class="{ 'is-tekst': klik === 2 }">Kies een tijd</span>&lt;/h1&gt;
  &lt;a class="knop" href="#gegevens"&gt;<span :class="{ 'is-tekst': klik === 2 }">Woensdag 16:00</span>&lt;/a&gt;
  &lt;a class="knop" href="#gegevens"&gt;<span :class="{ 'is-tekst': klik === 2 }">Donderdag 10:00</span>&lt;/a&gt;
  &lt;a class="knop stil" href="#start"&gt;<span :class="{ 'is-tekst': klik === 2 }">Terug</span>&lt;/a&gt;
&lt;/section&gt;</code></pre>
      <p class="pt-zin is-zicht">{{ klik === 1 ? 'id is de naam van het scherm.' : klik === 2 ? 'De tekst tussen > en < mag je aanpassen.' : '' }}&nbsp;</p>
    </div>
  </div>

  <!-- knop: de pijl tussen twee schermen -->
  <div v-else class="pt pt-knop">
    <div class="pt-tel pt-klein">
      <div class="pt-kop">{{ S.tijd.titel }}</div>
      <div v-for="(it, j) in S.tijd.items" :key="j" class="pt-item" :class="['k-' + it.k, { 'is-hot': it.t === 'Woensdag 16:00' && klik >= 1 }]">{{ it.t }}</div>
    </div>
    <div class="pt-pijl" :class="{ 'is-zicht': klik >= 2 }">&rarr;</div>
    <div class="pt-tel pt-klein" :class="{ 'is-mark': klik >= 2 }">
      <div class="pt-kop">{{ S.gegevens.titel }}</div>
      <div v-for="(it, j) in S.gegevens.items" :key="j" class="pt-item" :class="'k-' + it.k">{{ it.t }}</div>
    </div>
    <div class="pt-blok pt-rest">
      <pre><code>&lt;a class="knop" href="#<span :class="{ 'is-naam': klik >= 1 }">gegevens</span>"&gt;
  Woensdag 16:00
&lt;/a&gt;</code></pre>
      <pre v-if="klik >= 2"><code>&lt;section id="<span class="is-naam">gegevens</span>"&gt;</code></pre>
      <p class="pt-zin" :class="{ 'is-zicht': klik >= 3 }">Dit is de pijl tussen twee schermen.</p>
    </div>
  </div>
</template>

<style>
.pt { display: flex; gap: 28px; align-items: flex-start; margin-top: 6px; }
.pt-tel { width: 230px; height: 320px; border: 3px solid var(--c-forest); border-radius: 14px; overflow: hidden; background: var(--c-cream); flex: none; transition: box-shadow 0.4s; }
.pt-tel.pt-klein { width: 190px; height: 280px; }
.pt-tel.is-mark { box-shadow: 0 0 0 4px var(--c-sunflower); }
.pt-kop { background: var(--c-forest); color: var(--c-cream); font-size: 18px; font-weight: 700; padding: 8px 10px; }
.pt-item { margin: 8px 10px 0; font-size: 17px; line-height: 1.2; }
.pt-item.k-rij { background: var(--c-track); border-radius: 4px; padding: 6px 8px; }
.pt-item.k-knop { background: var(--c-forest); color: var(--c-cream); border-radius: 6px; padding: 8px; text-align: center; font-weight: 700; }
.pt-item.k-stil { border: 2px solid var(--c-forest); color: var(--c-forest); border-radius: 6px; padding: 6px 8px; text-align: center; font-weight: 700; }
.pt-item.is-hot { box-shadow: 0 0 0 4px var(--c-sunflower); }
.pt-zij { font-size: 22px; }
.pt-zij ol { margin: 8px 0 0; }
.slidev-layout p.pt-niets { font-size: 28px; font-weight: 900; margin: 14px 0 0; opacity: 0; transition: opacity 0.4s; }
.slidev-layout p.pt-niets.is-zicht { opacity: 1; }
.pt-code { flex-direction: column; gap: 14px; }
.pt-blok b { display: block; font-size: 18px; color: var(--c-moss); margin-bottom: 4px; }
.pt-blok pre { margin: 0 0 8px; background: var(--c-track); border-radius: var(--r-sm); padding: 12px 16px; font-family: var(--f-mono); font-size: 19px; line-height: 1.4; }
.pt-groot pre { font-size: 17px; }
.pt-blok .is-naam, .pt-blok .is-tekst { background: var(--c-sunflower); border-radius: 3px; padding: 0 2px; }
.pt-blok .is-goed { background: var(--c-sage); border-radius: 3px; padding: 0 2px; }
.slidev-layout p.pt-zin { font-size: 24px; margin: 8px 0 0; opacity: 0; transition: opacity 0.4s; }
.slidev-layout p.pt-zin.is-zicht { opacity: 1; }
.pt-knop { gap: 14px; }
.pt-pijl { font-size: 44px; align-self: center; color: var(--c-forest); opacity: 0; transition: opacity 0.4s; }
.pt-pijl.is-zicht { opacity: 1; }
.pt-rest { flex: 1; min-width: 0; }
.pt-knop .pt-blok pre { font-size: 17px; }
@media (prefers-reduced-motion: reduce) { .pt-tel, .pt-pijl, .pt-zin, .pt-niets { transition: none; } }
@container dia (max-width: 700px) {
.pt { flex-direction: column; gap: 14px; }
.pt-blok pre { font-size: 16px; white-space: pre-wrap; overflow-wrap: anywhere; padding: 10px 12px; }
.pt-groot pre { font-size: 16px; }
.pt-knop { flex-direction: row; flex-wrap: wrap; gap: 10px; }
.pt-tel.pt-klein { width: 160px; height: 330px; }
.pt-pijl { font-size: 34px; }
.pt-rest { flex: 1 1 100%; }
}
</style>
