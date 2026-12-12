<script setup lang="ts">
/**
 * Een expressie stap voor stap uitrekenen, zoals Python het doet. Elke stap is twee klikken:
 * eerst licht het stuk op dat nu aan de beurt is (de klas zegt de uitkomst), dan komt er
 * een nieuwe regel onder waarin dat stuk is vervangen door zijn waarde.
 * Zo krimpt `2 + 3 * 4` via `2 + 12` naar `14`. Het beeld hangt alleen af van het kliknummer.
 *
 *   <Uitrekenen expressie="2 + 3 * 4" />                      clicks: 4
 *   <Uitrekenen expressie="(7 + 8 + 6) / 3" />                clicks: 6
 *   <Uitrekenen expressie="minuten // 60" :vars="{ minuten: 200 }" doel="uren" />   clicks: 5
 *
 * Aantal klikken: 2 per rekenteken, plus 2 als er variabelen in staan (opzoeken in de vakjes),
 * plus 1 als er een `doel` is (de waarde gaat het vakje in).
 *
 * Kent: hele getallen en kommagetallen, + - * / // % **, haakjes en namen uit `vars`.
 * Volgorde: haakjes, dan **, dan * / // %, dan + -, binnen een groep van links naar rechts
 * (** van rechts naar links). Kent geen negatieve getallen in de invoer (dus ook geen `2 ** -1`),
 * geen tekst en geen haakjes om één los getal, zoals `(2)`. Nagerekend tegen Python voor alle
 * sommen op de slides en het werkblad van D1.4.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  expressie: string
  vars?: Record<string, number | string>
  /** Naam van de variabele waar de uitkomst in komt: toont `naam =` voor elke regel en aan het eind het vakje. */
  doel?: string
  at?: number
}>(), { vars: () => ({}), at: 1 })

interface Tok {
  soort: 'getal' | 'teken' | 'open' | 'dicht' | 'naam'
  tekst: string
  waarde?: number
  komma?: boolean
  /** Dit stuk is nu aan de beurt. */
  nu?: boolean
  /** Dit stuk is net uitgerekend. */
  nieuw?: boolean
}
interface Beeld { regels: Tok[][]; zeg: string; vak: boolean }

function getal(waarde: number, komma: boolean): Tok {
  const tekst = komma && Number.isInteger(waarde) ? waarde.toFixed(1) : String(waarde)
  return { soort: 'getal', tekst, waarde, komma }
}
function lees(bron: string): Tok[] {
  const uit: Tok[] = []
  const re = /\s*(\d+\.\d+|\d+|\*\*|\/\/|[-+*/%]|[()]|[A-Za-z_]\w*)/g
  let m: RegExpExecArray | null
  while ((m = re.exec(bron))) {
    const t = m[1]
    if (/^\d/.test(t)) uit.push({ soort: 'getal', tekst: t, waarde: Number(t), komma: t.includes('.') })
    else if (t === '(') uit.push({ soort: 'open', tekst: t })
    else if (t === ')') uit.push({ soort: 'dicht', tekst: t })
    else if (/^[A-Za-z_]/.test(t)) uit.push({ soort: 'naam', tekst: t })
    else uit.push({ soort: 'teken', tekst: t })
  }
  return uit
}
function reken(a: Tok, teken: string, b: Tok): Tok {
  const x = a.waarde!
  const y = b.waarde!
  const komma = !!a.komma || !!b.komma
  switch (teken) {
    case '+': return getal(x + y, komma)
    case '-': return getal(x - y, komma)
    case '*': return getal(x * y, komma)
    case '/': return getal(x / y, true)
    case '//': return getal(Math.floor(x / y), komma)
    case '%': return getal(x - y * Math.floor(x / y), komma)
    default: return getal(x ** y, komma || y < 0)
  }
}
const schoon = (r: Tok[]) => r.map(t => ({ ...t, nu: false, nieuw: false }))

const beelden = computed<Beeld[]>(() => {
  let nu = lees(props.expressie)
  const regels: Tok[][] = [schoon(nu)]
  const uit: Beeld[] = [{ regels: [...regels], zeg: '', vak: false }]
  const toon = (zeg: string, vak = false) => uit.push({ regels: [...regels], zeg, vak })

  // Eerst de variabelen opzoeken, allemaal in één stap.
  if (nu.some(t => t.soort === 'naam')) {
    regels[regels.length - 1] = nu.map(t => ({ ...t, nu: t.soort === 'naam' }))
    toon('Kijk eerst in de vakjes: welke waarde zit erin?')
    regels[regels.length - 1] = schoon(nu)
    nu = nu.map((t) => {
      if (t.soort !== 'naam') return t
      const w = props.vars[t.tekst]
      const tekst = String(w)
      return { soort: 'getal', tekst, waarde: Number(w), komma: tekst.includes('.'), nieuw: true } as Tok
    })
    regels.push(nu)
    toon('Op de plek van de naam staat nu de waarde.')
  }

  for (let rem = 0; rem < 40; rem++) {
    // Het stuk waarin gerekend wordt: de eerste haakjes zonder haakjes erin, anders alles.
    let van = 0
    let tot = nu.length
    let haakjes = false
    for (let i = 0; i < nu.length; i++) {
      if (nu[i].soort === 'open') van = i + 1
      if (nu[i].soort === 'dicht') { tot = i; haakjes = true; break }
    }
    if (!haakjes) van = 0
    const tekens: number[] = []
    for (let i = van; i < tot; i++) if (nu[i].soort === 'teken') tekens.push(i)
    if (!tekens.length) break
    const macht = tekens.filter(i => nu[i].tekst === '**')
    const keer = tekens.filter(i => ['*', '/', '//', '%'].includes(nu[i].tekst))
    const plus = tekens.filter(i => ['+', '-'].includes(nu[i].tekst))
    const k = macht.length ? macht[macht.length - 1] : keer.length ? keer[0] : plus[0]
    const teken = nu[k].tekst

    let regel = ''
    if (haakjes) regel = 'Eerst wat tussen haakjes staat.'
    else if (tekens.length === 1) regel = 'Nog één som over.'
    else if (macht.length === tekens.length) regel = 'Machten achter elkaar: van rechts naar links.'
    else if (macht.length) regel = 'Een macht gaat voor de andere tekens.'
    else if (keer.length && plus.length) regel = 'Keer en delen gaan voor plus en min.'
    else if (tekens.length > 1) regel = 'Even sterk: van links naar rechts.'
    else regel = 'Nog één som over.'
    if (haakjes && tekens.length > 1) {
      if (macht.length) regel += ' Daarbinnen eerst de macht.'
      else if (keer.length && plus.length) regel += ' Daarbinnen eerst keer en delen.'
      else regel += ' Daarbinnen van links naar rechts.'
    }

    regels[regels.length - 1] = nu.map((t, i) => ({ ...t, nieuw: false, nu: i >= k - 1 && i <= k + 1 }))
    toon(regel)

    const waarde = { ...reken(nu[k - 1], teken, nu[k + 1]), nieuw: true }
    const som = `${nu[k - 1].tekst} ${teken} ${nu[k + 1].tekst} = ${waarde.tekst}`
    regels[regels.length - 1] = schoon(nu)
    let a = k - 1
    let b = k + 2
    // Staat de uitkomst alleen tussen haakjes, dan vallen de haakjes weg.
    while (nu[a - 1]?.soort === 'open' && nu[b]?.soort === 'dicht') { a--; b++ }
    nu = [...schoon(nu.slice(0, a)), waarde, ...schoon(nu.slice(b))]
    regels.push(nu)
    toon(teken === '/' ? `${som}. Delen met / geeft altijd een kommagetal.` : `${som}.`)
  }

  if (props.doel) {
    regels[regels.length - 1] = schoon(nu)
    toon(`Nu pas gaat de waarde het vakje ${props.doel} in.`, true)
  }
  return uit
})

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), beelden.value.length - 1))
const beeld = computed(() => beelden.value[stap.value])
/** Alle regels die ooit komen: de hoogte verspringt niet. */
const alle = computed(() => beelden.value[beelden.value.length - 1].regels)
const uitkomst = computed(() => alle.value[alle.value.length - 1][0]?.tekst ?? '')

/** Tokens in groepjes: het stuk dat aan de beurt is, wordt één gemarkeerd blok. */
function groepen(regel: Tok[]) {
  const uit: { nu: boolean; los: boolean; toks: { t: Tok; sp: boolean }[] }[] = []
  regel.forEach((t, i) => {
    // Een spatie tussen alles, behalve net binnen de haakjes.
    const sp = i > 0 && t.soort !== 'dicht' && regel[i - 1].soort !== 'open'
    const laatste = uit[uit.length - 1]
    if (laatste && laatste.nu === !!t.nu) laatste.toks.push({ t, sp })
    else uit.push({ nu: !!t.nu, los: sp, toks: [{ t, sp: false }] })
  })
  return uit
}
</script>

<template>
  <div class="ur">
    <div class="ur-links">
      <div
        v-for="(_, i) in alle"
        :key="i"
        class="ur-regel"
        :class="{ 'is-aan': i < beeld.regels.length, 'is-oud': i < beeld.regels.length - 1 }"
      >
        <span v-if="doel" class="ur-doel">{{ doel }} =</span>
        <template v-if="i < beeld.regels.length">
          <span
            v-for="(g, j) in groepen(beeld.regels[i])"
            :key="j"
            class="ur-groep"
            :class="{ 'is-nu': g.nu, 'is-los': g.los }"
          ><template v-for="(x, k) in g.toks" :key="k"><span v-if="x.sp">&nbsp;</span><span :class="{ 'ur-nieuw': x.t.nieuw }">{{ x.t.tekst }}</span></template></span>
        </template>
        <span v-else>&nbsp;</span>
      </div>
    </div>
    <div v-if="doel" class="ur-vak" :class="{ 'is-aan': beeld.vak }">
      <span class="ur-vaknaam">{{ doel }}</span>
      <span class="ur-vakwaarde">{{ uitkomst }}</span>
    </div>
    <p class="ur-zeg">{{ beeld.zeg || '&nbsp;' }}</p>
  </div>
</template>

<style>
.ur {
  display: grid;
  grid-template-columns: 1fr auto;
  column-gap: 40px;
  align-items: end;
  margin-top: 14px;
}
.ur-links { display: flex; flex-direction: column; }
.ur-regel {
  font-family: var(--f-mono);
  font-size: 32px;
  font-weight: 700;
  line-height: 50px;
  height: 50px;
  white-space: pre;
  color: var(--c-ink);
  opacity: 0;
  transform: translateY(-10px);
  transition: opacity 0.3s ease, transform 0.3s ease, color 0.3s ease;
}
.ur-regel.is-aan { opacity: 1; transform: none; }
.ur-regel.is-oud { color: var(--c-moss); font-weight: 400; }
.ur-doel { color: var(--c-moss); font-weight: 400; margin-right: 0.6em; }
.ur-groep { display: inline-block; border-radius: var(--r-sm); padding: 0 0.12em; margin: 0 -0.12em; }
.ur-groep.is-los { margin-left: calc(0.6em - 0.12em); }
.ur-groep.is-nu { background: var(--c-sunflower); color: var(--c-ink); font-weight: 700; }
.ur-nieuw { color: var(--c-forest); border-bottom: 4px solid var(--c-sunflower); }
.ur-vak {
  display: flex;
  flex-direction: column;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.ur-vak.is-aan { opacity: 1; transform: none; }
.ur-vaknaam { font-family: var(--f-mono); font-size: 18px; color: var(--c-forest); margin-bottom: 2px; }
.ur-vakwaarde {
  font-family: var(--f-mono);
  font-size: 30px;
  font-weight: 700;
  min-width: 96px;
  height: 56px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sunflower);
  color: var(--c-ink);
  border-radius: var(--r-sm);
}
.slidev-layout p.ur-zeg {
  grid-column: 1 / -1;
  font-size: 24px;
  line-height: 1.3;
  min-height: 1.4em;
  margin: 14px 0 0;
  max-width: none;
}

/* Telefoon: de uitkomst onder de regels, alles minstens 16px. */
@container dia (max-width: 700px) {
  .ur { grid-template-columns: minmax(0, 1fr); row-gap: 10px; }
  .ur-regel { font-size: 26px; }
  .ur-vak { align-self: start; }
  .ur-vaknaam { font-size: 18px; }
}
</style>
