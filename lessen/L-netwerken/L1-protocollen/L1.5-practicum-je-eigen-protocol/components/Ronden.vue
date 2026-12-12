<script setup lang="ts">
/**
 * Een bericht van zes woorden dat in rondes over een slecht kanaal gaat.
 * Links de zender, in het midden het kanaal, rechts de ontvanger. Eén klik is één halve ronde:
 * eerst stuurt de zender, dan antwoordt de ontvanger. Wat kwijtraakt, staat vast in het scenario,
 * dus het beeld hangt alleen af van het kliknummer (terug klikken en springen werkt).
 *
 *   <Ronden protocol="start" />          3 klikken: één keer sturen, nooit bevestigen
 *   <Ronden protocol="bevestiging" />    9 klikken: bevestigen en alleen opnieuw sturen wat mist
 *
 * Zet `clicks:` op de slide gelijk aan het aantal klikken hierboven.
 * Alleen voor deze les: de zes woorden, het scenario en de zinnen zijn vast.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ protocol?: 'start' | 'bevestiging' }>(), { protocol: 'bevestiging' })

const woorden = ['Yara,', 'kom', 'vanavond', 'om', 'zeven', 'uur']
/** Per ronde: welke pakketjes onderweg kwijtraken en welke bevestigingen. */
const rondes = [
  { kwijtHeen: [1, 4], kwijtTerug: [3] },
  { kwijtHeen: [4], kwijtTerug: [] as number[] },
  { kwijtHeen: [] as number[], kwijtTerug: [4] },
  { kwijtHeen: [] as number[], kwijtTerug: [] as number[] },
  { kwijtHeen: [] as number[], kwijtTerug: [] as number[] },
]

interface Stuk { nr: number; kwijt: boolean }
interface Beeld {
  ronde: number
  heen: Stuk[]
  terug: Stuk[]
  binnen: number[]
  bevestigd: number[]
  verstuurd: number
  zeg: string
}

const lijst = (a: number[]) => (a.length ? a.join(', ') : 'geen');

const beelden = computed<Beeld[]>(() => {
  const uit: Beeld[] = []
  let open = [0, 1, 2, 3, 4, 5]
  let binnen: number[] = []
  let bevestigd: number[] = []
  let wacht: number[] = []
  let verstuurd = 0
  uit.push({ ronde: 0, heen: [], terug: [], binnen, bevestigd, verstuurd, zeg: 'Zes woorden, genummerd 0 tot en met 5. Het kanaal verliest er onderweg een deel.' })

  if (props.protocol === 'start') {
    const r = rondes[0]
    const heen = open.map(nr => ({ nr, kwijt: r.kwijtHeen.includes(nr) }))
    verstuurd += 6
    uit.push({ ronde: 1, heen, terug: [], binnen, bevestigd, verstuurd, zeg: 'De zender stuurt alle zes de woorden. Dan doet hij niets meer.' })
    binnen = open.filter(nr => !r.kwijtHeen.includes(nr))
    uit.push({ ronde: 1, heen, terug: [], binnen, bevestigd, verstuurd, zeg: 'Woord 1 en 4 zijn kwijt. De ontvanger zegt niets en de zender weet van niets.' })
    uit.push({ ronde: 2, heen: [], terug: [], binnen, bevestigd, verstuurd, zeg: 'Ronde 2 en verder: stilte. Het bericht blijft onvolledig, ook na honderd rondes.' })
    return uit
  }

  const zegZender = [
    'Alles is nog open: de zender stuurt alle zes.',
    'Bevestigd zijn 0, 2 en 5. Open: 1, 3 en 4. Alleen die drie gaan opnieuw.',
    'Bevestigd zijn nu ook 1 en 3. Alleen 4 is nog open.',
    'Voor 4 kwam geen bevestiging. De zender weet niet waarom en stuurt 4 nog eens.',
    'De bevestiging van 4 is aangekomen. Niets meer open: de zender is klaar.',
  ]
  const zegOntvanger = [
    'Binnen: 0, 2, 3 en 5. De ontvanger bevestigt ze alle vier. De bevestiging van 3 raakt kwijt.',
    'Binnen: 1 en 3. 3 had de ontvanger al, maar bevestigt toch. Nu komt die wel aan.',
    'Binnen: 4. Het bericht is compleet! Maar de bevestiging van 4 raakt kwijt.',
    '4 komt voor de tweede keer. De ontvanger bevestigt opnieuw, want de eerste is misschien kwijt.',
  ]
  for (let i = 0; i < rondes.length; i++) {
    const r = rondes[i]
    open = open.filter(nr => !bevestigd.includes(nr) && !wacht.includes(nr))
    bevestigd = [...bevestigd, ...wacht].sort((a, b) => a - b)
    wacht = []
    const heen = open.map(nr => ({ nr, kwijt: r.kwijtHeen.includes(nr) }))
    verstuurd += heen.length
    uit.push({ ronde: i + 1, heen, terug: [], binnen, bevestigd, verstuurd, zeg: zegZender[i] })
    if (heen.length === 0) break
    binnen = [...new Set([...binnen, ...heen.filter(s => !s.kwijt).map(s => s.nr)])].sort((a, b) => a - b)
    const terug = heen.filter(s => !s.kwijt).map(s => ({ nr: s.nr, kwijt: r.kwijtTerug.includes(s.nr) }))
    verstuurd += terug.length
    wacht = terug.filter(s => !s.kwijt).map(s => s.nr)
    uit.push({ ronde: i + 1, heen, terug, binnen, bevestigd, verstuurd, zeg: zegOntvanger[i] })
  }
  return uit
})

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), beelden.value.length - 1))
const beeld = computed(() => beelden.value[stap.value])
const compleet = computed(() => beeld.value.binnen.length === woorden.length)
</script>

<template>
  <div class="rd">
    <div class="rd-kop">
      <span class="rd-naam">Zender</span>
      <span class="rd-ronde">{{ beeld.ronde === 0 ? 'Begin' : `Ronde ${beeld.ronde}` }}</span>
      <span class="rd-naam" :class="{ 'is-compleet': compleet }">{{ compleet ? 'Ontvanger: compleet' : 'Ontvanger' }}</span>
    </div>
    <div class="rd-rij">
      <div class="rd-kolom">
        <div v-for="(w, i) in woorden" :key="i" class="rd-vak" :class="{ 'is-bevestigd': beeld.bevestigd.includes(i) }">
          <span class="rd-nr">{{ i }}</span><span class="rd-woord">{{ w }}</span>
          <span v-if="beeld.bevestigd.includes(i)" class="rd-oke">ok</span>
        </div>
      </div>
      <div class="rd-midden">
        <div class="rd-stroom">
          <span class="rd-label">heen</span>
          <span v-for="s in beeld.heen" :key="'h' + s.nr" class="rd-chip" :class="{ 'is-kwijt': s.kwijt }">{{ s.nr }}</span>
        </div>
        <div class="rd-stroom">
          <span class="rd-label">terug</span>
          <span v-for="s in beeld.terug" :key="'t' + s.nr" class="rd-chip is-ok" :class="{ 'is-kwijt': s.kwijt }">ok {{ s.nr }}</span>
        </div>
        <p class="rd-kwijt-uitleg">Geel en doorgestreept: kwijt</p>
      </div>
      <div class="rd-kolom">
        <div v-for="(w, i) in woorden" :key="i" class="rd-vak" :class="{ 'is-binnen': beeld.binnen.includes(i), 'is-leeg': !beeld.binnen.includes(i) }">
          <span class="rd-nr">{{ i }}</span><span class="rd-woord">{{ beeld.binnen.includes(i) ? w : '' }}</span>
        </div>
      </div>
    </div>
    <p class="rd-zeg">{{ beeld.zeg }}</p>
    <p class="les-bijschrift">Berichten verstuurd: <strong>{{ beeld.verstuurd }}</strong></p>
  </div>
</template>

<style>
.rd { margin-top: 4px; width: 100%; }
.rd-kop { display: grid; grid-template-columns: 1fr 1fr 1fr; align-items: center; text-align: center; }
.rd-naam { justify-self: center; font-size: 24px; font-weight: 900; color: var(--c-forest); padding: 2px 18px; border-radius: var(--r-sm); box-shadow: inset 0 0 0 2px var(--c-sage); transition: background-color 0.3s ease; }
.rd-naam.is-compleet { background: var(--c-sunflower); box-shadow: none; }
.rd-ronde { font-size: 24px; font-weight: 900; color: var(--c-moss); }
.rd-rij { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; margin-top: 8px; }
.rd-kolom { display: flex; flex-direction: column; gap: 4px; }
.rd-vak { display: flex; align-items: center; height: 32px; padding: 0 10px; border-radius: var(--r-sm); background: var(--c-sage); color: var(--c-forest); font-size: 22px; transition: background-color 0.3s ease; }
.rd-vak.is-bevestigd { background: var(--c-moss); color: var(--c-cream); }
.rd-vak.is-leeg { background: transparent; box-shadow: inset 0 0 0 2px var(--c-sage); }
.rd-vak.is-binnen { background: var(--c-forest); color: var(--c-cream); }
.rd-nr { width: 28px; font-weight: 900; font-size: 18px; }
.rd-woord { flex: 1; font-weight: 700; }
.rd-oke { font-size: 16px; font-weight: 900; }
.rd-midden { display: flex; flex-direction: column; gap: 10px; padding-top: 6px; }
.rd-stroom { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; min-height: 40px; padding: 4px 6px; border-radius: var(--r-sm); box-shadow: inset 0 0 0 2px var(--c-sage); }
.rd-label { width: 42px; font-size: 15px; font-weight: 900; color: var(--c-moss); }
.rd-chip { min-width: 28px; text-align: center; font-size: 18px; font-weight: 900; padding: 2px 5px; border-radius: var(--r-sm); background: var(--c-forest); color: var(--c-cream); }
.rd-chip.is-ok { background: var(--c-moss); }
.rd-chip.is-kwijt { background: var(--c-sunflower); color: var(--c-ink); text-decoration: line-through; }
.rd-kwijt-uitleg { font-size: 16px; color: var(--c-moss); margin: 0; }
.rd-zeg { font-size: 22px; font-weight: 700; color: var(--c-forest); margin: 8px 0 0; min-height: 60px; line-height: 1.25; }
@container dia (max-width: 700px) {
  .rd-label { width: 46px; font-size: 16px; }
}
</style>
