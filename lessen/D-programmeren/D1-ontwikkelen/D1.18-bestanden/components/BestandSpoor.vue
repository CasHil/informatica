<script setup lang="ts">
/**
 * Een programma dat leest uit of schrijft naar een tekstbestand, stap voor stap.
 * Boven de code over de hele breedte, met de regel die nu draait. Daaronder naast elkaar
 * de uitvoer, het bestand op de schijf (blijft staan als het programma stopt) en het
 * geheugen (verdwijnt dan).
 * Eén klik per stap. Het beeld hangt alleen af van het kliknummer.
 *
 * In de slide:
 *
 *   <script setup>
 *   const code = `with open("gasten.txt", encoding="utf-8") as bestand:
 *       for regel in bestand:
 *           print(regel)`
 *   const stappen = [
 *     { regel: 1, zeg: 'Ik doe het bestand open.' },
 *     { regel: 2, lees: 0, zeg: 'De eerste regel.' },
 *     { regel: 3, lees: 0, uit: 'Sam\n', zeg: 'Ik print hem.' },
 *   ]
 *   <\/script>
 *
 *   <BestandSpoor :code="code" :stappen="stappen" begin="Sam\nNoor\n" zonder-geheugen />
 *
 * Zet `clicks:` op de slide gelijk aan het aantal stappen. Bij klik 0 is er nog niets uitgevoerd.
 * - `begin`: wat er vooraf in het bestand staat, met echte regeleinden. Weglaten: het bestand bestaat nog niet.
 * - `toon-einde`: laat achter elke regel van het bestand het regeleinde zien als \n.
 * - `zonder-geheugen`, `zonder-bestand`, `zonder-uitvoer`: laat dat deel weg.
 * Per stap:
 * - `regel`: de regel die in deze stap wordt uitgevoerd (vanaf 1).
 * - `vars`: variabelen die een (nieuwe) waarde krijgen, geschreven zoals in Python.
 * - `bestand`: de hele inhoud van het bestand na deze stap. Blijft staan tot een stap iets anders geeft.
 * - `lees`: de regel van het bestand die nu gelezen wordt (vanaf 0). `nieuw`: de regel die net geschreven is.
 * - `uit`: tekst die op het scherm komt; een \n aan het eind geeft een lege regel, net als bij print.
 * - `in`: wat de gebruiker intypt. `stop`: het programma stopt, het geheugen wordt leeg.
 * - `code`: vanaf deze stap een ander programma (voor twee varianten op één slide).
 * - `zeg`: de gedachte die de docent hardop uitspreekt.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Stap {
  regel?: number
  vars?: Record<string, string | number>
  bestand?: string
  lees?: number
  nieuw?: number
  uit?: string
  in?: string
  stop?: boolean
  code?: string
  zeg?: string
}

const props = withDefaults(defineProps<{
  code: string
  stappen: Stap[]
  begin?: string
  bestandsnaam?: string
  at?: number
  toonEinde?: boolean
  zonderGeheugen?: boolean
  zonderBestand?: boolean
  zonderUitvoer?: boolean
}>(), { at: 1, bestandsnaam: 'gasten.txt' })

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.stappen.length))
const gedaan = computed(() => props.stappen.slice(0, stap.value))
const huidig = computed(() => (stap.value ? props.stappen[stap.value - 1] : undefined))

const regels = computed(() => {
  let c = props.code
  for (const s of gedaan.value) if (s.code !== undefined) c = s.code
  return c.replace(/\n$/, '').split('\n')
})
const hoogste = computed(() =>
  Math.max(props.code.split('\n').length, ...props.stappen.map(s => (s.code ?? '').split('\n').length)))

const namen = computed(() => {
  const uit: string[] = []
  for (const s of props.stappen) for (const n of Object.keys(s.vars ?? {})) if (!uit.includes(n)) uit.push(n)
  return uit
})
const geheugen = computed(() => {
  let nu: Record<string, string | number> = {}
  for (const s of gedaan.value) {
    if (s.stop) nu = {}
    Object.assign(nu, s.vars ?? {})
  }
  return nu
})
const gestopt = computed(() => !!huidig.value?.stop)
const netVeranderd = computed(() => Object.keys(huidig.value?.vars ?? {}))

/** Inhoud van het bestand nu; undefined betekent: het bestand bestaat niet. */
const inhoud = computed(() => {
  let nu = props.begin
  for (const s of gedaan.value) if (s.bestand !== undefined) nu = s.bestand
  return nu
})
const bladregels = computed(() => {
  if (inhoud.value === undefined) return []
  const delen = inhoud.value.split('\n')
  const uit = delen.map((tekst, i) => ({ tekst, einde: i < delen.length - 1 }))
  // Na het laatste regeleinde komt geen regel meer.
  if (uit.length && uit[uit.length - 1].tekst === '' && !uit[uit.length - 1].einde) uit.pop()
  return uit
})

/** Aantal regels uitvoer na de laatste stap: het scherm is vanaf klik 0 zo hoog, dus niets verspringt. */
const schermRegels = computed(() => {
  let n = 0
  for (const s of props.stappen) {
    if (s.uit !== undefined) n += String(s.uit).split('\n').length
    else if (s.in !== undefined) n += 1
    if (s.stop) n += 1
  }
  return Math.max(n, 1)
})
const uitvoer = computed(() => {
  const uit: { tekst: string; invoer: string; nieuw: boolean; streep: boolean }[] = []
  gedaan.value.forEach((s, i) => {
    const nieuw = i === stap.value - 1
    if (s.uit !== undefined) for (const t of String(s.uit).split('\n')) uit.push({ tekst: t, invoer: '', nieuw, streep: false })
    if (s.in !== undefined) {
      if (s.uit !== undefined) uit[uit.length - 1].invoer = String(s.in)
      else uit.push({ tekst: '', invoer: String(s.in), nieuw, streep: false })
    }
    if (s.stop) uit.push({ tekst: 'programma gestopt', invoer: '', nieuw, streep: true })
  })
  return uit
})
</script>

<template>
  <div class="bs">
    <div class="bs-code" :style="{ minHeight: `${hoogste * 30 + 20}px` }">
        <div v-for="(r, i) in regels" :key="i" class="bs-regel" :class="{ 'is-nu': huidig?.regel === i + 1 }">{{ r || ' ' }}</div>
    </div>
    <div class="bs-onder">
      <div v-if="!zonderUitvoer" class="bs-blok is-uitvoer">
        <div class="bs-kop">Uitvoer</div>
        <div class="bs-scherm" :style="{ minHeight: `${schermRegels * 25 + 16}px` }">
          <div v-for="(u, i) in uitvoer" :key="i" class="bs-uit" :class="{ 'is-nieuw': u.nieuw, 'is-streep': u.streep }">{{ u.tekst }}<span v-if="u.invoer" class="bs-invoer">{{ u.tekst ? ' ' : '' }}{{ u.invoer }}</span>{{ u.tekst || u.invoer ? '' : ' ' }}</div>
          <div v-if="!uitvoer.length" class="bs-uit">&nbsp;</div>
        </div>
      </div>
      <div v-if="!zonderBestand" class="bs-blok is-schijf">
        <div class="bs-kop">Schijf: blijft</div>
        <div class="bs-blad" :class="{ 'is-er-niet': inhoud === undefined }">
          <div class="bs-tab">{{ bestandsnaam }}</div>
          <div v-if="inhoud === undefined" class="bs-leeg">bestaat nog niet</div>
          <div v-else-if="!bladregels.length" class="bs-leeg">leeg</div>
          <div
            v-for="(b, i) in bladregels"
            :key="i"
            class="bs-bladregel"
            :class="{ 'is-lees': huidig?.lees === i, 'is-nieuw': huidig?.nieuw === i }"
          >{{ b.tekst }}<span v-if="toonEinde && b.einde" class="bs-einde">\n</span></div>
        </div>
      </div>
      <div v-if="!zonderGeheugen" class="bs-blok is-geheugen">
        <div class="bs-kop">Geheugen: tijdelijk</div>
        <div class="bs-vakjes" :class="{ 'is-gestopt': gestopt }">
          <div
            v-for="n in namen"
            :key="n"
            class="bs-vak"
            :class="{ 'is-aan': geheugen[n] !== undefined, 'is-nieuw': netVeranderd.includes(n) }"
          >
            <span class="bs-naam">{{ n }}</span>
            <span class="bs-waarde">{{ geheugen[n] ?? '' }}</span>
          </div>
          <div class="bs-weg">leeg</div>
        </div>
      </div>
    </div>
    <p class="bs-zeg">{{ huidig?.zeg ?? ' ' }}</p>
  </div>
</template>

<style>
.bs { display: flex; flex-direction: column; gap: 10px; margin-top: 2px; }
.bs-code {
  font-family: var(--f-mono);
  font-size: 20px;
  line-height: 30px;
  background: #EDE5D0;
  border-radius: var(--r-sm);
  padding: 10px 0;
}
.bs-onder { display: flex; gap: 24px; align-items: flex-start; min-height: 142px; }
.bs-blok { min-width: 0; }
.bs-blok.is-uitvoer { flex: 1 1 0; }
.bs-blok.is-schijf { flex: 0 0 200px; }
.bs-blok.is-geheugen { flex: 0 1 auto; min-width: 200px; }
.bs-regel {
  white-space: pre;
  padding: 0 14px 0 12px;
  border-left: 5px solid transparent;
  transition: background-color 0.25s ease, border-color 0.25s ease;
}
.bs-regel.is-nu { background: var(--c-sage); border-left-color: var(--c-forest); }
.bs-kop { font-size: 16px; font-weight: 700; color: var(--c-moss); margin-bottom: 4px; }
.bs-scherm {
  font-family: var(--f-mono);
  font-size: 19px;
  line-height: 25px;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm);
  padding: 8px 14px;
  min-height: 40px;
  white-space: pre-wrap;
}
.bs-invoer { color: var(--c-sunflower); }
.bs-uit.is-nieuw { font-weight: 700; }
.bs-uit.is-streep { color: var(--c-sage); font-family: var(--f-sans); font-size: 15px; border-top: 1px dashed var(--c-sage); margin-top: 4px; }
.bs-blad {
  position: relative;
  box-shadow: inset 0 0 0 2px var(--c-forest);
  border-radius: var(--r-sm);
  padding: 30px 8px 8px;
  min-height: 118px;
  transition: opacity 0.3s ease;
}
.bs-blad.is-er-niet { box-shadow: inset 0 0 0 2px var(--c-sage); }
.bs-tab {
  position: absolute;
  top: 0;
  left: 0;
  font-family: var(--f-mono);
  font-size: 14px;
  font-weight: 700;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm) 0 var(--r-sm) 0;
  padding: 2px 8px;
}
.bs-blad.is-er-niet .bs-tab { background: var(--c-sage); color: var(--c-ink); }
.bs-leeg { font-size: 16px; color: var(--c-moss); padding: 2px 4px; }
.bs-bladregel {
  font-family: var(--f-mono);
  font-size: 20px;
  line-height: 28px;
  white-space: pre;
  border-radius: 4px;
  padding: 0 6px;
  transition: background-color 0.3s ease;
}
.bs-bladregel.is-lees { background: var(--c-sage); }
.bs-bladregel.is-nieuw { background: var(--c-sunflower); }
.bs-einde { color: var(--c-forest); font-size: 16px; font-weight: 700; margin-left: 2px; }
.bs-vakjes { position: relative; display: flex; flex-wrap: wrap; gap: 8px 10px; min-height: 64px; }
.bs-vak { display: flex; flex-direction: column; opacity: 0; transform: translateY(8px); transition: opacity 0.3s ease, transform 0.3s ease; }
.bs-vak.is-aan { opacity: 1; transform: none; }
.bs-naam { font-family: var(--f-mono); font-size: 15px; color: var(--c-forest); margin-bottom: 2px; }
.bs-waarde {
  font-family: var(--f-mono);
  font-size: 18px;
  font-weight: 700;
  min-width: 56px;
  height: 38px;
  padding: 0 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sage);
  color: var(--c-ink);
  border-radius: var(--r-sm);
  white-space: pre;
  transition: background-color 0.35s ease;
}
.bs-vak.is-nieuw .bs-waarde { background: var(--c-sunflower); }
.bs-weg {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 700;
  color: var(--c-moss);
  box-shadow: inset 0 0 0 2px var(--c-sage);
  border-radius: var(--r-sm);
  opacity: 0;
  transition: opacity 0.4s ease;
}
.bs-vakjes.is-gestopt .bs-weg { opacity: 1; }
.slidev-layout p.bs-zeg {
  font-size: 22px;
  line-height: 1.3;
  min-height: 2.6em;
  margin: 0;
  max-width: none;
}
@container dia (max-width: 700px) {
  .bs-code { overflow-x: auto; font-size: 18px; }
  .bs-onder { flex-direction: column; align-items: stretch; gap: 14px; min-height: 0; }
  .bs-blok.is-uitvoer, .bs-blok.is-schijf, .bs-blok.is-geheugen { flex: none; min-width: 0; }
  .bs-blad { overflow-x: auto; }
  .bs-bladregel, .bs-scherm { font-size: 18px; }
  .bs-tab, .bs-naam, .bs-uit.is-streep { font-size: 16px; }
}
</style>
