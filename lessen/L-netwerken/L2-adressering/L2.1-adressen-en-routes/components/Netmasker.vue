<script setup lang="ts">
/**
 * Een netmasker aan het werk: twee IPv4-adressen en een maskerlengte (/n). Het masker is n enen
 * gevolgd door nullen. Een adres EN het masker, bit voor bit, laat alleen het netwerkdeel over:
 * het netwerkadres. Zijn die voor twee adressen gelijk, dan zitten ze in hetzelfde netwerk. Alle bits en
 * getallen worden berekend uit wat er is ingevuld. Interactief; de zin onderaan zegt wat er
 * uitkomt. Zonder klikken, dus op een slide zonder `clicks`.
 *
 *   <Netmasker />   <Netmasker a="192.168.4.20" b="192.168.5.20" :lengte="23" />
 */
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{ a?: string; b?: string; lengte?: number }>(), {
  a: '192.168.5.20', b: '192.168.5.200', lengte: 24,
})
const adresA = ref(props.a)
const adresB = ref(props.b)
const lengte = ref(props.lengte)

const VOORBEELDEN = [
  { naam: 'Zelfde netwerk', a: '192.168.5.20', b: '192.168.5.200', n: 24 },
  { naam: 'Ander netwerk', a: '192.168.5.20', b: '192.168.6.20', n: 24 },
  { naam: 'Alleen het masker verandert', a: '192.168.4.20', b: '192.168.5.20', n: 23 },
]
const kies = (v: (typeof VOORBEELDEN)[number]) => { adresA.value = v.a; adresB.value = v.b; lengte.value = v.n }

const parse = (s: string): number[] | null => {
  const d = s.trim().split('.')
  if (d.length !== 4 || d.some((x) => !/^\d{1,3}$/.test(x) || +x > 255)) return null
  return d.map(Number)
}
const A = computed(() => parse(adresA.value))
const B = computed(() => parse(adresB.value))
const maskerDelen = computed(() => [0, 1, 2, 3].map((g) => {
  const enen = Math.max(0, Math.min(8, lengte.value - g * 8))
  return (255 << (8 - enen)) & 255
}))
const bits = (n: number) => n.toString(2).padStart(8, '0').split('')
const en = (x: number[] | null) => (x ? x.map((d, g) => d & maskerDelen.value[g]) : null)
const netA = computed(() => en(A.value))
const netB = computed(() => en(B.value))
const punt = (x: number[] | null) => (x ? x.join('.') : '?')
const gelijk = computed(() => !!netA.value && !!netB.value && punt(netA.value) === punt(netB.value))
const aantal = computed(() => (2 ** (32 - lengte.value)).toLocaleString('nl-NL'))

interface Rij { naam: string; delen: number[] | null; soort: 'adres' | 'masker' | 'uitkomst'; fout?: string }
const rijen = computed<Rij[]>(() => [
  { naam: 'Adres A', delen: A.value, soort: 'adres', fout: 'Geen geldig adres' },
  { naam: 'Masker', delen: maskerDelen.value, soort: 'masker' },
  { naam: 'A EN masker', delen: netA.value, soort: 'uitkomst' },
  { naam: 'Adres B', delen: B.value, soort: 'adres', fout: 'Geen geldig adres' },
  { naam: 'B EN masker', delen: netB.value, soort: 'uitkomst' },
])
const isNet = (g: number, i: number) => g * 8 + i < lengte.value

const zin = computed(() => {
  if (!A.value || !B.value) return 'Vul bij A en B een geldig adres in: vier getallen van 0 tot en met 255 met punten ertussen.'
  const delen = `Het netwerkadres van A is ${punt(netA.value)} en dat van B is ${punt(netB.value)}.`
  return gelijk.value
    ? `${delen} Die zijn gelijk: A en B zitten in hetzelfde netwerk, ze kunnen elkaar direct bereiken.`
    : `${delen} Die verschillen: A en B zitten in verschillende netwerken, dus een pakketje gaat via een router.`
})
</script>

<template>
  <div class="nm">
    <div class="nm-bedien">
      <label>Adres A <input v-model="adresA" type="text" inputmode="decimal" :class="{ 'is-fout': !A }" aria-label="Adres A"></label>
      <label>Adres B <input v-model="adresB" type="text" inputmode="decimal" :class="{ 'is-fout': !B }" aria-label="Adres B"></label>
      <label class="nm-schuif">Lengte van het masker: <b>/{{ lengte }}</b>
        <input v-model.number="lengte" type="range" min="1" max="31" aria-label="Lengte van het masker">
      </label>
    </div>
    <div class="nm-voorbeelden">
      <span>Voorbeelden:</span>
      <button v-for="v in VOORBEELDEN" :key="v.naam" type="button" @click="kies(v)">{{ v.naam }}</button>
    </div>
    <div class="nm-tabel">
      <div v-for="r in rijen" :key="r.naam" class="nm-rij" :class="`is-${r.soort}`">
        <div class="nm-naam">{{ r.naam }}</div>
        <div v-if="r.delen" class="nm-groepen">
          <div v-for="(d, g) in r.delen" :key="g" class="nm-groep">
            <span class="nm-bits">
              <span v-for="(b, i) in bits(d)" :key="i" class="nm-bit" :class="{ 'is-net': isNet(g, i), 'is-een': b === '1' }">{{ b }}</span>
            </span>
            <span class="nm-getal">{{ d }}</span>
          </div>
        </div>
        <div v-else class="nm-leeg">{{ r.fout ?? '–' }}</div>
      </div>
    </div>
    <p class="nm-uit">Het masker /{{ lengte }} heeft {{ lengte }} enen en {{ 32 - lengte }} nullen. Het netwerk heeft {{ aantal }} adressen.</p>
    <p class="nm-tekst" :class="{ 'is-gelijk': gelijk }" aria-live="polite">{{ zin }}</p>
  </div>
</template>

<style scoped>
.nm { width: 100%; max-width: 880px; font-size: 16px; }
.nm-bedien { display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: end; }
.nm-bedien label { display: flex; flex-direction: column; gap: 3px; font-weight: 700; font-size: 15px; }
.nm-bedien input[type=text] { font: inherit; font-weight: 600; width: 160px; padding: 5px 8px; border: 2px solid color-mix(in srgb, var(--c-ink) 30%, transparent); border-radius: 8px; background: #ffffff; }
.nm-bedien input.is-fout { border-color: #d62828; }
.nm-schuif { flex: 1; min-width: 200px; }
.nm-schuif input { width: 100%; }
.nm-voorbeelden { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 10px 0; font-size: 14px; }
.nm-voorbeelden button { font: inherit; font-weight: 700; padding: 3px 12px; border-radius: 999px; border: 2px solid var(--c-ink); background: #ffffff; color: var(--c-ink); cursor: pointer; }
.nm-voorbeelden button:hover { background: var(--c-sunflower); }
.nm-tabel { display: flex; flex-direction: column; gap: 6px; }
.nm-rij { display: grid; grid-template-columns: 96px 1fr; gap: 8px; align-items: center; }
.nm-rij.is-uitkomst { margin-bottom: 8px; }
.nm-naam { font-weight: 800; font-size: 14px; }
.nm-groepen { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
.nm-groep { display: flex; flex-direction: column; align-items: center; min-width: 0; }
.nm-bits { display: flex; width: 100%; }
.nm-bit { flex: 1; min-width: 0; text-align: center; font: 700 14px/22px ui-monospace, Menlo, monospace; background: color-mix(in srgb, var(--c-ink) 7%, transparent); color: var(--c-muted); }
.nm-bit.is-net { background: var(--c-sage); color: var(--c-ink); }
.is-masker .nm-bit.is-een { background: var(--c-ink); color: var(--c-cream); }
.is-uitkomst .nm-bit.is-net { background: var(--c-moss); color: var(--c-cream); }
.is-uitkomst .nm-bit:not(.is-net) { background: color-mix(in srgb, var(--c-ink) 4%, transparent); color: var(--c-muted); }
.nm-getal { font-weight: 800; font-size: 15px; }
.nm-leeg { color: #d62828; font-weight: 700; }
.nm-uit { margin: 6px 0; font-size: 15px; color: #3b3f3c; }
.nm-tekst { margin: 6px 0 0; font-size: 19px; line-height: 1.4; font-weight: 600; padding: 8px 12px; border-radius: 10px; background: rgb(214 40 40 / 0.1); }
.nm-tekst.is-gelijk { background: rgb(74 72 128 / 0.18); }
@media (max-width: 560px) { .nm-rij { grid-template-columns: 1fr; gap: 2px; } .nm-bit { font-size: 11px; } .nm-getal { font-size: 13px; } }
@container dia (max-width: 700px) {
  .nm-bedien label, .nm-voorbeelden, .nm-naam, .nm-getal, .nm-uit { font-size: 16px; }
  .nm-bedien input[type=text] { min-height: 36px; }
  .nm-schuif input { min-height: 36px; }
  .nm-voorbeelden button { min-height: 36px; }
  .nm-rij { grid-template-columns: 1fr; gap: 2px; }
  .nm-bit { font-size: 16px; }
  .nm-tekst { font-size: 19px; }
}
</style>
