<script setup lang="ts">
/**
 * C4.4: de ASCII-tabel met 128 tekens om in te bladeren. Klik een teken aan (of kies een
 * nummer) en je ziet het nummer, de zeven bits en wat `ord` en `chr` in Python daarmee
 * doen. Interactief; hangt niet aan het kliknummer.
 *
 *   <AsciiTabel />   (`start` is het nummer dat al gekozen is)
 */
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{ start?: number }>(), { start: 65 })
const gekozen = ref(Math.max(0, Math.min(127, Math.round(props.start))))
const STUUR = ['NUL', 'SOH', 'STX', 'ETX', 'EOT', 'ENQ', 'ACK', 'BEL', 'BS', 'TAB', 'LF', 'VT', 'FF', 'CR', 'SO', 'SI', 'DLE', 'DC1', 'DC2', 'DC3', 'DC4', 'NAK', 'SYN', 'ETB', 'CAN', 'EM', 'SUB', 'ESC', 'FS', 'GS', 'RS', 'US']
const stuur = (n: number) => n < 32 || n === 127
const label = (n: number) => (n < 32 ? STUUR[n] : n === 127 ? 'DEL' : n === 32 ? '␣' : String.fromCharCode(n))
const UITLEG: Record<number, string> = { 0: 'niets (leeg teken)', 7: 'piepje', 8: 'één teken terug (backspace)', 9: 'tab', 10: 'nieuwe regel (Enter)', 13: 'terug naar het begin van de regel', 27: 'escape (Esc)', 127: 'wissen (delete)' }
const naam = computed(() => {
  const n = gekozen.value
  if (n === 32) return 'de spatie'
  if (stuur(n)) return `een stuurcode${UITLEG[n] ? `: ${UITLEG[n]}` : ''}`
  return `het teken ${String.fromCharCode(n)}`
})
const bits = computed(() => gekozen.value.toString(2).padStart(7, '0'))
const pyTeken = computed(() => {
  const n = gekozen.value
  if (n === 39) return '"\'"'
  if (n === 92) return "'\\\\'"
  if (n === 10) return "'\\n'"
  if (n === 9) return "'\\t'"
  if (n === 13) return "'\\r'"
  if (stuur(n)) return `'\\x${n.toString(16).padStart(2, '0')}'`
  return `'${String.fromCharCode(n)}'`
})
const letter = computed(() => {
  const n = gekozen.value
  if (n >= 65 && n <= 90) return `De kleine letter ${String.fromCharCode(n + 32)} heeft nummer ${n + 32}: precies 32 meer.`
  if (n >= 97 && n <= 122) return `De hoofdletter ${String.fromCharCode(n - 32)} heeft nummer ${n - 32}: precies 32 minder.`
  if (n >= 48 && n <= 57) return `Het cijfer ${n - 48} heeft nummer ${n}. Het teken 0 heeft nummer 48, dus het nummer is het cijfer plus 48.`
  return ''
})
const rijen = Array.from({ length: 8 }, (_, r) => Array.from({ length: 16 }, (_, k) => r * 16 + k))
const stap = (d: number) => { gekozen.value = (gekozen.value + d + 128) % 128 }
</script>

<template>
  <div class="at">
    <div class="at-raster" role="grid" aria-label="ASCII-tabel">
      <div v-for="(rij, r) in rijen" :key="r" class="at-rij" role="row">
        <button v-for="n in rij" :key="n" type="button" class="at-cel" :class="{ 'is-stuur': stuur(n), 'is-kies': n === gekozen }" :aria-label="`nummer ${n}`" :aria-pressed="n === gekozen" @click="gekozen = n">
          <span class="at-teken">{{ label(n) }}</span><span class="at-nr">{{ n }}</span>
        </button>
      </div>
    </div>
    <div class="at-paneel">
      <div class="at-groot" :class="{ 'is-stuur': stuur(gekozen) }">{{ label(gekozen) }}</div>
      <div class="at-info">
        <div class="at-zin">Nummer <b>{{ gekozen }}</b> is {{ naam }}.</div>
        <div class="at-bits"><span v-for="(b, i) in bits" :key="i" class="at-bit" :class="{ 'is-een': b === '1' }">{{ b }}</span><span class="at-bits-uitleg">de zeven bits van {{ gekozen }}</span></div>
        <div class="at-py"><code>ord({{ pyTeken }})</code> geeft <b>{{ gekozen }}</b> <span class="at-sep">·</span> <code>chr({{ gekozen }})</code> geeft <b>{{ pyTeken }}</b></div>
        <div v-if="letter" class="at-letter">{{ letter }}</div>
      </div>
      <div class="at-knoppen">
        <button type="button" @click="stap(-1)" aria-label="Vorig teken">← Vorige</button>
        <button type="button" @click="stap(1)" aria-label="Volgend teken">Volgende →</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.at { width: 880px; max-width: 100%; }
.at-raster { display: flex; flex-direction: column; gap: 3px; }
.at-rij { display: grid; grid-template-columns: repeat(16, 1fr); gap: 3px; }
.at-cel { font: inherit; border: 0; border-radius: 6px; background: rgb(184 207 176 / 0.35); padding: 2px 0; cursor: pointer; display: flex; flex-direction: column; align-items: center; line-height: 1.1; color: var(--c-ink, #1b1f1c); min-width: 0; }
.at-cel.is-stuur { background: rgb(27 31 28 / 0.08); }
.at-cel.is-kies { background: #d62828; color: #fff; }
.at-teken { font: 800 17px ui-monospace, Menlo, monospace; min-height: 1.1em; }
.is-stuur .at-teken { font-size: 11px; }
.at-nr { font-size: 11px; opacity: 0.65; }
.at-paneel { display: flex; gap: 18px; align-items: center; margin-top: 12px; flex-wrap: wrap; }
.at-groot { width: 90px; height: 90px; border-radius: 14px; background: var(--c-sage, #b8cfb0); display: grid; place-items: center; font: 800 48px ui-monospace, Menlo, monospace; color: var(--c-forest, #1e3a2b); flex: none; }
.at-groot.is-stuur { font-size: 24px; background: rgb(27 31 28 / 0.1); }
.at-info { display: flex; flex-direction: column; gap: 6px; flex: 1; min-width: 260px; font-size: 18px; }
.at-bits { display: flex; gap: 4px; align-items: center; flex-wrap: wrap; }
.at-bit { width: 30px; height: 34px; display: grid; place-items: center; border-radius: 6px; font: 800 20px ui-monospace, Menlo, monospace; background: rgb(184 207 176 / 0.35); }
.at-bit.is-een { background: var(--c-forest, #1e3a2b); color: #f5efe0; }
.at-bits-uitleg { font-size: 14px; opacity: 0.7; margin-left: 6px; }
.at-py code { font: 700 17px ui-monospace, Menlo, monospace; background: rgb(27 31 28 / 0.07); padding: 1px 6px; border-radius: 5px; }
.at-sep { opacity: 0.4; margin: 0 4px; }
.at-letter { font-weight: 700; color: var(--c-forest, #1e3a2b); }
.at-knoppen { display: flex; flex-direction: column; gap: 6px; }
.at-knoppen button { font: inherit; font-size: 16px; font-weight: 700; padding: 6px 14px; border-radius: 999px; border: 2px solid var(--c-forest, #1e3a2b); background: transparent; color: var(--c-forest, #1e3a2b); cursor: pointer; }
@media (max-width: 640px) { .at-teken { font-size: 11px; } .is-stuur .at-teken { font-size: 7px; } .at-nr { font-size: 8px; } .at-info { font-size: 16px; } }
</style>
