<script setup lang="ts">
/**
 * Drie regels om een naam naar een vakje te sturen, één per klik. Onder elk vakje 0 tot en met 9
 * staan de namen die erin vallen. Rechts: de meeste namen in één vakje en het gemiddeld aantal
 * vergelijkingen. Het beeld hangt alleen af van het kliknummer. Zet `clicks: 3` op de slide.
 * Klik 0: de tien namen en tien lege vakjes.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { namen, regels, indeling, gemiddeld, komma } from './hashdata'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const k = computed(() => Math.min(regels.length, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const regel = computed(() => (k.value > 0 ? regels[k.value - 1] : null))
const vakjes = computed(() => (regel.value ? indeling(regel.value) : Array.from({ length: 10 }, () => [] as string[])))
const meeste = computed(() => Math.max(...vakjes.value.map(v => v.length)))
const gem = computed(() => gemiddeld(vakjes.value))
</script>

<template>
  <div class="rd">
    <div class="rd-namen">
      <span v-for="n in namen" :key="n" class="rd-kaart">{{ n }}</span>
    </div>
    <div class="rd-regel">{{ regel ? `${regel.titel}. ${regel.uitleg}` : 'Tien namen, tien vakjes: welke regel?' }}</div>
    <div class="rd-rij">
      <div v-for="(v, i) in vakjes" :key="i" class="rd-vakje" :class="{ 'is-druk': v.length === meeste && meeste > 1 }">
        <div class="rd-stapel">
          <span v-for="n in v" :key="n" class="rd-naam">{{ n }}</span>
        </div>
        <div class="rd-nr">{{ i }}</div>
      </div>
    </div>
    <p class="rd-uitkomst" :class="{ 'is-aan': regel }">
      Drukste vakje: <strong>{{ meeste }}</strong> {{ meeste === 1 ? 'naam' : 'namen' }}.
      Gemiddeld <strong>{{ komma(gem) }}</strong> vergelijkingen om een naam te vinden.
    </p>
  </div>
</template>

<style>
.rd-namen { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
.rd-kaart { background: var(--c-sage); border-radius: var(--r-sm); padding: 2px 12px; font-size: 20px; font-weight: 700; }
.rd-regel { font-size: 22px; color: var(--c-forest); font-weight: 700; margin-bottom: 8px; min-height: 1.4em; }
.rd-rij { display: grid; grid-template-columns: repeat(10, 1fr); gap: 6px; }
.rd-vakje { display: flex; flex-direction: column; justify-content: flex-end; }
.rd-stapel { display: flex; flex-direction: column-reverse; gap: 3px; min-height: 130px; justify-content: flex-start; }
.rd-naam { background: #EDE5D0; border-radius: 4px; text-align: center; padding: 2px 0; font-size: 16px; font-weight: 700; }
.rd-vakje.is-druk .rd-naam { background: var(--c-sunflower); }
.rd-nr { text-align: center; font-size: 20px; font-weight: 700; color: var(--c-moss); border-top: 3px solid var(--c-forest); margin-top: 6px; padding-top: 2px; }
.slidev-layout p.rd-uitkomst { font-size: 22px; margin-top: 12px; opacity: 0; transition: opacity 0.3s ease; }
.slidev-layout p.rd-uitkomst.is-aan { opacity: 1; }
</style>
