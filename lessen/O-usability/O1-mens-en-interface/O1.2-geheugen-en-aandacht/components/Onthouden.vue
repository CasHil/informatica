<script setup lang="ts">
/**
 * Geheugenspel voor de ontdekking. Twee rijen van 11 letters: de eerste is willekeurig,
 * de tweede bestaat uit vier bekende afkortingen (USB, TV, DVD, GPS) zonder spaties.
 * De docent kiest een rij en klikt "Toon": de rij staat zeven seconden zichtbaar en
 * verdwijnt dan. "Antwoord" laat de rij weer zien, met de brokken gemarkeerd.
 * Het bord is niet te hervatten met terug-klikken; het is een interactief onderdeel.
 */
import { computed, onBeforeUnmount, ref } from 'vue'

const rijen = [
  { naam: 'Rij 1', tekst: 'KQZBHWLXNVR', brokken: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1] },
  { naam: 'Rij 2', tekst: 'USBTVDVDGPS', brokken: [3, 2, 3, 3] },
]
const gekozen = ref(0)
const toestand = ref<'klaar' | 'toon' | 'weg' | 'antwoord'>('klaar')
const rest = ref(0)
let id: ReturnType<typeof setInterval> | undefined

const rij = computed(() => rijen[gekozen.value])
const stukken = computed(() => {
  const uit: string[] = []
  let pos = 0
  for (const n of rij.value.brokken) {
    uit.push(rij.value.tekst.slice(pos, pos + n))
    pos += n
  }
  return uit
})

function kies(i: number) {
  clearInterval(id)
  gekozen.value = i
  toestand.value = 'klaar'
}
function toon() {
  clearInterval(id)
  toestand.value = 'toon'
  rest.value = 7
  id = setInterval(() => {
    rest.value--
    if (rest.value <= 0) {
      clearInterval(id)
      toestand.value = 'weg'
    }
  }, 1000)
}
onBeforeUnmount(() => clearInterval(id))
</script>

<template>
  <div class="onth">
    <div class="onth-rij">
      <button v-for="(r, i) in rijen" :key="i" class="les-knop" :class="{ 'is-stil': i !== gekozen }" @click.stop="kies(i)">{{ r.naam }}</button>
      <span class="onth-ruimte" />
      <button class="les-knop" @click.stop="toon()">Toon</button>
      <button class="les-knop is-stil" @click.stop="toestand = 'antwoord'">Antwoord</button>
    </div>
    <div class="onth-bord">
      <p v-if="toestand === 'klaar'" class="onth-hint">Kijk goed. Je hebt zeven seconden.</p>
      <p v-else-if="toestand === 'toon'" class="onth-tekst">{{ rij.tekst }}</p>
      <p v-else-if="toestand === 'weg'" class="onth-hint">Schrijf op wat je nog weet.</p>
      <p v-else class="onth-tekst onth-antw">
        <span v-for="(s, i) in stukken" :key="i" class="onth-brok">{{ s }}</span>
      </p>
    </div>
    <p class="les-bijschrift" style="margin: 0">{{ toestand === 'toon' ? rest + ' s' : ' ' }}</p>
  </div>
</template>

<style>
.onth { display: flex; flex-direction: column; gap: 10px; }
.onth-rij { display: flex; gap: 8px; align-items: center; }
.onth-ruimte { flex: 1; }
.onth-bord { height: 230px; background: var(--c-track); border-radius: var(--r-sm); display: flex; align-items: center; justify-content: center; }
.slidev-layout p.onth-tekst { font-family: var(--f-mono); font-size: 76px; font-weight: 700; letter-spacing: 0.04em; margin: 0; color: var(--c-forest); }
.slidev-layout p.onth-hint { font-size: var(--t-heading); font-weight: 700; margin: 0; }
.onth-antw { display: flex; gap: 22px; }
.onth-brok { box-shadow: inset 0 -5px 0 var(--c-sunflower); }
</style>
