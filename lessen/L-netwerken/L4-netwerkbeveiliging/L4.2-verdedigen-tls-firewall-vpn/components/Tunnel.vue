<script setup lang="ts">
/**
 * Wie ziet welke sites je bezoekt, zonder en met VPN.
 * Klik 0: zonder VPN. Klik 1: met VPN. Klik 2: met VPN, het vertrouwen is verschoven.
 * Het beeld hangt alleen aan het kliknummer. Zet `clicks: 2` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
const { $clicks } = useSlideContext()
const n = computed(() => Math.min(2, $clicks.value ?? 0))
const met = computed(() => n.value >= 1)

const kolommen = computed(() => [
  { naam: 'Café-wifi', ziet: met.value ? 'alleen onleesbaar verkeer naar de VPN-server' : 'met welke sites je verbinding maakt', warm: !met.value },
  { naam: 'Provider', ziet: met.value ? 'alleen onleesbaar verkeer naar de VPN-server' : 'met welke sites je verbinding maakt', warm: !met.value },
  { naam: met.value ? 'VPN-aanbieder' : '(geen VPN)', ziet: met.value ? 'met welke sites je verbinding maakt' : '-', warm: met.value },
  { naam: 'De site', ziet: met.value ? 'het adres van de VPN-server, niet het jouwe' : 'jouw adres', warm: false },
])
</script>

<template>
  <div class="tn">
    <div class="tn-rij">
      <div class="tn-doos is-ik"><strong>Jij</strong></div>
      <div v-if="met" class="tn-buis">versleutelde tunnel</div>
      <div v-for="(k, i) in kolommen" :key="i" class="tn-doos" :class="{ 'is-warm': k.warm, 'is-leeg': k.naam === '(geen VPN)' }">
        <strong>{{ k.naam }}</strong>
        <span>ziet: {{ k.ziet }}</span>
      </div>
    </div>
    <p class="tn-zin">
      <template v-if="n === 0">Zonder VPN zien de wifi en de provider met welke sites je verbinding maakt.</template>
      <template v-else-if="n === 1">Met VPN loopt alles door één versleutelde tunnel naar de VPN-server.</template>
      <template v-else>Je vertrouwt nu de VPN-aanbieder in plaats van de wifi.</template>
    </p>
  </div>
</template>

<style>
.tn { margin-top: 10px; }
.tn-rij { display: flex; gap: 10px; align-items: stretch; }
.tn-doos { width: 158px; min-height: 170px; padding: 10px; border-radius: 8px; background: var(--c-cream); box-shadow: inset 0 0 0 3px var(--c-forest); font-size: 20px; display: flex; flex-direction: column; gap: 8px; }
.tn-doos span { font-size: 17px; }
.tn-doos.is-ik { width: 90px; }
.tn-doos.is-warm { background: var(--c-sunflower); box-shadow: inset 0 0 0 3px var(--c-ink); }
.tn-doos.is-leeg { color: var(--c-muted); box-shadow: none; outline: 3px dashed var(--c-muted); outline-offset: -3px; }
.tn-buis { width: 46px; writing-mode: vertical-rl; text-align: center; background: var(--c-moss); color: var(--c-cream); border-radius: 8px; font-size: 17px; font-weight: 700; }
.slidev-layout p.tn-zin { font-size: var(--t-heading); font-weight: 700; margin: 22px 0 0; }
@container dia (max-width: 700px) {
  .tn-rij { gap: 6px; }
  .tn-doos { width: auto; flex: 1 1 0; min-width: 0; padding: 8px; overflow-wrap: anywhere; }
  .tn-doos.is-ik { flex: none; width: 70px; }
  .tn-doos span { font-size: 16px; }
  .tn-buis { width: 36px; font-size: 16px; }
}
</style>
