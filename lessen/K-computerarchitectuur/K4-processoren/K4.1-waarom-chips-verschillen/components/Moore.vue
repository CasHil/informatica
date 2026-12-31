<script setup lang="ts">
/**
 * Het aantal transistors op een chip, jaar na jaar, op een logaritmische schaal (elke streep
 * is tien keer zoveel). Elke klik voegt een chip toe. Het open blokje bij elke balk is wat er
 * zou staan als het aantal elke twee jaar verdubbelt, vanaf het eerste getal.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 8` op de slide.
 * Getallen zijn afgerond; nakijken staat in het lesplan.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)
const rijen = [
  { jaar: 1971, n: 2300, tekst: '2300', wat: 'eerste microprocessor' },
  { jaar: 1978, n: 29000, tekst: '29 duizend', wat: 'pc-chip' },
  { jaar: 1985, n: 275000, tekst: '275 duizend', wat: 'pc-chip' },
  { jaar: 1993, n: 3.1e6, tekst: '3,1 miljoen', wat: 'pc-chip' },
  { jaar: 2000, n: 42e6, tekst: '42 miljoen', wat: 'pc-chip' },
  { jaar: 2006, n: 291e6, tekst: '291 miljoen', wat: 'pc-chip met twee kernen' },
  { jaar: 2020, n: 16e9, tekst: '16 miljard', wat: 'laptop- en telefoonchip' },
  { jaar: 2022, n: 80e9, tekst: '80 miljard', wat: 'chip voor AI' },
]
const MAX = 11.5 // log10 van de schaal
const breed = (n: number) => `${(Math.log10(n) / MAX) * 100}%`
const verwacht = (jaar: number) => 2300 * 2 ** ((jaar - 1971) / 2)
</script>

<template>
  <div class="mo">
    <div v-for="(r, i) in rijen" :key="r.jaar" class="mo-rij" :class="{ 'is-aan': klik > i, 'is-nu': klik === i + 1 }">
      <span class="mo-jaar">{{ r.jaar }}</span>
      <div class="mo-baan">
        <div class="mo-verwacht" :style="{ width: breed(verwacht(r.jaar)) }" />
        <div class="mo-vul" :style="{ width: klik > i ? breed(r.n) : '0%' }" />
      </div>
      <span class="mo-tekst"><b>{{ r.tekst }}</b> {{ r.wat }}</span>
    </div>
  </div>
</template>

<style>
.mo { width: 880px; margin-top: 8px; display: grid; gap: 4px; }
.mo-rij { display: grid; grid-template-columns: 62px 380px 1fr; align-items: center; gap: 10px; height: 40px; }
.mo-rij:not(.is-aan) .mo-jaar, .mo-rij:not(.is-aan) .mo-tekst { color: var(--c-muted); }
.mo-rij:not(.is-aan) .mo-baan { background: transparent; outline: 2px dashed var(--c-muted); outline-offset: -2px; }
.mo-jaar { font-weight: 700; font-size: 22px; color: var(--c-moss); }
.mo-baan { position: relative; height: 26px; background: var(--c-sage); border-radius: var(--r-sm); }
.mo-vul { position: absolute; left: 0; top: 0; height: 100%; background: var(--c-forest); border-radius: var(--r-sm); transition: width 0.5s ease; }
.mo-rij.is-nu .mo-vul { background: var(--c-sunflower); }
.mo-verwacht { position: absolute; left: 0; top: 0; height: 100%; box-shadow: inset -4px 0 0 0 var(--c-moss); z-index: 1; border-radius: var(--r-sm); }
.mo-tekst { font-size: 20px; line-height: 1.1; }
@container dia (max-width: 700px) {
  .mo { width: 100%; }
  .mo-rij { grid-template-columns: 62px 1fr; height: auto; gap: 2px 10px; padding-bottom: 4px; }
  .mo-tekst { grid-column: 1 / -1; }
}
</style>
