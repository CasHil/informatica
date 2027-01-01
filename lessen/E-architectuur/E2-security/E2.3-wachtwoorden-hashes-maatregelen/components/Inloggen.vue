<script setup lang="ts">
/**
 * Inloggen met een hash, in vier stappen. Sam typt een wachtwoord, de server maakt er een hash van
 * en vergelijkt die met wat in de database staat. Stap 4: een ander wachtwoord (hoofdletter) wordt geweigerd.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, $clicks.value ?? 0))

const opgeslagen = '9ed1515819de'
const typt = computed(() => (stap.value === 0 ? '' : stap.value === 4 ? 'Pizza' : 'pizza'))
const hash = computed(() => (stap.value < 2 ? '' : stap.value === 4 ? 'f12958816a49' : '9ed1515819de'))
const gelijk = computed(() => hash.value === opgeslagen)
const zin = computed(() => [
  'In de database staat alleen de hash van Sams wachtwoord.',
  'Sam typt zijn wachtwoord in de browser.',
  'De server maakt van wat Sam typte een hash.',
  'Gelijk aan de database: Sam mag naar binnen.',
  'Sam typt Pizza met een hoofdletter: andere hash, geweigerd.',
][stap.value])
</script>

<template>
  <div class="ig">
    <div class="ig-kol">
      <b>browser</b>
      <span class="ig-vak" :class="{ 'is-aan': typt }">{{ typt || '...' }}</span>
    </div>
    <div class="ig-kol">
      <b>server</b>
      <span class="ig-vak is-mono" :class="{ 'is-aan': hash }">{{ hash || '...' }}</span>
      <span class="ig-uit" :class="{ 'is-aan': stap >= 3, 'is-nee': stap === 4 }">
        {{ stap === 4 ? 'niet gelijk' : 'gelijk' }}
      </span>
    </div>
    <div class="ig-kol">
      <b>database</b>
      <span class="ig-vak is-mono is-aan">{{ opgeslagen }}</span>
    </div>
  </div>
  <p class="ig-zin">{{ zin }}</p>
</template>

<style>
.ig { display: grid; grid-template-columns: 1fr 1.3fr 1fr; gap: 24px; width: 880px; margin-top: 8px; }
.ig-kol { display: flex; flex-direction: column; gap: 10px; }
.ig-kol > b { font-size: 26px; color: var(--c-forest); }
.ig-vak {
  height: 56px; display: flex; align-items: center; padding: 0 14px; font-size: 26px; font-weight: 700;
  background: transparent; color: var(--c-muted); outline: 2px dashed var(--c-muted); outline-offset: -2px; border-radius: var(--r-sm); transition: background-color 0.4s ease;
}
.ig-vak.is-mono { font-family: var(--f-mono); }
.ig-vak.is-aan { background: var(--c-sage); color: var(--c-ink); outline: none; }
.ig-uit {
  height: 44px; display: flex; align-items: center; padding: 0 14px; font-size: 24px; font-weight: 700;
  background: var(--c-sunflower); border-radius: var(--r-sm); opacity: 0; transition: opacity 0.4s ease;
}
.ig-uit.is-aan { opacity: 1; }
.ig-uit.is-nee { background: transparent; box-shadow: inset 0 0 0 2px var(--c-moss); }
.slidev-layout p.ig-zin { font-size: var(--t-body); min-height: 2.6em; max-width: 848px; margin-top: 18px; }
@container dia (max-width: 700px) {
  .ig { grid-template-columns: 1fr; width: 100%; gap: 14px; }
  .ig-kol { display: grid; grid-template-columns: 112px 1fr; align-items: center; gap: 6px 10px; }
  .ig-kol > b { font-size: 22px; }
  .ig-vak { font-size: 20px; height: 52px; padding: 0 10px; }
  .ig-uit { grid-column: 2; font-size: 20px; }
}
</style>
