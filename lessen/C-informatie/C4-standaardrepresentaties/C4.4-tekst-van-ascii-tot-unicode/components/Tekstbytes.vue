<script setup lang="ts">
/**
 * Een korte tekst van ASCII-tekens omzetten naar bytes. Elke klik zet één teken om:
 * teken, nummer in de ASCII-tabel, dat nummer als acht bits en als hex.
 * Na het laatste teken staat de hele tekst als rij bytes.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks:` op de slide gelijk aan het aantal tekens + 1.
 *
 *   <Tekstbytes tekst="Hoi" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ tekst?: string; at?: number }>(), { tekst: 'Hoi', at: 1 })
const { $clicks } = useSlideContext()
const tekens = computed(() => [...props.tekst])
const stap = computed(() => Math.min(tekens.value.length + 1, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const rij = (t: string) => {
  const n = t.codePointAt(0)!
  return { t, n, bits: n.toString(2).padStart(8, '0'), hex: n.toString(16).toUpperCase().padStart(2, '0') }
}
const rijen = computed(() => tekens.value.map(rij))
const klaar = computed(() => stap.value > tekens.value.length)
</script>

<template>
  <div class="tx">
    <div class="tx-kop">
      <span>teken</span><span>nummer</span><span>bits</span><span>hex</span>
    </div>
    <div
      v-for="(r, i) in rijen"
      :key="i"
      class="tx-rij"
      :class="{ 'is-aan': stap > i, 'is-nu': stap === i + 1 }"
    >
      <b class="tx-teken">{{ r.t }}</b>
      <span class="tx-nummer">{{ r.n }}</span>
      <code class="tx-bits">{{ r.bits }}</code>
      <code class="tx-hex">{{ r.hex }}</code>
    </div>
    <p class="tx-totaal" :class="{ 'is-aan': klaar }">
      <code>{{ rijen.map(r => r.hex).join(' ') }}</code>
      <span>{{ rijen.length }} bytes voor {{ rijen.length }} tekens</span>
    </p>
  </div>
</template>

<style>
.tx { margin-top: 6px; }
.tx-kop, .tx-rij { display: grid; grid-template-columns: 110px 140px 330px 100px; align-items: center; column-gap: 12px; }
.tx-kop { font-size: 20px; color: var(--c-moss); margin-bottom: 2px; }
.tx-rij { height: 62px; border-radius: var(--r-sm); padding: 0 8px; margin-left: -8px; opacity: 0.18; transition: opacity 0.3s ease; }
.tx-rij.is-aan { opacity: 1; }
.tx-rij.is-nu { background: var(--c-sage); }
.tx-teken { font-family: var(--f-mono); font-size: 48px; font-weight: 900; color: var(--c-forest); }
.tx-nummer { font-size: 44px; font-weight: 900; color: var(--c-forest); font-variant-numeric: tabular-nums; }
.slidev-layout .tx-bits { font-family: var(--f-mono); font-size: 36px; font-weight: 700; background: none; padding: 0; letter-spacing: 0.04em; }
.slidev-layout .tx-hex { font-family: var(--f-mono); font-size: 36px; font-weight: 700; background: none; padding: 0; color: var(--c-moss); }
.slidev-layout p.tx-totaal { display: flex; align-items: baseline; gap: 24px; margin: 14px 0 0; opacity: 0; transition: opacity 0.3s ease; }
.slidev-layout p.tx-totaal.is-aan { opacity: 1; }
.slidev-layout .tx-totaal code { font-family: var(--f-mono); font-size: 40px; font-weight: 900; background: var(--c-sunflower); color: var(--c-ink); padding: 0 12px; border-radius: var(--r-sm); }
.tx-totaal span { font-size: 22px; color: var(--c-moss); }
</style>
