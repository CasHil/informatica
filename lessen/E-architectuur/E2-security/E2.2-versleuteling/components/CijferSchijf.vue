<script setup lang="ts">
/**
 * Caesar-code ontsleutelen, bediend door de docent. Boven staat het alfabet van het
 * versleutelde bericht, daaronder wat elke letter wordt bij de gekozen sleutel.
 * Met + en - stap je door de sleutels; "Probeer alle 25" laat alle uitkomsten zien.
 * Dit onderdeel hangt niet aan het kliknummer: bedien het in het venster van de klas.
 */
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{ tekst?: string }>(), { tekst: 'DL LALU WPGGH IPQ ZHT' })

const ALFABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const sleutel = ref(0)
const alles = ref(false)

function ontsleutel(t: string, k: number) {
  return [...t].map((c) => {
    const i = ALFABET.indexOf(c)
    return i < 0 ? c : ALFABET[(i - k + 26) % 26]
  }).join('')
}

const uitkomst = computed(() => ontsleutel(props.tekst, sleutel.value))
const onder = computed(() => [...ALFABET].map((_, i) => ALFABET[(i - sleutel.value + 26) % 26]))
const lijst = computed(() => Array.from({ length: 25 }, (_, i) => ({ k: i + 1, t: ontsleutel(props.tekst, i + 1) })))
const gebruikt = computed(() => new Set([...props.tekst]))
function stap(d: number) {
  sleutel.value = (sleutel.value + d + 26) % 26
}
</script>

<template>
  <div class="cs">
    <p class="cs-bericht">{{ tekst }}</p>
    <div v-if="!alles" class="cs-strip">
      <div class="cs-regel">
        <span class="cs-etiket">versleuteld</span>
        <span v-for="(l, i) in ALFABET" :key="i" class="cs-letter" :class="{ 'is-gebruikt': gebruikt.has(l) }">{{ l }}</span>
      </div>
      <div class="cs-regel">
        <span class="cs-etiket">gewone letter</span>
        <span v-for="(l, i) in onder" :key="i" class="cs-letter is-onder">{{ l }}</span>
      </div>
    </div>
    <div v-else class="cs-lijst">
      <p v-for="r in lijst" :key="r.k"><b>{{ r.k }}</b> {{ r.t }}</p>
    </div>
    <p v-if="!alles" class="cs-uit">Sleutel <b>{{ sleutel }}</b>: {{ uitkomst }}</p>
    <div class="cs-knoppen">
      <button class="les-knop" @click="stap(-1)">Sleutel min 1</button>
      <button class="les-knop" @click="stap(1)">Sleutel plus 1</button>
      <button class="les-knop is-stil" @click="alles = !alles">{{ alles ? 'Terug naar de strook' : 'Probeer alle 25' }}</button>
    </div>
  </div>
</template>

<style>
.cs-bericht { font-family: var(--f-mono); font-size: 30px; font-weight: 700; letter-spacing: 0.06em; margin: 4px 0 10px; }
.cs-strip { width: 880px; }
.cs-regel { display: flex; align-items: center; margin-bottom: 6px; }
.cs-etiket { width: 130px; font-size: 18px; color: var(--c-moss); }
.cs-letter {
  width: 28px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--f-mono);
  font-size: 20px;
  font-weight: 700;
  background: var(--c-sage);
  border-radius: 4px;
  margin-right: 2px;
  transition: background-color 0.3s ease;
}
.cs-letter.is-gebruikt { background: var(--c-sunflower); }
.cs-letter.is-onder { background: var(--c-forest); color: var(--c-cream); }
.slidev-layout p.cs-uit { font-family: var(--f-mono); font-size: 28px; margin: 12px 0 10px; }
.cs-knoppen { display: flex; gap: 12px; }
.cs-lijst { columns: 2; column-gap: 40px; width: 700px; }
.slidev-layout .cs-lijst p { font-family: var(--f-mono); font-size: 19px; margin: 0; line-height: 1.5; break-inside: avoid; }
.cs-lijst b { display: inline-block; width: 36px; color: var(--c-moss); }
</style>
