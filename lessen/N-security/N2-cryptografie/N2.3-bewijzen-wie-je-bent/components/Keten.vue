<script setup lang="ts">
/**
 * Een certificaat is een handtekening van een vertrouwde partij onder "naam + open slot".
 * Eve stuurt een slot met Sams naam; een certificaat laat Noor controleren; de keten eindigt bij een
 * partij die al in het apparaat staat; Eves eigen certificaat heeft geen vertrouwde ondertekenaar.
 * Eén klik per stap; het beeld hangt alleen af van het kliknummer. Zet `clicks: 3` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(3, $clicks.value ?? 0))

const zinnen = [
  'Eve stuurt Noor een open slot met de naam van Sam erbij. Noor kan niet zien dat het slot niet van Sam is.',
  'Een certificaat is een handtekening van een partij die Noor vertrouwt, onder de naam en het open slot.',
  'Die partij heeft zelf een certificaat. De keten eindigt bij een partij die al in Noors apparaat staat.',
  'Eves certificaat is door Eve zelf ondertekend. Geen vertrouwde partij in de keten: Noor krijgt een waarschuwing.',
]
</script>

<template>
  <div class="kt">
    <div class="kt-keten">
      <div class="kt-doos" :class="{ 'is-fout': klik === 3 }">
        <span class="kt-soort">{{ klik === 3 ? 'certificaat van Eve' : klik === 0 ? 'open slot' : 'certificaat' }}</span>
        <b>{{ klik === 3 ? 'naam: Sam, slot van Eve' : klik === 0 ? 'naam: Sam, open slot' : 'naam: Sam, open slot van Sam' }}</b>
        <span v-if="klik >= 1" class="kt-handtekening">ondertekend door {{ klik === 3 ? 'Eve zelf' : 'Tussenpartij X' }}</span>
        <span v-else class="kt-handtekening is-vraag">van Sam? Geen handtekening</span>
      </div>
      <div class="kt-pijl" :class="{ 'is-uit': klik !== 2 }">ondertekend door</div>
      <div class="kt-doos" :class="{ 'is-uit': klik !== 2 }">
        <span class="kt-soort">certificaat</span>
        <b>naam: Tussenpartij X</b>
        <span class="kt-handtekening">ondertekend door Root R</span>
      </div>
      <div class="kt-pijl" :class="{ 'is-uit': klik !== 2 }">ondertekend door</div>
      <div class="kt-doos is-root" :class="{ 'is-uit': klik !== 2 }">
        <span class="kt-soort">Root R</span>
        <b>staat al in Noors apparaat</b>
      </div>
    </div>
    <div class="kt-uitkomst" :class="{ 'is-goed': klik === 2, 'is-fout': klik === 3, 'is-uit': klik < 2 }">
      {{ klik === 3 ? 'Niet vertrouwd' : 'Vertrouwd' }}
    </div>
  </div>
  <p class="kt-zin">{{ zinnen[klik] }}</p>
</template>

<style>
.kt { display: grid; grid-template-columns: 560px 1fr; gap: 24px; align-items: center; width: 880px; margin-top: 4px; }
.kt-keten { display: flex; flex-direction: column; gap: 2px; }
.kt-doos { display: flex; flex-direction: column; padding: 4px 14px; border-radius: var(--r-sm); box-shadow: inset 0 0 0 2px var(--c-sage); transition: opacity 0.4s ease; }
.kt-doos.is-uit, .kt-pijl.is-uit { opacity: 0; }
.kt-doos.is-root { background: var(--c-forest); color: var(--c-cream); box-shadow: none; }
.kt-doos.is-root .kt-soort { color: var(--c-sage); }
.kt-doos.is-fout { box-shadow: inset 0 0 0 3px var(--c-sunflower); }
.kt-doos b { font-size: 22px; }
.kt-soort { font-size: 16px; color: var(--c-moss); }
.kt-handtekening { font-size: 18px; color: var(--c-moss); }
.kt-handtekening.is-vraag { color: var(--c-ink); font-weight: 700; }
.kt-pijl { font-size: 16px; color: var(--c-moss); padding-left: 18px; transition: opacity 0.4s ease; }
.kt-uitkomst { font-size: 34px; font-weight: 900; padding: 16px; text-align: center; border-radius: var(--r-sm); transition: opacity 0.4s ease; }
.kt-uitkomst.is-uit { opacity: 0; }
.kt-uitkomst.is-goed { background: var(--c-sage); }
.kt-uitkomst.is-fout { background: var(--c-sunflower); }
.slidev-layout p.kt-zin { font-size: 20px; line-height: 1.3; min-height: 2.6em; max-width: 848px; margin-top: 4px; }
@container dia (max-width: 700px) {
  .kt { grid-template-columns: 1fr; width: 100%; gap: 8px; }
  .slidev-layout p.kt-zin { max-width: 100%; }
}
</style>
