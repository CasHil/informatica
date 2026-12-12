<script setup lang="ts">
/**
 * Een briefje van Sam naar de bank reist langs drie tussenstations. De middelste is slecht.
 * Klik 0: alles gaat goed. Klik 1: de hand leest mee. Klik 2: de hand verandert het briefje.
 * Klik 3: de hand stuurt een eigen briefje met Van: Sam. Klik 4: de hand houdt het briefje tegen.
 * Het beeld hangt alleen aan het kliknummer. Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, $clicks.value ?? 0))

const handen = ['Sam', 'wifi', 'router', 'router', 'bank']
const bank = computed(() => [
  ['Maak 10 euro over aan Noor'],
  ['Maak 10 euro over aan Noor'],
  ['Maak 100 euro over aan Daan'],
  ['Maak 10 euro over aan Noor', 'Van: Sam. Maak 50 euro over aan Daan'],
  [],
][stap.value])
const bankFout = computed(() => stap.value === 2 || stap.value === 3)

const uitleg = computed(() => [
  'Alles gaat goed. Elk tussenstation geeft het briefje door.',
  'Lezen: het slechte tussenstation schrijft het briefje over. Sam en de bank merken niets.',
  'Veranderen: het slechte tussenstation schrijft er iets anders op.',
  'Vervalsen: het slechte tussenstation schrijft een eigen briefje en zet Van: Sam erop.',
  'Tegenhouden: het briefje komt nooit aan.',
][stap.value])
const woord = computed(() => ['', 'vertrouwelijkheid', 'integriteit', 'integriteit', 'beschikbaarheid'][stap.value])
</script>

<template>
  <div class="br">
    <p class="br-zin">{{ uitleg }}</p>
    <div class="br-rij">
      <template v-for="(h, i) in handen" :key="i">
        <div class="br-hand" :class="{ 'is-slecht': i === 2 && stap > 0, 'is-bank': i === 4 }">
          <strong>{{ h }}</strong>
          <div v-if="i === 4" class="br-brief-lijst">
            <span v-for="(b, k) in bank" :key="b" class="br-brief" :class="{ 'is-fout': bankFout && (k === bank.length - 1) }">{{ b }}</span>
            <span v-if="bank.length === 0" class="br-brief is-leeg">niets</span>
          </div>
          <span v-else-if="i === 0" class="br-brief">Maak 10 euro over aan Noor</span>
        </div>
        <span v-if="i < 4" class="br-pijl" :class="{ 'is-dicht': stap === 4 && i === 2 }">{{ stap === 4 && i === 2 ? '×' : '→' }}</span>
      </template>
    </div>
    <div class="br-onder">
      <div v-if="stap === 1" class="br-kopie">kopie: Maak 10 euro over aan Noor</div>
      <div v-if="woord" class="br-woord">{{ woord }}</div>
    </div>
  </div>
</template>

<style>
.br { margin-top: 4px; }
.slidev-layout p.br-zin { font-size: var(--t-heading); font-weight: 700; margin: 0 0 18px; min-height: 70px; }
.br-rij { display: flex; align-items: flex-start; gap: 8px; }
.br-hand {
  width: 150px; min-height: 110px; padding: 10px; border-radius: 8px;
  background: var(--c-cream); box-shadow: inset 0 0 0 3px var(--c-forest);
  font-size: 20px; display: flex; flex-direction: column; gap: 6px;
}
.br-hand.is-slecht { background: var(--c-sunflower); box-shadow: inset 0 0 0 3px var(--c-ink); }
.br-hand.is-bank { width: 190px; }
.br-brief { font-size: 15px; line-height: 1.2; background: var(--c-sage); padding: 4px 6px; border-radius: 4px; display: block; }
.br-brief.is-fout { background: var(--c-sunflower); font-weight: 700; }
.br-brief.is-leeg { background: transparent; font-style: italic; }
.br-brief-lijst { display: flex; flex-direction: column; gap: 4px; }
.br-pijl { font-size: 34px; color: var(--c-forest); margin-top: 28px; width: 26px; text-align: center; font-weight: 900; }
.br-pijl.is-dicht { color: var(--c-ink); }
.br-onder { margin-top: 14px; display: flex; gap: 20px; align-items: center; min-height: 50px; padding-left: 340px; }
.br-kopie { background: var(--c-sage); padding: 6px 10px; border-radius: 6px; font-size: 18px; }
.br-woord { font-size: 26px; font-weight: 900; color: var(--c-forest); }
@container dia (max-width: 700px) {
  .br-rij { flex-direction: column; align-items: stretch; gap: 4px; }
  .br-hand, .br-hand.is-bank { width: auto; min-height: 0; }
  .br-brief { font-size: 16px; }
  .br-pijl { margin-top: 0; width: auto; align-self: center; transform: rotate(90deg); line-height: 1; padding: 4px 0; }
  .br-onder { padding-left: 0; flex-wrap: wrap; }
}
</style>
