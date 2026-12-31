<script setup lang="ts">
/**
 * Een lus en een recursieve functie naast elkaar. Elke klik zet één onderdeel van de lus
 * (links) en zijn tegenhanger in de recursie (rechts) in het geel, met een zin eronder.
 * De regels hebben nummers. Het beeld hangt alleen af van het kliknummer.
 *
 *   <Vertaal :links="lus" :rechts="rec" :paren="[{ l: [2], r: [2, 3], tekst: '...' }]" />
 *
 * Zet `clicks:` op de slide gelijk aan het aantal paren. Klik 0: niets gemarkeerd.
 * `l` en `r` zijn regelnummers (vanaf 1); een leeg rijtje markeert niets aan die kant.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  links: string
  rechts: string
  titelLinks?: string
  titelRechts?: string
  paren: { l: number[]; r: number[]; tekst: string }[]
  at?: number
}>(), { at: 1, titelLinks: 'Met een lus', titelRechts: 'Met recursie' })

const { $clicks } = useSlideContext()
const k = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.paren.length))
const nu = computed(() => (k.value > 0 ? props.paren[k.value - 1] : null))
const regelsL = computed(() => props.links.split('\n'))
const regelsR = computed(() => props.rechts.split('\n'))
</script>

<template>
  <div class="vt">
    <div class="vt-kolommen">
      <div class="vt-kolom">
        <p class="vt-titel">{{ titelLinks }}</p>
        <div class="vt-code">
          <div v-for="(r, i) in regelsL" :key="i" class="vt-regel" :class="{ 'is-aan': nu && nu.l.includes(i + 1) }">
            <span class="vt-nr">{{ i + 1 }}</span><span class="vt-tekst">{{ r }}</span>
          </div>
        </div>
      </div>
      <div class="vt-kolom">
        <p class="vt-titel">{{ titelRechts }}</p>
        <div class="vt-code">
          <div v-for="(r, i) in regelsR" :key="i" class="vt-regel" :class="{ 'is-aan': nu && nu.r.includes(i + 1) }">
            <span class="vt-nr">{{ i + 1 }}</span><span class="vt-tekst">{{ r }}</span>
          </div>
        </div>
      </div>
    </div>
    <p class="vt-zin">{{ nu ? nu.tekst : '' }}&nbsp;</p>
  </div>
</template>

<style>
.vt { margin-top: 18px; }
.vt-kolommen { display: flex; gap: 24px; align-items: flex-start; }
.vt-kolom { flex: 1; min-width: 0; }
.vt-titel { margin: 0 0 8px; font-size: 22px; font-weight: 700; color: var(--c-forest); }
.vt-code { background: var(--c-track); border-radius: var(--r-sm); padding: 12px 8px; font-family: var(--f-mono); font-size: 17px; line-height: 1.55; }
.vt-regel { display: flex; gap: 10px; padding: 0 8px; border-radius: 4px; white-space: pre; color: var(--c-ink); transition: background-color 0.3s ease; }
.vt-regel.is-aan { background: var(--c-sunflower); }
.vt-nr { width: 1.2em; text-align: right; color: var(--c-forest); }
.vt-zin { margin: 18px 0 0; font-size: 26px; font-weight: 700; color: var(--c-forest); min-height: 40px; }
@container dia (max-width: 700px) {
  .vt { margin-top: 8px; }
  .vt-kolommen { flex-direction: column; gap: 12px; align-items: stretch; }
  .vt-code { font-size: 16px; overflow-x: auto; }
  .vt-titel { font-size: 20px; }
  .vt-zin { font-size: 22px; margin-top: 10px; }
}
</style>
