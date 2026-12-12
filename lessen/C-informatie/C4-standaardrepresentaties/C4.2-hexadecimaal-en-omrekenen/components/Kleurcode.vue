<script setup lang="ts">
/**
 * Een kleurcode van de vorm #RRGGBB lezen: drie bytes, elk als twee hextekens.
 * Interactief (hangt niet aan het kliknummer): de docent typt een code of kiest een voorbeeld.
 * Het vlak toont de kleur zelf; dat zijn gegevens, geen versiering.
 *
 *   <Kleurcode />
 */
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{ start?: string }>(), { start: '1E3A2B' })

const voorbeelden = [
  { naam: 'donkergroen', code: '1E3A2B' },
  { naam: 'zonnebloem', code: 'F2B705' },
  { naam: 'crème', code: 'F5EFE0' },
  { naam: 'wit', code: 'FFFFFF' },
  { naam: 'zwart', code: '000000' },
]
const tekst = ref(props.start.toUpperCase())

const geldig = computed(() => /^[0-9A-F]{6}$/.test(tekst.value))
const delen = computed(() => [0, 2, 4].map(i => tekst.value.slice(i, i + 2)))
const namen = ['rood', 'groen', 'blauw']
const waarde = (d: string) => (/^[0-9A-F]{2}$/.test(d) ? parseInt(d, 16) : null)
const bits = (d: string) => (waarde(d) === null ? '' : parseInt(d, 16).toString(2).padStart(8, '0'))
const kleur = computed(() => (geldig.value ? `#${tekst.value}` : 'transparent'))

function invoer(e: Event) {
  tekst.value = (e.target as HTMLInputElement).value.replace(/[^0-9a-fA-F]/g, '').toUpperCase().slice(0, 6)
}
</script>

<template>
  <div class="kc">
    <div class="kc-boven">
      <div class="kc-veld">
        <span class="kc-hekje">#</span>
        <input
          class="kc-invoer"
          :value="tekst"
          maxlength="6"
          spellcheck="false"
          aria-label="Kleurcode in hexadecimaal"
          @input="invoer"
          @keydown.stop
        >
      </div>
      <div class="kc-vlak" :style="{ background: kleur }" :class="{ 'is-leeg': !geldig }" />
    </div>
    <div class="kc-delen">
      <div v-for="(d, i) in delen" :key="i" class="kc-deel">
        <code class="kc-hex">{{ d.padEnd(2, '·') }}</code>
        <span class="kc-dec">{{ waarde(d) ?? '?' }}</span>
        <span class="kc-naam">{{ namen[i] }}</span>
        <code class="kc-bits">{{ bits(d) || '········' }}</code>
      </div>
    </div>
    <div class="kc-knoppen">
      <button
        v-for="v in voorbeelden"
        :key="v.code"
        class="les-knop is-stil"
        @click.stop="tekst = v.code"
      >
        {{ v.naam }}
      </button>
    </div>
  </div>
</template>

<style>
.kc { margin-top: 8px; }
.kc-boven { display: flex; align-items: center; gap: 28px; }
.kc-veld { display: flex; align-items: baseline; gap: 6px; }
.kc-hekje { font-family: var(--f-mono); font-size: 56px; font-weight: 900; color: var(--c-moss); }
.kc-invoer {
  font-family: var(--f-mono);
  font-size: 56px;
  font-weight: 900;
  width: 290px;
  background: transparent;
  border: 0;
  border-bottom: 4px solid var(--c-forest);
  color: var(--c-ink);
  outline: none;
  padding: 0 4px;
  letter-spacing: 0.04em;
}
.kc-vlak {
  width: 190px;
  height: 84px;
  border-radius: var(--r-sm);
  box-shadow: inset 0 0 0 3px var(--c-forest);
}
.kc-vlak.is-leeg { box-shadow: inset 0 0 0 3px var(--c-sage); }
.kc-delen { display: flex; gap: 40px; margin-top: 20px; }
.kc-deel { display: grid; grid-template-columns: auto auto; align-items: baseline; column-gap: 12px; row-gap: 2px; min-width: 240px; }
.slidev-layout .kc-hex { font-family: var(--f-mono); font-size: 44px; font-weight: 900; background: none; padding: 0; }
.kc-dec { font-size: 44px; font-weight: 900; color: var(--c-forest); font-variant-numeric: tabular-nums; }
.kc-naam { font-size: 22px; color: var(--c-moss); }
.slidev-layout .kc-bits { font-family: var(--f-mono); font-size: 22px; background: none; padding: 0; color: var(--c-moss); }
.kc-knoppen { display: flex; gap: 10px; margin-top: 22px; flex-wrap: wrap; }
@container dia (max-width: 700px) {
  .kc-boven { flex-wrap: wrap; gap: 12px 20px; }
  .kc-hekje, .kc-invoer { font-size: 44px; }
  .kc-invoer { width: 200px; }
  .kc-vlak { width: 120px; height: 64px; }
  .kc-delen { flex-direction: column; gap: 6px; }
  .kc-deel { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 14px; min-width: 0; }
  .slidev-layout .kc-hex { font-size: 36px; }
  .kc-dec { font-size: 36px; }
  .kc-knoppen .les-knop { min-height: 34px; }
}
</style>
