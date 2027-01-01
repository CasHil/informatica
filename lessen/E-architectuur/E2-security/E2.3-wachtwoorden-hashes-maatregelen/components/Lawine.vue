<script setup lang="ts">
/**
 * Het lawine-effect van een hash: twee teksten die bijna gelijk zijn krijgen een totaal andere
 * SHA-256-hash. De hash wordt in het onderdeel zelf uitgerekend (geen netwerk, geen wachttijd), voor
 * allebei de teksten. Verschillende tekens in de hex-tekst staan geel, en een raster van 16 bij 16
 * toont welke van de 256 bits verschillen. Interactief, zonder klikken.
 *
 *   <Lawine />   <Lawine a="wachtwoord1" b="wachtwoord2" />
 */
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{ a?: string; b?: string }>(), { a: 'wachtwoord1', b: 'wachtwoord2' })
const tekstA = ref(props.a)
const tekstB = ref(props.b)

// SHA-256, volgens FIPS 180-4. Geeft 32 bytes terug.
const K = Uint32Array.from([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
])
const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n))
function sha256(tekst: string): Uint8Array {
  const inv = new TextEncoder().encode(tekst)
  const lengte = Math.ceil((inv.length + 9) / 64) * 64
  const m = new Uint8Array(lengte)
  m.set(inv)
  m[inv.length] = 0x80
  const dv = new DataView(m.buffer)
  dv.setUint32(lengte - 8, Math.floor((inv.length * 8) / 2 ** 32))
  dv.setUint32(lengte - 4, (inv.length * 8) >>> 0)
  const h = Uint32Array.from([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19])
  const w = new Uint32Array(64)
  for (let blok = 0; blok < lengte; blok += 64) {
    for (let i = 0; i < 16; i++) w[i] = dv.getUint32(blok + i * 4)
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3)
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10)
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0
    }
    let [a, b, c, d, e, f, g, hh] = h
    for (let i = 0; i < 64; i++) {
      const t1 = (hh + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0
      const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0
      hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0
    }
    h[0] += a; h[1] += b; h[2] += c; h[3] += d; h[4] += e; h[5] += f; h[6] += g; h[7] += hh
  }
  const uit = new Uint8Array(32)
  const uv = new DataView(uit.buffer)
  h.forEach((x, i) => uv.setUint32(i * 4, x))
  return uit
}
const hex = (b: Uint8Array) => [...b].map((x) => x.toString(16).padStart(2, '0')).join('')
const bitjes = (b: Uint8Array) => [...b].flatMap((x) => x.toString(2).padStart(8, '0').split('').map(Number))

const hashA = computed(() => sha256(tekstA.value))
const hashB = computed(() => sha256(tekstB.value))
const hexA = computed(() => hex(hashA.value))
const hexB = computed(() => hex(hashB.value))
const verschilBits = computed(() => { const a = bitjes(hashA.value), b = bitjes(hashB.value); return a.map((x, i) => x !== b[i]) })
const aantalBits = computed(() => verschilBits.value.filter(Boolean).length)
const aantalHex = computed(() => [...hexA.value].filter((c, i) => c !== hexB.value[i]).length)
const gelijk = computed(() => tekstA.value === tekstB.value)
const rijen = (s: string) => Array.from({ length: 4 }, (_, r) => s.slice(r * 16, r * 16 + 16))
// Hoeveel tekens wijken af van A (voor de zin onder de invoer).
const verschilTekens = computed(() => {
  const a = [...tekstA.value], b = [...tekstB.value]
  if (a.length !== b.length) return null
  return a.filter((c, i) => c !== b[i]).length
})
const VOORBEELDEN = [
  { naam: 'Eén letter anders', a: 'wachtwoord1', b: 'wachtwoord2' },
  { naam: 'Alleen een hoofdletter', a: 'wachtwoord1', b: 'Wachtwoord1' },
  { naam: 'Eén teken erbij', a: 'wachtwoord1', b: 'wachtwoord1!' },
  { naam: 'Precies hetzelfde', a: 'wachtwoord1', b: 'wachtwoord1' },
]
const kies = (v: (typeof VOORBEELDEN)[number]) => { tekstA.value = v.a; tekstB.value = v.b }
const percentage = computed(() => Math.round((aantalBits.value / 256) * 100))
const zin = computed(() => {
  if (gelijk.value) return 'Dezelfde tekst geeft altijd precies dezelfde hash. Daardoor kun je een wachtwoord controleren zonder het zelf te bewaren.'
  const wat = verschilTekens.value === 1 ? 'Er is één teken anders. ' : verschilTekens.value === null ? 'De teksten zijn niet even lang. ' : `Er zijn ${verschilTekens.value} tekens anders. `
  return `${wat}Toch verschillen ${aantalBits.value} van de 256 bits in de hash, ${percentage.value} procent, en ${aantalHex.value} van de 64 hex-tekens. Bij een kleine verandering blijft er niets herkenbaars over: dat is het lawine-effect.`
})
</script>

<template>
  <div class="lw">
    <div class="lw-invoer">
      <label>Tekst A <input v-model="tekstA" type="text" spellcheck="false" autocomplete="off" aria-label="Tekst A"></label>
      <label>Tekst B <input v-model="tekstB" type="text" spellcheck="false" autocomplete="off" aria-label="Tekst B"></label>
    </div>
    <div class="lw-voorbeelden">
      <span>Voorbeelden:</span>
      <button v-for="v in VOORBEELDEN" :key="v.naam" type="button" @click="kies(v)">{{ v.naam }}</button>
    </div>
    <div class="lw-hashes">
      <div>
        <div class="lw-kopje">SHA-256 van A</div>
        <div class="lw-hex"><span v-for="(r, i) in rijen(hexA)" :key="i" class="lw-hexrij"><span v-for="(c, j) in r" :key="j" :class="{ 'is-ver': !gelijk && c !== hexB[i * 16 + j] }">{{ c }}</span></span></div>
      </div>
      <div>
        <div class="lw-kopje">SHA-256 van B</div>
        <div class="lw-hex"><span v-for="(r, i) in rijen(hexB)" :key="i" class="lw-hexrij"><span v-for="(c, j) in r" :key="j" :class="{ 'is-ver': !gelijk && c !== hexA[i * 16 + j] }">{{ c }}</span></span></div>
      </div>
    </div>
    <div class="lw-bits">
      <div class="lw-raster" role="img" :aria-label="`${aantalBits} van de 256 bits verschillen`">
        <span v-for="(v, i) in verschilBits" :key="i" :class="{ 'is-ver': v }" />
      </div>
      <div class="lw-tel"><b>{{ aantalBits }}</b> van 256 bits verschillen<br><small>blauw = bit is anders; bij toeval is dat ongeveer de helft</small></div>
    </div>
    <p class="lw-tekst" aria-live="polite">{{ zin }}</p>
  </div>
</template>

<style scoped>
.lw { width: 100%; max-width: 880px; }
.lw-invoer { display: flex; flex-wrap: wrap; gap: 10px 16px; }
.lw-invoer label { display: flex; flex-direction: column; gap: 3px; font-weight: 700; font-size: 15px; flex: 1; min-width: 200px; }
.lw-invoer input { font: 600 17px ui-monospace, Menlo, monospace; padding: 6px 10px; border: 2px solid color-mix(in srgb, var(--c-ink) 30%, transparent); border-radius: 8px; background: #ffffff; min-width: 0; }
.lw-voorbeelden { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 10px 0; font-size: 14px; }
.lw-voorbeelden button { font: inherit; font-weight: 700; padding: 3px 12px; border-radius: 999px; border: 2px solid var(--c-ink); background: #ffffff; color: var(--c-ink); cursor: pointer; }
.lw-voorbeelden button:hover { background: var(--c-sunflower); }
.lw-hashes { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.lw-kopje { font-weight: 800; font-size: 14px; margin-bottom: 3px; }
.lw-hex { display: flex; flex-direction: column; padding: 8px 10px; border-radius: 10px; background: var(--c-ink); color: var(--c-cream); font: 600 14px/1.5 ui-monospace, Menlo, monospace; }
.lw-hexrij { display: flex; justify-content: space-between; }
.lw-hex .is-ver { background: var(--c-sunflower); color: var(--c-ink); border-radius: 3px; }
.lw-bits { display: flex; flex-wrap: wrap; gap: 14px; align-items: center; margin: 12px 0 4px; }
.lw-raster { display: grid; grid-template-columns: repeat(32, 1fr); width: 256px; gap: 1px; }
.lw-raster span { aspect-ratio: 1; background: color-mix(in srgb, var(--c-ink) 12%, transparent); }
.lw-raster span.is-ver { background: var(--c-sunflower); }
.lw-tel { font-size: 17px; line-height: 1.3; }
.lw-tel small { font-size: 13px; opacity: 0.75; }
.lw-tekst { margin: 8px 0 0; font-size: 19px; line-height: 1.4; min-height: 4.2em; }
@media (max-width: 640px) { .lw-hashes { grid-template-columns: 1fr; } .lw-hex { font-size: 12.5px; } .lw-tekst { font-size: 17px; } }
@container dia (max-width: 700px) {
  .lw-invoer label { font-size: 16px; min-width: 0; }
  .lw-invoer input { font-size: 18px; min-height: 36px; }
  .lw-voorbeelden { font-size: 16px; }
  .lw-voorbeelden button { min-height: 36px; padding: 3px 14px; font-size: 16px; }
  .lw-hashes { grid-template-columns: 1fr 1fr; gap: 8px; }
  .lw-kopje { font-size: 16px; }
  .lw-hex { font-size: 16px; padding: 8px 6px; }
  .lw-tel { font-size: 18px; }
  .lw-tel small { font-size: 16px; }
  .lw-tekst { font-size: 19px; }
}
</style>
