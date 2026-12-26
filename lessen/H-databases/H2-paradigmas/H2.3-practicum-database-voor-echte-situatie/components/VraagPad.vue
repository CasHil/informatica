<script setup lang="ts">
/**
 * De vragentest: loop elke vraag door het model. Tabellen staan naast elkaar met hun kolommen;
 * tussen twee buren staat een lijn als er een verwijzing is. Een vraag volgt een pad van tabel
 * naar tabel. Ontbreekt een lijn op dat pad, dan stopt het pad daar: een gele "?" staat in de kloof.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   klik 0           alleen het model
 *   klik 2k+1        vraag k staat boven het model (voorspel: kan het model dit beantwoorden?)
 *   klik 2k+2        het pad van vraag k wordt gevolgd (geel), tot het stuk loopt
 *   laatste klik     alleen met `herstel`: de ontbrekende verwijzing is toegevoegd
 *
 * Zet `clicks:` op de slide op 2 * vragen.length (+ 1 met herstel).
 *
 *   <VraagPad :tabellen="[{ naam: 'leerlingen', kolommen: ['leerling_id', 'naam'] }, ...]"
 *             :verbanden="[{ tussen: 0, links: '1', rechts: 'N' }]"
 *             :vragen="[{ tekst: '...', pad: [0, 1] }]"
 *             :herstel="{ tussen: 1, links: '1', rechts: 'N', tabel: 1, kolom: 'broodje_id' }" />
 *
 * `tussen: i` is de lijn tussen tabel i en tabel i + 1.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Tab { naam: string; kolommen: string[]; sleutel?: string }
interface Verband { tussen: number; links: string; rechts: string }
interface Vraag { tekst: string; pad: number[] }
interface Herstel extends Verband { tabel: number; kolom: string }

const props = defineProps<{ tabellen: Tab[]; verbanden: Verband[]; vragen: Vraag[]; herstel?: Herstel }>()
const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)
const hersteld = computed(() => !!props.herstel && klik.value >= props.vragen.length * 2 + 1)
const vraagNr = computed(() => (klik.value === 0 ? -1 : Math.min(Math.floor((klik.value - 1) / 2), props.vragen.length - 1)))
const toonPad = computed(() => vraagNr.value >= 0 && klik.value >= 2 * vraagNr.value + 2)
const vraag = computed(() => (vraagNr.value >= 0 ? props.vragen[vraagNr.value] : null))

const lijnen = computed<Verband[]>(() => (hersteld.value && props.herstel ? [...props.verbanden, props.herstel] : props.verbanden))
const heeftLijn = (i: number) => lijnen.value.some(v => v.tussen === i)
const lijn = (i: number) => lijnen.value.find(v => v.tussen === i)

// Het pad loopt van pad[0] zolang er een lijn is tussen twee opeenvolgende tabellen.
const bereikt = computed<number[]>(() => {
  if (!vraag.value || !toonPad.value) return []
  const p = vraag.value.pad
  const uit = [p[0]]
  for (let s = 1; s < p.length; s++) {
    if (!heeftLijn(Math.min(p[s - 1], p[s]))) break
    uit.push(p[s])
  }
  return uit
})
const stuk = computed(() => {
  if (!vraag.value || !toonPad.value) return -1
  const p = vraag.value.pad
  for (let s = 1; s < p.length; s++) if (!heeftLijn(Math.min(p[s - 1], p[s]))) return Math.min(p[s - 1], p[s])
  return -1
})
const lijnOpPad = (i: number) => {
  const b = bereikt.value
  for (let s = 1; s < b.length; s++) if (Math.min(b[s - 1], b[s]) === i) return true
  return false
}
const nieuweKolom = (t: number, k: string) => hersteld.value && props.herstel?.tabel === t && props.herstel.kolom === k
const kolommen = (t: number) => {
  const lijst = [...props.tabellen[t].kolommen]
  if (hersteld.value && props.herstel?.tabel === t && !lijst.includes(props.herstel.kolom)) lijst.push(props.herstel.kolom)
  return lijst
}
</script>

<template>
  <div class="vp">
    <p class="vp-vraag" :class="{ 'is-leeg': !vraag }">{{ vraag ? vraag.tekst : 'Het model van de kantine. Schrijf per vraag J of N.' }}</p>
    <div class="vp-rij">
      <template v-for="(t, i) in tabellen" :key="t.naam">
        <div class="vp-tab" :class="{ 'is-pad': bereikt.includes(i), 'is-dof': toonPad && !bereikt.includes(i) }">
          <div class="vp-kop">{{ t.naam }}</div>
          <div
            v-for="k in kolommen(i)" :key="k" class="vp-kol"
            :class="{ 'is-sleutel': k === t.sleutel, 'is-nieuw': nieuweKolom(i, k) }"
          >{{ k }}</div>
        </div>
        <div v-if="i < tabellen.length - 1" class="vp-gat">
          <template v-if="heeftLijn(i)">
            <span class="vp-n vp-n-l">{{ lijn(i)?.links }}</span>
            <span class="vp-lijn" :class="{ 'is-pad': lijnOpPad(i) }" />
            <span class="vp-n vp-n-r">{{ lijn(i)?.rechts }}</span>
          </template>
          <template v-else>
            <span class="vp-lijn is-leeg" />
            <span v-if="stuk === i" class="vp-vraagteken">?</span>
          </template>
        </div>
      </template>
    </div>
  </div>
</template>

<style>
.vp { margin-top: 6px; }
.slidev-layout p.vp-vraag { font-size: 32px; font-weight: 700; color: var(--c-forest); min-height: 84px; margin: 0 0 24px; line-height: 1.2; }
.slidev-layout p.vp-vraag.is-leeg { color: var(--c-moss); font-weight: 300; }
.vp-rij { display: flex; align-items: flex-start; }
.vp-tab { width: 240px; flex: none; border: 2px solid var(--c-forest); border-radius: 6px; background: var(--c-cream); overflow: hidden; transition: opacity 0.3s, background-color 0.3s; }
.vp-tab.is-pad { background: var(--c-sunflower); }
.vp-tab.is-dof { opacity: 0.4; }
.vp-kop { background: var(--c-forest); color: var(--c-cream); font-family: var(--f-mono); font-weight: 700; font-size: 22px; padding: 6px 12px; }
.vp-kol { font-family: var(--f-mono); font-size: 20px; line-height: 1.2; padding: 7px 12px; border-top: 1px solid var(--c-sage); }
.vp-kol.is-sleutel { text-decoration: underline; text-underline-offset: 3px; font-weight: 700; }
.vp-kol.is-nieuw { background: var(--c-sunflower); font-weight: 700; }
.vp-tab.is-pad .vp-kol { border-top-color: var(--c-forest); }
.vp-gat { position: relative; width: 64px; flex: none; height: 64px; }
.vp-lijn { position: absolute; left: 0; right: 0; top: 30px; height: 0; border-top: 4px solid var(--c-sage); transition: border-color 0.3s; }
.vp-lijn.is-pad { border-top-color: var(--c-sunflower); }
.vp-lijn.is-leeg { border-top: 4px dashed var(--c-sage); }
.vp-n { position: absolute; top: 0; font-family: var(--f-mono); font-weight: 700; font-size: 22px; color: var(--c-forest); }
.vp-n-l { left: 2px; top: 0; }
.vp-n-r { right: 2px; top: 0; }
.vp-vraagteken { position: absolute; left: 50%; top: 12px; transform: translateX(-50%); width: 36px; height: 36px; line-height: 36px; text-align: center; border-radius: 50%; background: var(--c-sunflower); color: var(--c-ink); font-weight: 900; font-size: 24px; }
@container dia (max-width: 700px) {
  .slidev-layout p.vp-vraag { font-size: 24px; min-height: 0; margin-bottom: 12px; }
  .vp-rij { flex-direction: column; align-items: center; }
  .vp-tab { width: 100%; max-width: 320px; }
  .vp-kop { font-size: 20px; padding: 4px 12px; }
  .vp-kol { font-size: 18px; padding: 4px 12px; }
  .vp-gat { width: 100%; max-width: 320px; height: 52px; }
  .vp-lijn { left: 50%; right: auto; top: 0; bottom: 0; height: auto; width: 0; border-top: 0; border-left: 4px solid var(--c-sage); }
  .vp-lijn.is-pad { border-left-color: var(--c-sunflower); }
  .vp-lijn.is-leeg { border-top: 0; border-left: 4px dashed var(--c-sage); }
  .vp-n { font-size: 18px; left: calc(50% + 10px); right: auto; }
  .vp-n-l { top: 0; }
  .vp-n-r { top: auto; bottom: 0; }
  .vp-vraagteken { top: 8px; }
}
</style>
