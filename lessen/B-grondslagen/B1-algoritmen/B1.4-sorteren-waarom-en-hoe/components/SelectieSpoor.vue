<script setup lang="ts">
/**
 * Sorteren door selectie, één klik per denkstap. Kaarten liggen op plekken 0, 1, 2, ...
 * Elke ronde zoekt de kleinste kaart in het ongesorteerde deel (rechts) met het recept
 * "de kleinste tot nu toe" uit D1.14, en wisselt die met de eerste plek van dat deel.
 * Het gesorteerde deel (links, donker) groeit elke ronde met één kaart. Bij een wissel
 * schuiven de twee kaarten echt van plek. Het beeld hangt alleen af van het kliknummer:
 * vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
 *
 *   <SelectieSpoor :lijst="[35, 29, 42, 18, 7, 13]" :detail="1" />
 *   <SelectieSpoor :lijst="[...]" stil />        alleen de kaarten, geen stappen
 *
 * `detail`: zoveel rondes (vanaf de eerste) krijgen één klik per vergelijking. Latere rondes
 * krijgen twee klikken: de kleinste aanwijzen, dan wisselen.
 * Aantal stappen = 1 + per gedetailleerde ronde (n - r + 1) + per andere ronde 2, met
 * r het rondenummer vanaf 0 en n het aantal kaarten. Voor 6 kaarten en detail 1: 16.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useBeeld } from '../../../../../addon/gedeeld/stap'

const props = withDefaults(defineProps<{
  lijst?: number[]
  detail?: number
  at?: number
  stil?: boolean
  /** Breedte van één kaart in px. */
  vak?: number
}>(), {
  vak: 96,
  lijst: () => [35, 29, 42, 18, 7, 13],
  detail: 1,
  at: 1,
  stil: false,
})

interface Beeld {
  /** Welke kaart (index in props.lijst) ligt op elke plek. */
  volgorde: number[]
  grens: number
  kijk: number | null
  kleinste: number | null
  wissel: [number, number] | null
  ronde: number | null
  gedachte: string
}

type Waarde = (plek: number) => number
type Zet = (b: Partial<Beeld> & { gedachte: string; grens: number }) => void

function zoekPerKaart(r: number, n: number, v: Waarde, zet: Zet) {
  let k = r
  zet({ grens: r, ronde: r + 1, kleinste: r,
    gedachte: `Ronde ${r + 1}. De kleinste tot nu toe: de eerste kaart van het ongesorteerde deel, ${v(r)}.` })
  for (let i = r + 1; i < n; i++) {
    const kleiner = v(i) < v(k)
    const was = v(k)
    k = kleiner ? i : k
    zet({ grens: r, ronde: r + 1, kijk: i, kleinste: k,
      gedachte: kleiner
        ? `Plek ${i}: ${v(i)}. Kleiner dan ${was}? Ja. Nu is ${v(i)} de kleinste tot nu toe.`
        : `Plek ${i}: ${v(i)}. Kleiner dan ${was}? Nee.` })
  }
  return k
}

function zoekInEenKeer(r: number, n: number, v: Waarde, zet: Zet) {
  let k = r
  for (let i = r + 1; i < n; i++) if (v(i) < v(k)) k = i
  zet({ grens: r, ronde: r + 1, kleinste: k,
    gedachte: `Ronde ${r + 1}. De kleinste van plek ${r} tot het eind is ${v(k)}, op plek ${k}.` })
  return k
}

const beelden = computed<Beeld[]>(() => {
  const w = props.lijst
  const n = w.length
  const volgorde = w.map((_, i) => i)
  const v = (plek: number) => w[volgorde[plek]]
  const uit: Beeld[] = []
  const zet: Zet = b =>
    uit.push({ volgorde: [...volgorde], kijk: null, kleinste: null, wissel: null, ronde: null, ...b })

  zet({ grens: 0, gedachte: `${n} kaarten door elkaar. Links komt het gesorteerde deel.` })
  for (let r = 0; r < n - 1; r++) {
    const k = r < props.detail ? zoekPerKaart(r, n, v, zet) : zoekInEenKeer(r, n, v, zet)
    if (k === r) {
      zet({ grens: r + 1, ronde: r + 1,
        gedachte: `${v(r)} ligt al op plek ${r}. Geen wissel nodig. Plek ${r} is klaar.` })
      continue
    }
    const klein = v(k)
    const groot = v(r);
    [volgorde[r], volgorde[k]] = [volgorde[k], volgorde[r]]
    zet({ grens: r + 1, ronde: r + 1, wissel: [r, k],
      gedachte: `Wissel plek ${r} en plek ${k}: ${klein} gaat naar voren, ${groot} naar plek ${k}. Plek ${r} is klaar.` })
  }
  zet({ grens: n, gedachte: `Nog één kaart over: dat is vanzelf de grootste. Klaar na ${n - 1} rondes.` })
  return uit
})

const { stap, beeld } = useBeeld(props, beelden)

const stageBreedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
// Smal scherm: de kaarten krimpen zodat de hele rij past (op 960 breed: de oude maten).
const G = computed(() => (stageBreedte.value < 700 ? 6 : 14))
const vakE = computed(() => Math.min(props.vak, Math.floor((stageBreedte.value - 40 - (props.lijst.length - 1) * G.value) / props.lijst.length)))
/** Plek van elke kaart in het huidige beeld. */
function plekVan(kaart: number) {
  return beeld.value.volgorde.indexOf(kaart)
}
function x(plek: number) {
  return `${plek * (vakE.value + G.value)}px`
}
const breedte = computed(() => props.lijst.length * (vakE.value + G.value) - G.value)
const kleinsteWaarde = computed(() =>
  beeld.value.kleinste === null ? null : props.lijst[beeld.value.volgorde[beeld.value.kleinste]])
</script>

<template>
  <div class="sel">
    <div class="sel-veld" :style="{ width: `${breedte}px` }">
      <div
        v-for="(g, kaart) in lijst"
        :key="kaart"
        class="sel-kaart"
        :class="{
          'is-klaar': plekVan(kaart) < beeld.grens,
          'is-kleinste': beeld.kleinste === plekVan(kaart),
          'is-kijk': beeld.kijk === plekVan(kaart),
          'is-wissel': beeld.wissel?.includes(plekVan(kaart)),
        }"
        :style="{ left: x(plekVan(kaart)), width: `${vakE}px` }"
      >
        {{ g }}
      </div>
      <div
        v-if="!stil && beeld.grens > 0 && beeld.grens < lijst.length"
        class="sel-grens"
        :style="{ left: `${beeld.grens * (vakE + G) - G / 2}px` }"
      />
    </div>
    <div class="sel-plekken" :style="{ width: `${breedte}px` }">
      <span v-for="(_, i) in lijst" :key="i" :style="{ left: x(i), width: `${vakE}px` }">{{ i }}</span>
    </div>
    <div v-if="!stil" class="sel-onder">
      <p class="sel-gedachte">{{ beeld.gedachte }}</p>
      <div class="sel-bord" :class="{ 'is-aan': kleinsteWaarde !== null }">
        <span class="sel-bord-kop">kleinste tot nu toe</span>
        <span class="sel-bord-waarde">{{ kleinsteWaarde ?? '' }}</span>
        <span class="sel-bord-plek">{{ beeld.kleinste !== null ? `plek ${beeld.kleinste}` : '' }}</span>
      </div>
    </div>
  </div>
</template>

<style>
.sel { margin-top: 22px; }
.sel-veld { position: relative; height: 112px; }
.sel-kaart {
  position: absolute;
  top: 10px;
  width: 96px;
  height: 96px;
  border-radius: var(--r-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sage);
  color: var(--c-ink);
  font-size: 40px;
  font-weight: 900;
  font-variant-numeric: tabular-nums;
  box-sizing: border-box;
  transition: left 0.6s cubic-bezier(0.65, 0, 0.35, 1), background-color 0.3s ease, color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
}
.sel-kaart.is-klaar { background: var(--c-forest); color: var(--c-cream); }
.sel-kaart.is-kijk { box-shadow: inset 0 0 0 4px var(--c-forest); transform: translateY(-8px); }
.sel-kaart.is-kleinste { background: var(--c-sunflower); color: var(--c-ink); }
.sel-kaart.is-wissel { transform: translateY(-8px); }
.sel-grens {
  position: absolute;
  top: 0;
  width: 3px;
  height: 112px;
  background: var(--c-moss);
  transition: left 0.4s ease;
}
.sel-plekken { position: relative; height: 22px; }
.sel-plekken span {
  position: absolute;
  width: 96px;
  text-align: center;
  font-size: 16px;
  color: var(--c-moss);
  font-variant-numeric: tabular-nums;
}
.sel-onder { display: grid; grid-template-columns: 1fr 190px; gap: 24px; margin-top: 14px; align-items: start; }
.slidev-layout p.sel-gedachte { font-size: var(--t-body); line-height: 1.3; margin: 0; min-height: 2.7em; max-width: none; }
.sel-bord {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 10px;
  border: 2px solid var(--c-sage);
  border-radius: var(--r-sm);
  border-style: dashed;
  border-color: var(--c-muted);
  transition: border-color 0.3s ease;
}
.sel-bord:not(.is-aan) > * { color: var(--c-muted); }
.sel-bord.is-aan { border-style: solid; border-color: var(--c-sage); }
.sel-bord-kop { font-size: 15px; font-weight: 700; color: var(--c-moss); }
.sel-bord-waarde { font-size: 38px; font-weight: 900; color: var(--c-forest); min-height: 1.1em; line-height: 1.1; }
.sel-bord-plek { font-size: 16px; color: var(--c-moss); min-height: 1.2em; }
@container dia (max-width: 700px) {
  .sel-kaart { height: 56px; font-size: 28px; }
  .sel-veld { height: 76px; }
  .sel-grens { height: 76px; }
  .sel-onder { grid-template-columns: 1fr; gap: 10px; }
  .sel-bord-kop { font-size: 16px; }
}
</style>
