<script setup lang="ts">
/**
 * De projectmap van een groep, zoals een ander hem ziet. Links de rommelige map met letters:
 * welk bestand start het programma? Klik 1: het antwoord, alleen de maker weet het.
 * Klik 2: rechts de opgeruimde map, met de eerste regels van de README. Het beeld hangt alleen
 * af van het kliknummer.
 *
 *   <Mapkeuze />        zet `clicks: 2` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))

const rommel = [
  { l: 'A', f: 'voorraad.py' },
  { l: 'B', f: 'voorraad_nieuw.py' },
  { l: 'C', f: 'voorraad_nieuw2_def.py', start: true },
  { l: 'D', f: 'kopie van voorraad.py' },
  { l: 'E', f: 'test.py', test: true },
  { l: 'F', f: 'test_oud.py' },
  { l: 'G', f: 'notities.txt' },
  { l: 'H', f: 'oud/' },
]
</script>

<template>
  <div class="mk">
    <div class="mk-kol" :class="{ 'is-weg': stap >= 2 }">
      <div class="mk-kop">De map van de groep</div>
      <div
        v-for="r in rommel" :key="r.l" class="mk-bestand"
        :class="{ 'is-start': stap >= 1 && r.start, 'is-test': stap >= 1 && r.test }"
      >
        <span class="mk-l">{{ r.l }}</span><span class="mk-f">{{ r.f }}</span>
        <span v-if="stap >= 1 && r.start" class="mk-uitleg">start het programma</span>
        <span v-if="stap >= 1 && r.test" class="mk-uitleg">de tests</span>
      </div>
      <p class="mk-zeg" :class="{ 'is-zicht': stap >= 1 }">Alleen de maker weet het. Dewi raadt.</p>
    </div>
    <div class="mk-kol mk-na" :class="{ 'is-zicht': stap >= 2 }">
      <div class="mk-kop">Opgeruimd</div>
      <div class="mk-bestand is-readme"><span class="mk-f">README.md</span><span class="mk-uitleg">lees mij eerst</span></div>
      <div class="mk-bestand"><span class="mk-f">voorraadhulp.py</span></div>
      <div class="mk-bestand"><span class="mk-f">test_voorraadhulp.py</span></div>
      <pre class="mk-readme">Starten
Typ in de map:
python voorraadhulp.py</pre>
    </div>
  </div>
</template>

<style>
.mk { display: grid; grid-template-columns: 1.15fr 1fr; gap: 40px; margin-top: 16px; }
.mk-kop { font-size: 24px; font-weight: 700; color: var(--c-forest); margin-bottom: 8px; }
.mk-bestand {
  display: flex; align-items: center; gap: 12px; font-family: var(--f-mono); font-size: 20px;
  padding: 4px 10px; margin-bottom: 5px; background: #F3EDDD; border-radius: var(--r-sm);
  transition: background-color 0.3s ease;
}
.mk-l { width: 1.6em; font-weight: 900; color: var(--c-moss); font-family: var(--f-sans); }
.mk-uitleg { font-family: var(--f-sans); font-size: 18px; font-weight: 700; margin-left: auto; }
.mk-bestand.is-start, .mk-bestand.is-test { background: var(--c-sunflower); font-weight: 700; }
.mk-bestand.is-readme { background: var(--c-sage); }
.mk-kol { transition: opacity 0.4s ease; }
.mk-kol.is-weg { color: #5F5D84; }
.mk-kol.is-weg .mk-kop, .mk-kol.is-weg .mk-l, .mk-kol.is-weg .mk-zeg { color: #5F5D84; }
.mk-kol.is-weg .mk-bestand { background: #F3EDDD; outline: 2px dashed #5F5D84; outline-offset: -2px; }
.mk-na { opacity: 0; }
.mk-na.is-zicht { opacity: 1; }
.slidev-layout p.mk-zeg { font-size: 22px; font-weight: 700; margin: 10px 0 0; opacity: 0; transition: opacity 0.35s ease; max-width: none; }
.slidev-layout p.mk-zeg.is-zicht { opacity: 1; }
.slidev-layout pre.mk-readme {
  font-family: var(--f-mono); font-size: 20px; line-height: 1.4; margin: 14px 0 0;
  padding: 10px 14px; background: var(--c-forest); color: var(--c-cream); border-radius: var(--r-sm);
}
</style>
