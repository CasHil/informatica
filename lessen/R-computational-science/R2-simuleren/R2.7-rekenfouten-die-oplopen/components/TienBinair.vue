<script setup lang="ts">
/**
 * R2.7: waarom 0,1 niet precies in een computer past. Je schrijft 1/10 als binair
 * breuk door telkens te verdubbelen (stap 1 tot en met 8 is een verdubbeling), ziet dat de
 * cijfers zich eindeloos herhalen (stap 9), ziet waar de computer ze afkapt (stap 10:
 * 53 cijfers vanaf de eerste 1) en wat dat doet met 0,1 + 0,2 (stap 11). Alle getallen
 * komen uit de berekening in de component. Het beeld hangt alleen af van het kliknummer.
 *
 *   <TienBinair />   zet `clicks: 11` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const STAPPEN = 11
const stap = computed(() => Math.min(STAPPEN, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const RIJEN = 8
const kom = (s: string) => s.replace('.', ',')

// 1/10 als binair breuk: verdubbel de teller (noemer 10); komt er 10 of meer uit, dan is het cijfer 1.
interface Rij { rest: number; dubbel: number; cijfer: number; nieuwRest: number }
const rijen = computed<Rij[]>(() => {
  const uit: Rij[] = []
  let n = 1
  for (let i = 0; i < 70; i++) {
    const d = n * 2
    const cijfer = d >= 10 ? 1 : 0
    const nieuw = d - cijfer * 10
    uit.push({ rest: n, dubbel: d, cijfer, nieuwRest: nieuw })
    n = nieuw
  }
  return uit
})
const dec = (n: number) => kom((n / 10).toString())
const cijfers = computed(() => rijen.value.map((r) => r.cijfer).join(''))
// Eerste rij waarvan de rest al eerder voorkwam: vanaf daar herhaalt alles zich.
const herhaal = computed(() => {
  const gezien = new Map<number, number>()
  for (let i = 0; i < rijen.value.length; i++) {
    const r = rijen.value[i].nieuwRest
    const eerder = gezien.get(r)
    if (eerder !== undefined) return { van: eerder + 1, lengte: i - eerder }
    gezien.set(r, i)
  }
  return { van: 0, lengte: 0 }
})

// Wat de computer bewaart: 53 cijfers vanaf de eerste 1.
const opgeslagen = computed(() => {
  const buf = new DataView(new ArrayBuffer(8))
  buf.setFloat64(0, 0.1)
  const mant = (BigInt(buf.getUint32(0) & 0xfffff) << 32n | BigInt(buf.getUint32(4))) | (1n << 52n)
  const e = ((buf.getUint32(0) >>> 20) & 0x7ff) - 1075
  const bits = mant.toString(2).padStart(-e, '0') // cijfers achter de komma
  return bits
})
const eerste1 = computed(() => cijfers.value.indexOf('1') + 1) // 1-gebaseerd
const LEN = computed(() => opgeslagen.value.length)
const exact = computed(() => cijfers.value.slice(0, LEN.value + 8))
const groepen = (s: string) => s.replace(/(.{4})/g, '$1 ').trim()
const afwijkend = computed(() => Array.from(opgeslagen.value).map((c, i) => c !== exact.value[i]))
const eerstAfwijking = computed(() => afwijkend.value.indexOf(true))
const CIJFERS_ACHTER_KOMMA = 25
const opgeslagenDecimaal = computed(() => kom((0.1).toFixed(CIJFERS_ACHTER_KOMMA)))
const som = computed(() => kom(String(0.1 + 0.2)))
const gelijk = computed(() => 0.1 + 0.2 === 0.3)

const tekst = computed(() => {
  const s = stap.value
  if (s === 0) return 'Je schrijft 1/10 (0,1) als binair kommagetal. Achter de komma staan plekken van een half, een kwart, een achtste, enzovoort. Daarvoor verdubbel je 0,1 telkens: komt er 1 of meer uit, dan is het cijfer 1, anders 0.'
  if (s <= RIJEN) {
    const r = rijen.value[s - 1]
    const rest = r.cijfer ? ` Dat is 1 of meer, dus het cijfer is 1. Je haalt die 1 eraf en gaat verder met ${dec(r.nieuwRest)}.` : ' Dat is minder dan 1, dus het cijfer is 0 en je gaat verder met hetzelfde getal.'
    return `${dec(r.rest)} × 2 = ${dec(r.dubbel)}.${rest}`
  }
  if (s === 9) {
    const h = herhaal.value
    const stuk = cijfers.value.slice(h.van, h.van + h.lengte)
    return `Na verdubbeling ${h.van + h.lengte} is de rest ${dec(rijen.value[h.van + h.lengte - 1].nieuwRest)}, net als na verdubbeling ${h.van}. Dus nu begint het opnieuw, en de cijfers ${stuk} blijven zich eindeloos herhalen. 0,1 is in binair nooit klaar, zoals 1/3 = 0,333... in decimaal.`
  }
  if (s === 10) {
    return `Een computer heeft per getal maar een vast aantal plekken: 53 cijfers vanaf de eerste 1. De rest valt weg en het laatste stukje wordt afgerond. Daardoor is de opgeslagen waarde net iets anders: ${opgeslagenDecimaal.value}, een klein beetje boven 0,1.`
  }
  return `Het kleine verschil blijft in elke berekening mee. 0,1 + 0,2 geeft ${som.value} en niet 0,3. In Python is 0.1 + 0.2 == 0.3 daarom ${gelijk.value ? 'True' : 'False'}.`
})
</script>

<template>
  <div class="tb">
    <table v-if="stap >= 1 && stap <= 9" class="tb-tabel">
      <thead><tr><th>Getal</th><th>× 2</th><th>Cijfer</th><th>Rest</th></tr></thead>
      <tbody>
        <tr v-for="(r, i) in rijen.slice(0, Math.min(stap, RIJEN))" :key="i" :class="{ 'is-nu': stap === i + 1 }">
          <td>{{ dec(r.rest) }}</td><td>{{ dec(r.dubbel) }}</td>
          <td class="tb-cijfer" :class="{ 'is-een': r.cijfer }">{{ r.cijfer }}</td><td>{{ dec(r.nieuwRest) }}</td>
        </tr>
      </tbody>
    </table>
    <div v-if="stap <= 9" class="tb-strook">
      <span class="tb-lab">0,1 in binair =</span>
      <span class="tb-bits">0,<template v-for="(c, i) in cijfers.slice(0, stap >= 9 ? 21 : Math.min(stap, RIJEN))" :key="i"><span :class="{ 'is-herhaal': stap === 9 && i >= herhaal.van && Math.floor((i - herhaal.van) / herhaal.lengte) % 2 === 0, 'is-herhaal2': stap === 9 && i >= herhaal.van && Math.floor((i - herhaal.van) / herhaal.lengte) % 2 === 1 }">{{ c }}</span></template><span v-if="stap >= 9">…</span></span>
    </div>
    <div v-if="stap >= 10" class="tb-vergelijk">
      <div class="tb-regel"><span class="tb-lab">Echt (eindeloos)</span><span class="tb-bits">0,{{ groepen(exact.slice(0, LEN)) }} <span class="tb-rest">{{ groepen(exact.slice(LEN)) }}…</span></span></div>
      <div class="tb-regel"><span class="tb-lab">Opgeslagen</span><span class="tb-bits">0,{{ groepen(opgeslagen) }}</span></div>
      <div class="tb-noot">De computer bewaart {{ LEN - eerste1 + 1 }} cijfers, vanaf de eerste 1 (cijfer {{ eerste1 }}), en rondt het laatste af{{ eerstAfwijking >= 0 ? `: vanaf cijfer ${eerstAfwijking + 1} wijkt hij af` : '' }}.</div>
    </div>
    <div v-if="stap === 11" class="tb-som">
      <span>0,1 + 0,2 =</span><b>{{ som }}</b><span class="tb-ongelijk">≠ 0,3</span>
    </div>
    <p class="tb-tekst">{{ tekst }}</p>
  </div>
</template>

<style scoped>
.tb { width: 880px; max-width: 100%; }
.tb-tabel { border-collapse: separate; border-spacing: 4px; font: 700 20px ui-monospace, Menlo, monospace; }
.tb-tabel th { font: 700 15px system-ui, sans-serif; color: color-mix(in srgb, var(--c-ink) 60%, transparent); padding: 0 12px; }
.tb-tabel td { text-align: center; min-width: 90px; height: 30px; background: rgb(165 216 230 / 0.35); border-radius: 6px; }
.tb-tabel td.tb-cijfer { background: transparent; border: 2px solid color-mix(in srgb, var(--c-ink) 20%, transparent); font-weight: 800; }
.tb-tabel td.tb-cijfer.is-een { background: var(--c-sage); border-color: transparent; }
.tb-tabel tr.is-nu td { box-shadow: 0 0 0 3px #d62828; }
.tb-strook, .tb-regel { display: flex; align-items: baseline; gap: 12px; margin-top: 8px; flex-wrap: wrap; }
.tb-lab { font-weight: 800; color: var(--c-forest); min-width: 150px; font-size: 17px; }
.tb-bits { font: 800 22px ui-monospace, Menlo, monospace; letter-spacing: 1px; overflow-wrap: anywhere; }
.tb-bits .is-herhaal { background: var(--c-sage); border-radius: 3px; }
.tb-bits .is-herhaal2 { background: var(--c-sunflower); border-radius: 3px; }
.tb-rest { color: var(--c-muted); }
.tb-noot { margin-top: 6px; font-size: 16px; color: color-mix(in srgb, var(--c-ink) 75%, transparent); }
.tb-som { display: flex; gap: 14px; align-items: baseline; margin-top: 10px; font-size: 24px; font-weight: 700; }
.tb-som b { font: 800 28px ui-monospace, Menlo, monospace; color: #d62828; }
.tb-ongelijk { color: #d62828; }
.tb-tekst { margin: 10px 0 0; font-size: 20px; line-height: 1.4; min-height: 4.2em; }
@media (max-width: 640px) { .tb-bits { font-size: 15px; letter-spacing: 0; } .tb-lab { min-width: 0; } .tb-tekst { font-size: 17px; } .tb-tabel td { min-width: 60px; } }
@container dia (max-width: 700px) {
.tb-bits { font-size: 16px; }
.tb-tabel th { font-size: 16px; }
.tb-tekst { font-size: 18px; }
}
</style>
