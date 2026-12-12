<script setup lang="ts">
/**
 * Dezelfde feiten over vier verzonnen klanten, eerst als tabel (gestructureerd) en daarna
 * als losse tekst (ongestructureerd). De vraag is steeds: wie kocht een tent?
 *
 * Klik 0: de tabel; een computer vindt het antwoord direct in de kolom 'koopt'.
 * Klik 1: dezelfde feiten als berichten; zoeken op het woord 'tent' mist er een.
 * Klik 2: wat een programma moet doen om uit tekst een tabel te maken.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 2` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(2, Math.max(0, $clicks.value ?? 0)))

interface Klant { naam: string; plaats: string; koopt: string; tekst: string; tentWoord: boolean }
const klanten: Klant[] = [
  { naam: 'Mila', plaats: 'Oostwijk', koopt: 'tent', tekst: 'Eindelijk een tent besteld voor de zomer!', tentWoord: true },
  { naam: 'Sven', plaats: 'Zuidveen', koopt: 'rugzak', tekst: 'Nieuwe rugzak gehaald, genoeg ruimte voor drie dagen.', tentWoord: false },
  { naam: 'Lotte', plaats: 'Oostwijk', koopt: 'tent', tekst: 'Mijn kampeerspullen zijn onderweg: een tent voor twee en een slaapzak.', tentWoord: true },
  { naam: 'Daan', plaats: 'Noordwaard', koopt: 'tent', tekst: 'Een onderkomen voor het festival geregeld. Slapen in het veld dus.', tentWoord: false },
]
const echt = klanten.filter((k) => k.koopt === 'tent').length
const gevonden = klanten.filter((k) => k.tentWoord).length

const zin = computed(() => {
  if (stap.value === 0) return `Een tabel heeft vaste kolommen. De vraag “wie kocht een tent?” is een kwestie van de kolom koopt bekijken: ${echt} klanten. Een programma doet dat in een oogwenk, ook bij miljoenen rijen. Zo’n ordening heet gestructureerd.`
  if (stap.value === 1) return `Dezelfde feiten als tekst, zoals mensen ze schrijven. Zoeken op het woord tent vindt ${gevonden} van de ${echt} kopers: wie “kampeerspullen” of “onderkomen” schrijft, glipt erdoor. Tekst heeft geen vaste kolommen: het is ongestructureerd. Foto’s en spraak ook.`
  return 'Om uit tekst, foto’s of spraak iets te kunnen tellen, moet een programma de feiten er eerst uit halen: wie, wat, waar. Big data is zeer veel van beide soorten bij elkaar, met genoeg rekenkracht om er verbanden in te vinden.'
})
</script>

<template>
  <div class="ds">
    <div v-if="stap === 0" class="ds-blok">
      <div class="ds-titel">Gestructureerd: een tabel</div>
      <div class="ds-tab">
        <div class="ds-h">naam</div><div class="ds-h">plaats</div><div class="ds-h">koopt</div>
        <template v-for="k in klanten" :key="k.naam">
          <div>{{ k.naam }}</div><div>{{ k.plaats }}</div><div :class="{ 'is-treffer': k.koopt === 'tent' }">{{ k.koopt }}</div>
        </template>
      </div>
    </div>
    <div v-else-if="stap === 1" class="ds-blok">
      <div class="ds-titel">Ongestructureerd: tekst</div>
      <div v-for="k in klanten" :key="k.naam" class="ds-msg" :class="{ 'is-treffer': k.tentWoord, 'is-gemist': !k.tentWoord && k.koopt === 'tent' }">
        <b>{{ k.naam }}:</b> {{ k.tekst }}
        <span v-if="!k.tentWoord && k.koopt === 'tent'" class="ds-label">kocht ook een tent, maar het woord staat er niet</span>
      </div>
    </div>
    <div v-else class="ds-blok ds-stappen">
      <div class="ds-titel">Van tekst naar tabel</div>
      <div v-for="k in klanten" :key="k.naam" class="ds-omz">
        <span class="ds-van">{{ k.tekst }}</span><span class="ds-pijl">naar</span><span class="ds-naar">{{ k.naam }}, {{ k.plaats }}, {{ k.koopt }}</span>
      </div>
    </div>
    <p class="ds-zin">{{ zin }}</p>
  </div>
</template>

<style scoped>
.ds { font-size: 17px; }
.ds-blok { background: #EDE5D0; border-radius: var(--r-sm); padding: 10px 14px; min-height: 200px; }
.ds-titel { font-weight: 900; color: var(--c-forest); font-size: 20px; margin-bottom: 4px; }
.ds-tab { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 2px 14px; }
.ds-h { font-weight: 700; color: var(--c-moss); border-bottom: 2px solid var(--c-forest); }
.is-treffer { background: var(--c-sunflower); color: var(--c-ink); font-weight: 700; border-radius: 4px; padding: 0 6px; }
.ds-msg { border-top: 1px solid var(--c-sage); padding: 3px 0; }
.ds-msg.is-treffer { padding: 3px 6px; }
.ds-msg.is-gemist { background: var(--c-sage); border-radius: 4px; padding: 3px 6px; }
.ds-label { display: block; font-size: 15px; color: var(--c-moss); font-weight: 700; }
.ds-omz { display: grid; grid-template-columns: 1fr 50px 250px; gap: 8px; align-items: center; border-top: 1px solid var(--c-sage); padding: 2px 0; font-size: 16px; }
.ds-pijl { color: var(--c-moss); text-align: center; font-weight: 700; }
.ds-naar { font-weight: 700; color: var(--c-forest); }
.ds-zin { margin-top: 8px; font-size: 18px; color: var(--c-forest); font-weight: 700; }
</style>
