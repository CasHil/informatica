<script setup lang="ts">
/**
 * Hoe UTF-8 een code point in 1 tot en met 4 bytes zet. Elke klik voegt een teken toe:
 * A, é, €, 😀. Per teken: het code point, de bytes als bits en het aantal bytes.
 * De vaste beginbits van elke byte (0, 110, 10, 1110, 11110) staan in een andere kleur
 * dan de bits van het nummer zelf. De bytes zijn berekend met TextEncoder.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 *
 *   <Utf8Bytes />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ tekens?: string[]; at?: number }>(), {
  tekens: () => ['A', 'é', '€', '😀'],
  at: 1,
})
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(props.tekens.length, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

function rij(t: string) {
  const n = t.codePointAt(0)!
  const bytes = [...new TextEncoder().encode(t)]
  const kop = bytes.length === 1 ? 1 : bytes.length + 1
  const delen = bytes.map((b, i) => {
    const bits = b.toString(2).padStart(8, '0')
    const k = i === 0 ? kop : 2
    return { vast: bits.slice(0, k), nummer: bits.slice(k) }
  })
  return { t, cp: 'U+' + n.toString(16).toUpperCase().padStart(4, '0'), delen, aantal: bytes.length }
}
const rijen = computed(() => props.tekens.map(rij))
</script>

<template>
  <div class="u8">
    <div class="u8-kop"><span>teken</span><span>code point</span><span>bytes in UTF-8</span><span>aantal</span></div>
    <div v-for="(r, i) in rijen" :key="i" class="u8-rij" :class="{ 'is-aan': stap > i, 'is-nu': stap === i + 1 }">
      <b class="u8-teken">{{ r.t }}</b>
      <code class="u8-cp">{{ r.cp }}</code>
      <span class="u8-bytes">
        <code v-for="(d, j) in r.delen" :key="j" class="u8-byte"><u>{{ d.vast }}</u>{{ d.nummer }}</code>
      </span>
      <span class="u8-aantal">{{ r.aantal }}</span>
    </div>
    <p class="les-bijschrift u8-uitleg"><u>onderstreept</u>: vaste beginbits. De rest zijn de bits van het nummer.</p>
  </div>
</template>

<style>
.u8 { margin-top: 4px; }
.u8-kop, .u8-rij { display: grid; grid-template-columns: 80px 150px 1fr 70px; align-items: center; column-gap: 12px; }
.u8-kop { font-size: 20px; color: var(--c-moss); margin-bottom: 2px; }
.u8-rij { height: 66px; border-radius: var(--r-sm); padding: 0 8px; margin-left: -8px; opacity: 0.12; transition: opacity 0.3s ease; }
.u8-rij.is-aan { opacity: 1; }
.u8-rij.is-nu { background: var(--c-sage); }
.u8-teken { font-size: 46px; font-weight: 900; color: var(--c-forest); line-height: 1; }
.slidev-layout .u8-cp { font-family: var(--f-mono); font-size: 28px; font-weight: 700; background: none; padding: 0; }
.u8-bytes { display: flex; gap: 12px; }
.slidev-layout .u8-byte { font-family: var(--f-mono); font-size: 24px; font-weight: 700; background: none; padding: 0; letter-spacing: 0.02em; }
.u8-byte u, .u8-uitleg u { text-decoration: none; background: var(--c-sunflower); border-radius: 3px; padding: 0 1px; }
.u8-aantal { font-size: 40px; font-weight: 900; color: var(--c-forest); text-align: center; }
.u8-uitleg { margin-top: 10px; }
</style>
