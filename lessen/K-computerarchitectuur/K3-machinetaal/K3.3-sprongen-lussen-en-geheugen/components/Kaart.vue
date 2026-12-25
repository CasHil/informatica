<script setup lang="ts">
/**
 * De instructiekaart van K3.1 met één nieuwe instructie erbij: SPRING0 (opcode 10).
 * De tien bekende instructies staan er vanaf het begin. Klik 1 voegt SPRING0 toe, klik 2 laat zien
 * hoe je 1008 leest. Zet `clicks: 2` op de slide.
 */
import InstructieKaart from '../../../../../addon/components/InstructieKaart.vue'
</script>

<template>
  <InstructieKaart v-slot="{ klik }" alles>
    <div class="kt-rij kt-nieuw" :class="{ 'is-zichtbaar': klik >= 1, 'is-nieuw': klik >= 1 }">
      <code class="kt-code">10 nn</code><code class="kt-naam">SPRING0 n</code><span>als A nul is: de teller wordt n</span>
    </div>
    <p class="kt-voorbeeld" :style="{ opacity: klik >= 2 ? 1 : 0 }">
      <code>1008</code> is opcode 10 en operand 08: <code>SPRING0 8</code>
    </p>
  </InstructieKaart>
</template>

<style>
.kt-rij.kt-nieuw.is-nieuw { font-weight: 700; }
.slidev-layout p.kt-voorbeeld { font-size: 22px; margin-top: 4px; transition: opacity 0.4s ease; }
.slidev-layout p.kt-voorbeeld code { font-size: 22px; font-weight: 700; }
</style>
