<script setup lang="ts">
/**
 * Een lijst van dictionaries als rij kaarten. Boven elke kaart staat de index in de lijst,
 * op de kaart staan de paren van de dictionary. Links boven staat de code van deze stap,
 * rechts de uitvoer, onderaan de gedachte van de docent.
 * Het beeld hangt alleen af van het kliknummer.
 *
 * In de slide:
 *
 *   <script setup>
 *   const kaarten = [
 *     { naam: '"Sam"', klas: '"4A"', cijfer: '6.5' },
 *     { naam: '"Noor"', klas: '"4B"', cijfer: '8.0' },
 *   ]
 *   const stappen = [
 *     { code: 'print(leerlingen[1]["cijfer"])', kaarten, zeg: 'Voorspel.' },
 *     { markeer: 'leerlingen[1]', kaart: 1, zeg: 'Eerst de kaart op index 1.' },
 *     { markeer: '["cijfer"]', kaart: 1, sleutel: 'cijfer', uit: '8.0', zeg: 'Dan de sleutel.' },
 *   ]
 *   <\/script>
 *
 *   <Kaartenbak :stappen="stappen" />
 *
 * Klik 0 toont de eerste stap. Zet `clicks:` op het aantal stappen min 1.
 * - `code`: de code bij deze stap. Blijft staan tot een stap nieuwe code geeft.
 * - `regel`: de regel die nu draait (vanaf 1), als de code meer regels heeft.
 * - `markeer`: het stuk van de code dat Python nu leest (krijgt een gele achtergrond).
 * - `kaarten`: alle kaarten na deze stap. Blijft staan tot een stap nieuwe kaarten geeft.
 *   Waarden schrijf je zoals in Python: tekst met aanhalingstekens erin.
 * - `kaart`: de index van de kaart die nu is gepakt. `sleutel`: de sleutel die op die kaart oplicht.
 * - `wijzer`: naam van een variabele die naar de gepakte kaart wijst (de lusvariabele).
 * - `nieuw`: true als de waarde bij `sleutel` op `kaart` (of de hele kaart) in deze stap is veranderd.
 * - `los`: een kaart die al gemaakt is, maar nog niet in de lijst zit.
 * - `uit`: tekst die in deze stap op het scherm komt. `zeg`: wat de docent hardop zegt.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Kaart = Record<string, string>
interface Stap {
  code?: string
  regel?: number
  markeer?: string
  kaarten?: Kaart[]
  kaart?: number
  sleutel?: string
  wijzer?: string
  nieuw?: boolean
  los?: Kaart
  uit?: string
  zeg?: string
}

const props = withDefaults(defineProps<{
  stappen: Stap[]
  at?: number
  /** Toon alleen de kaarten: geen code, geen uitvoer, geen indexen (voor het ontdekken). */
  kaal?: boolean
}>(), { at: 1 })

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.stappen.length - 1))
const nu = computed(() => props.stappen[stap.value])

function laatste<K extends keyof Stap>(veld: K): Stap[K] | undefined {
  for (let i = stap.value; i >= 0; i--) {
    if (props.stappen[i][veld] !== undefined) return props.stappen[i][veld]
  }
  return undefined
}
const code = computed(() => (laatste('code') ?? '').split('\n'))
const hoogste = computed(() => Math.max(...props.stappen.map(s => (s.code ?? '').split('\n').length)))
const kaarten = computed(() => laatste('kaarten') ?? [])
const kolommen = computed(() =>
  Math.max(...props.stappen.map(s => (s.kaarten?.length ?? 0) + (s.los ? 1 : 0)), 1))
const uitvoer = computed(() => {
  const uit: { tekst: string; nieuw: boolean }[] = []
  props.stappen.slice(0, stap.value + 1).forEach((s, i) => {
    if (s.uit !== undefined) uit.push({ tekst: s.uit, nieuw: i === stap.value })
  })
  return uit
})
/** Knip de regel in drie stukken: voor, het gemarkeerde stuk, na. */
function delen(r: string, i: number) {
  const m = nu.value.markeer
  const actief = code.value.length === 1 || nu.value.regel === i + 1
  const p = m && actief ? r.indexOf(m) : -1
  if (p < 0) return [r, '', '']
  return [r.slice(0, p), m!, r.slice(p + m!.length)]
}
function plek(i: number) {
  return `${((i + 0.5) / kolommen.value) * 100}%`
}
const wijzerPlek = computed(() => {
  for (let i = stap.value; i >= 0; i--) {
    if (props.stappen[i].wijzer !== undefined && props.stappen[i].kaart !== undefined) return props.stappen[i].kaart!
  }
  return 0
})
</script>

<template>
  <div class="kb" :class="{ 'is-kaal': kaal, 'is-vol': kolommen >= 5 }">
    <div v-if="!kaal" class="kb-boven">
      <div class="kb-code" :style="{ minHeight: `${hoogste * 29 + 20}px` }">
        <div v-for="(r, i) in code" :key="i" class="kb-regel" :class="{ 'is-nu': code.length > 1 && nu.regel === i + 1 }">{{ delen(r, i)[0] }}<span v-if="delen(r, i)[1]" class="kb-markeer">{{ delen(r, i)[1] }}</span>{{ delen(r, i)[2] }}</div>
      </div>
      <div class="kb-scherm">
        <div v-for="(u, i) in uitvoer" :key="i" class="kb-uit" :class="{ 'is-nieuw': u.nieuw }">{{ u.tekst }}</div>
        <div v-if="!uitvoer.length" class="kb-uit">&nbsp;</div>
      </div>
    </div>
    <div v-if="!kaal" class="kb-wijzers">
      <div class="kb-wijzer" :class="{ 'is-aan': nu.wijzer !== undefined }" :style="{ left: plek(wijzerPlek) }">
        {{ nu.wijzer ?? laatste('wijzer') }}<span class="kb-pijl" />
      </div>
    </div>
    <div class="kb-rij" :style="{ gridTemplateColumns: `repeat(${kolommen}, minmax(0, 1fr))` }">
      <div
        v-for="(k, i) in kaarten"
        :key="i"
        class="kb-kaart"
        :class="{ 'is-gepakt': nu.kaart === i, 'is-nieuw': nu.nieuw && nu.kaart === i && nu.sleutel === undefined }"
      >
        <span v-if="!kaal" class="kb-plek">{{ i }}<span v-if="nu.wijzer !== undefined && nu.kaart === i" class="kb-plek-wijzer"> ← {{ nu.wijzer }}</span></span>
        <div class="kb-blad">
          <div
            v-for="(w, s) in k"
            :key="s"
            class="kb-paar"
            :class="{ 'is-aan': nu.kaart === i && nu.sleutel === s, 'is-nieuw': nu.nieuw && nu.kaart === i && nu.sleutel === s }"
          ><b>{{ kaal ? s : `"${s}"` }}</b>: {{ w }}</div>
        </div>
      </div>
      <div v-if="nu.los" class="kb-kaart is-los">
        <span class="kb-plek">nieuw</span>
        <div class="kb-blad">
          <div v-for="(w, s) in nu.los" :key="s" class="kb-paar"><b>"{{ s }}"</b>: {{ w }}</div>
        </div>
      </div>
    </div>
    <p v-if="!kaal" class="kb-zeg">{{ nu.zeg ?? ' ' }}</p>
  </div>
</template>

<style>
.kb { margin-top: 4px; }
.kb-boven { display: grid; grid-template-columns: minmax(0, 1fr) 210px; gap: 14px; align-items: stretch; }
.kb-code {
  font-family: var(--f-mono);
  font-size: 18px;
  line-height: 29px;
  background: #F3EDDD;
  border-radius: var(--r-sm);
  padding: 10px 0;
}
.kb-regel {
  white-space: pre;
  padding: 0 12px 0 12px;
  border-left: 5px solid transparent;
  transition: background-color 0.25s ease, border-color 0.25s ease;
}
.kb-regel.is-nu { background: var(--c-sage); border-left-color: var(--c-forest); }
.kb-markeer { background: var(--c-sunflower); border-radius: 4px; padding: 2px 0; }
.kb-scherm {
  font-family: var(--f-mono);
  font-size: 20px;
  line-height: 29px;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm);
  padding: 10px 14px;
  white-space: pre-wrap;
}
.kb-uit.is-nieuw { font-weight: 700; }
.kb-wijzers { position: relative; height: 38px; margin-top: 6px; }
.kb-wijzer {
  position: absolute;
  top: 0;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: var(--f-mono);
  font-size: 18px;
  font-weight: 700;
  line-height: 1.2;
  color: var(--c-forest);
  opacity: 0;
  transition: left 0.5s cubic-bezier(0.65, 0, 0.35, 1), opacity 0.3s ease;
}
.kb-wijzer.is-aan { opacity: 1; }
.kb-pijl {
  width: 0;
  height: 0;
  border-left: 8px solid transparent;
  border-right: 8px solid transparent;
  border-top: 11px solid currentColor;
  margin-top: 2px;
}
.kb-rij { display: grid; gap: 12px; }
.kb-kaart { display: flex; flex-direction: column; align-items: center; transition: transform 0.3s ease; }
.kb-plek { font-size: 18px; font-weight: 700; color: var(--c-moss); font-variant-numeric: tabular-nums; margin-bottom: 4px; }
.kb-blad {
  width: 100%;
  background: var(--c-sage);
  border-radius: var(--r-sm);
  padding: 8px 10px;
  box-shadow: inset 0 0 0 3px transparent;
  transition: box-shadow 0.3s ease, background-color 0.35s ease;
}
.kb-paar {
  font-family: var(--f-mono);
  font-size: 19px;
  line-height: 1.2;
  white-space: nowrap;
  color: var(--c-ink);
  border-radius: 4px;
  padding: 3px 4px;
  transition: background-color 0.3s ease;
}
.kb-paar b { font-weight: 700; color: var(--c-forest); }
.kb-kaart.is-gepakt { transform: translateY(-6px); }
.kb-kaart.is-gepakt .kb-blad { box-shadow: inset 0 0 0 3px var(--c-forest); }
.kb-kaart.is-gepakt .kb-plek { color: var(--c-forest); text-decoration: underline; text-underline-offset: 4px; }
.kb-paar.is-aan { background: var(--c-cream); }
.kb-paar.is-nieuw,
.kb-kaart.is-nieuw .kb-blad { background: var(--c-sunflower); }
.kb-kaart.is-los .kb-blad { background: transparent; box-shadow: inset 0 0 0 2px var(--c-moss); }
.kb.is-vol .kb-paar { font-size: 15.5px; padding: 3px 2px; }
.kb.is-vol .kb-blad { padding: 8px 6px; }
.kb.is-vol .kb-rij { gap: 10px; }
.kb.is-kaal { margin: 18px 0 22px; }
.kb.is-kaal .kb-paar { font-size: 22px; padding: 6px 8px; }
.slidev-layout p.kb-zeg { font-size: 24px; line-height: 1.3; min-height: 2.6em; margin: 14px 0 0; max-width: none; }
.kb-plek-wijzer { display: none; }
@container dia (max-width: 700px) {
  .kb-boven { grid-template-columns: minmax(0, 1fr); }
  .kb-code { overflow-x: auto; font-size: 18px; }
  .kb-wijzers { display: none; }
  .kb-plek-wijzer { display: inline; color: var(--c-forest); }
  .kb-rij { grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)) !important; }
  .kb-plek, .kb-wijzer { font-size: 18px; }
  .kb-rij { gap: 10px; }
  .kb-blad { padding: 8px 6px; box-sizing: border-box; }
  .kb-paar, .kb.is-vol .kb-paar { font-size: 16.5px; padding: 3px 2px; }
  .kb.is-kaal .kb-paar { font-size: 20px; }
}
</style>
