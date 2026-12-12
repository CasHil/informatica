<script setup lang="ts">
/**
 * De functiemachine: wat er gebeurt bij één aanroep, één klik per denkstap.
 * Links het programma, rechts de functie als machine met een vakje per parameter.
 * De waarden van de argumenten gaan de vakjes in, het blok rekent, en de waarde van return
 * komt terug op de plek van de aanroep: `print(dubbel(4) + 1)` wordt `print(8 + 1)`.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <Functiemachine
 *     naam="dubbel" :params="['x']" :args="['4']"
 *     :blok="['return x * 2']" :reken="['4 * 2', '8']" terug="8"
 *     :programma="['print(dubbel(4) + 1)', 'print(8 + 1)', 'print(9)']"
 *     aanroep="dubbel(4)" uit="9" />
 *
 * Klikken: 1 de aanroep licht op, 2 de argumenten gaan de vakjes in, dan 1 klik als de functie
 * iets print (`drukt`), 1 klik per regel van `reken`, 1 klik voor het teruggeven, en 1 klik
 * per regel van `programma` na de tweede.
 * Dus: 3 + (drukt ? 1 : 0) + reken.length + (programma.length - 2).
 *
 * - `programma`: de regel van het programma, en hoe hij er na elke stap uitziet. Regel 2 is de
 *   regel waarin de aanroep is vervangen door de waarde van `terug`.
 * - `aanroep`: het stuk van regel 1 dat oplicht.
 * - `terug`: de waarde die terugkomt. Zonder return: laat `terug` weg, dan komt er None.
 * - `drukt`: wat de functie zelf op het scherm zet met print.
 * - `uit`: wat het programma aan het eind op het scherm zet.
 * - `slot`: eigen zinnen voor de stappen na het teruggeven (één per extra regel van `programma`).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  naam: string
  params: string[]
  args: string[]
  blok: string[]
  reken?: string[]
  terug?: string
  drukt?: string
  programma: string[]
  aanroep: string
  uit?: string
  slot?: string[]
  at?: number
}>(), { reken: () => [], slot: () => [], at: 1 })

type Fase = 'begin' | 'aanroep' | 'erin' | 'drukt' | 'reken' | 'terug' | 'verder'
interface Beeld { fase: Fase; reken: number; regels: number; zeg: string }

const waardeTerug = computed(() => props.terug ?? 'None')

const beelden = computed<Beeld[]>(() => {
  const uit: Beeld[] = [{ fase: 'begin', reken: 0, regels: 1, zeg: '' }]
  uit.push({ fase: 'aanroep', reken: 0, regels: 1, zeg: `Python ziet een aanroep: ${props.aanroep}. Eerst moet de functie zijn werk doen.` })
  const paren = props.params.map((p, i) => `${props.args[i]} gaat in het vakje ${p}`)
  uit.push({
    fase: 'erin',
    reken: 0,
    regels: 1,
    zeg: props.params.length > 1
      ? `${paren.join(', ')}. De volgorde bepaalt wat waar komt.`
      : `${paren[0]}. Onder die naam kent de functie de waarde.`,
  })
  if (props.drukt !== undefined)
    uit.push({ fase: 'drukt', reken: 0, regels: 1, zeg: 'print zet iets op het scherm. Dat is voor de mens die kijkt.' })
  props.reken.forEach((_, i) => {
    const laatste = i === props.reken.length - 1
    uit.push({
      fase: 'reken',
      reken: i + 1,
      regels: 1,
      zeg: laatste && props.reken.length > 1 ? 'Reken uit tot er één waarde over is.' : 'Kijk in de vakjes en vul de waarden in.',
    })
  })
  uit.push({
    fase: 'terug',
    reken: props.reken.length,
    regels: 2,
    zeg: props.terug !== undefined
      ? `return geeft ${props.terug} terug. Op de plek van de aanroep staat nu ${props.terug}. De vakjes zijn weer leeg.`
      : 'Er staat geen return, dus er komt niets terug. Python zet dan None op de plek van de aanroep.',
  })
  for (let i = 2; i < props.programma.length; i++)
    uit.push({ fase: 'verder', reken: props.reken.length, regels: i + 1, zeg: props.slot[i - 2] ?? 'De functie is klaar. Python rekent gewoon verder.' })
  return uit
})

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), beelden.value.length - 1))
const beeld = computed(() => beelden.value[stap.value])
const binnen = computed(() => ['erin', 'drukt', 'reken'].includes(beeld.value.fase))
const klaar = computed(() => stap.value === beelden.value.length - 1)

/** Regel 1 in drie stukken: voor de aanroep, de aanroep, erna. Regel 2 net zo, rond de waarde. */
const plek = computed(() => props.programma[0].indexOf(props.aanroep))
function stukken(i: number) {
  const r = props.programma[i]
  if (i === 0 && plek.value >= 0)
    return [r.slice(0, plek.value), props.aanroep, r.slice(plek.value + props.aanroep.length)]
  if (i === 1 && plek.value >= 0)
    return [r.slice(0, plek.value), waardeTerug.value, r.slice(plek.value + waardeTerug.value.length)]
  return [r, '', '']
}
const scherm = computed(() => {
  const uit: string[] = []
  const druktAl = props.drukt !== undefined && beelden.value.slice(0, stap.value + 1).some(b => b.fase === 'drukt')
  if (druktAl) uit.push(...String(props.drukt).split('\n'))
  if (klaar.value && props.uit !== undefined) uit.push(...String(props.uit).split('\n'))
  return uit
})
const kop = computed(() => `def ${props.naam}(${props.params.join(', ')}):`)
</script>

<template>
  <div class="fm">
    <div class="fm-links">
      <div class="fm-kop">Het programma</div>
      <div class="fm-regels">
        <div
          v-for="(_, i) in programma"
          :key="i"
          class="fm-regel"
          :class="{ 'is-aan': i < beeld.regels, 'is-oud': i < beeld.regels - 1 }"
        >
          <template v-if="i < beeld.regels"><span>{{ stukken(i)[0] }}</span><span
            class="fm-stuk"
            :class="{
              'is-aanroep': i === 0 && beeld.fase !== 'begin' && beeld.regels === 1,
              'is-waarde': i === 1 && beeld.fase === 'terug',
            }"
          >{{ stukken(i)[1] }}</span><span>{{ stukken(i)[2] }}</span></template>
          <span v-else>&nbsp;</span>
        </div>
      </div>
      <div class="fm-kop fm-kop-scherm">Uitvoer</div>
      <div class="fm-scherm">
        <div v-for="(u, i) in scherm" :key="i">{{ u }}</div>
        <div v-if="!scherm.length">&nbsp;</div>
      </div>
    </div>

    <div class="fm-pijlen">
      <div class="fm-pijl" :class="{ 'is-aan': beeld.fase === 'erin' }">
        <span class="fm-pijlwaarde">{{ args.join(', ') }}</span>
        <span class="fm-pijlteken">→</span>
        <span class="fm-pijlnaam">erin</span>
      </div>
      <div class="fm-pijl" :class="{ 'is-aan': beeld.fase === 'terug', 'is-leeg': terug === undefined }">
        <span class="fm-pijlwaarde">{{ terug ?? 'niets' }}</span>
        <span class="fm-pijlteken">←</span>
        <span class="fm-pijlnaam">eruit</span>
      </div>
    </div>

    <div class="fm-machine" :class="{ 'is-bezig': binnen }">
      <div class="fm-code">{{ kop }}</div>
      <div class="fm-vakjes">
        <div v-for="(p, i) in params" :key="p" class="fm-vak">
          <span class="fm-vaknaam">{{ p }}</span>
          <span class="fm-vakwaarde" :class="{ 'is-vol': binnen, 'is-nieuw': beeld.fase === 'erin' }">{{ binnen ? args[i] : '' }}</span>
        </div>
      </div>
      <div
        v-for="(r, i) in blok"
        :key="`b${i}`"
        class="fm-code fm-blok"
        :class="{ 'is-nu': (beeld.fase === 'drukt' && r.includes('print')) || (beeld.fase === 'reken' && r.includes('return')) }"
      >{{ '    ' + r }}</div>
      <div class="fm-reken">
        <div
          v-for="(r, i) in reken"
          :key="`r${i}`"
          class="fm-rekenregel"
          :class="{ 'is-aan': binnen && i < beeld.reken, 'is-nu': binnen && i === beeld.reken - 1 }"
        >{{ r }}</div>
      </div>
    </div>

    <p class="fm-zeg">{{ beeld.zeg || '&nbsp;' }}</p>
  </div>
</template>

<style>
.fm {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) 104px minmax(0, 1fr);
  gap: 10px 14px;
  align-items: start;
  margin-top: 6px;
}
.fm-kop { font-size: 16px; font-weight: 700; color: var(--c-moss); margin-bottom: 4px; }
.fm-kop-scherm { margin-top: 10px; }
.fm-regel {
  font-family: var(--f-mono);
  font-size: 24px;
  font-weight: 700;
  line-height: 40px;
  height: 40px;
  white-space: pre;
  opacity: 0;
  transform: translateY(-8px);
  transition: opacity 0.3s ease, transform 0.3s ease, color 0.3s ease;
}
.fm-regel.is-aan { opacity: 1; transform: none; }
.fm-regel.is-oud { color: var(--c-moss); font-weight: 400; }
.fm-stuk { border-radius: var(--r-sm); transition: background-color 0.3s ease; }
.fm-stuk.is-aanroep { background: var(--c-sage); box-shadow: 0 0 0 3px var(--c-sage); }
.fm-stuk.is-waarde { background: var(--c-sunflower); box-shadow: 0 0 0 3px var(--c-sunflower); animation: fm-terug 0.45s ease; }
@keyframes fm-terug { from { opacity: 0; transform: translateX(60px); } to { opacity: 1; transform: none; } }
.fm-stuk.is-waarde, .fm-stuk.is-aanroep { display: inline-block; line-height: 1.3; }
.fm-scherm {
  font-family: var(--f-mono);
  font-size: 18px;
  line-height: 1.45;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm);
  padding: 8px 14px;
  min-height: 44px;
  white-space: pre-wrap;
}
.fm-pijlen { display: flex; flex-direction: column; gap: 34px; padding-top: 34px; }
.fm-pijl {
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1;
  transition: opacity 0.3s ease;
}
.fm-pijl:not(.is-aan) { color: #625f55; }
.fm-pijl:not(.is-aan) .fm-pijlteken, .fm-pijl:not(.is-aan) .fm-pijlnaam { color: #625f55; }
.fm-pijlwaarde {
  font-family: var(--f-mono);
  font-size: 20px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: var(--r-sm);
  color: transparent;
  white-space: pre;
}
.fm-pijl.is-aan .fm-pijlwaarde { background: var(--c-sunflower); color: var(--c-ink); }
.fm-pijl.is-aan.is-leeg .fm-pijlwaarde { background: transparent; box-shadow: inset 0 0 0 2px var(--c-moss); color: var(--c-moss); }
.fm-pijlteken { font-size: 38px; font-weight: 700; color: var(--c-forest); }
.fm-pijlnaam { font-size: 15px; font-weight: 700; color: var(--c-moss); }
.fm-machine {
  background: #EDE5D0;
  border-radius: var(--r-sm);
  border: 3px solid var(--c-forest);
  padding: 10px 16px 12px;
  min-height: 236px;
}
.fm-code { font-family: var(--f-mono); font-size: 19px; line-height: 1.5; white-space: pre; font-weight: 700; color: var(--c-forest); }
.fm-blok { font-weight: 400; color: var(--c-ink); border-radius: var(--r-sm); transition: background-color 0.3s ease; }
.fm-blok.is-nu { background: var(--c-sage); }
.fm-vakjes { display: flex; gap: 14px; margin: 4px 0 8px 2.4em; }
.fm-vak { display: flex; flex-direction: column; }
.fm-vaknaam { font-family: var(--f-mono); font-size: 15px; color: var(--c-forest); margin-bottom: 2px; }
.fm-vakwaarde {
  font-family: var(--f-mono);
  font-size: 22px;
  font-weight: 700;
  min-width: 70px;
  height: 42px;
  padding: 0 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--r-sm);
  box-shadow: inset 0 0 0 2px var(--c-sage);
  color: var(--c-ink);
  white-space: pre;
}
.fm-vakwaarde.is-vol { background: var(--c-sage); }
.fm-vakwaarde.is-nieuw { background: var(--c-sunflower); box-shadow: none; animation: fm-erin 0.45s ease; }
@keyframes fm-erin { from { opacity: 0; transform: translateX(-60px); } to { opacity: 1; transform: none; } }
.fm-reken { font-family: var(--f-mono); font-size: 19px; margin-left: 11ch; }
.fm-rekenregel {
  font-family: var(--f-mono);
  font-size: 19px;
  line-height: 1.5;
  white-space: pre;
  color: var(--c-moss);
  opacity: 0;
  transition: opacity 0.3s ease;
}
.fm-rekenregel.is-aan { opacity: 1; }
.fm-rekenregel.is-nu { color: var(--c-ink); font-weight: 700; }
.slidev-layout p.fm-zeg {
  grid-column: 1 / -1;
  font-size: 22px;
  line-height: 1.3;
  min-height: 2.6em;
  margin: 0;
  max-width: none;
}

/* Telefoon: programma, de twee pijlen naast elkaar, en daaronder de machine. */
@container dia (max-width: 700px) {
  .fm { grid-template-columns: minmax(0, 1fr); gap: 14px 0; }
  .fm-pijlen { flex-direction: row; justify-content: center; gap: 28px; padding-top: 0; }
  .fm-pijlnaam, .fm-vaknaam { font-size: 16px; }
  .fm-machine { min-height: 0; padding: 10px 12px 12px; }
  .fm-code, .fm-rekenregel { font-size: 18px; }
  .fm-vakjes { margin-left: 1.2em; }
}
</style>
