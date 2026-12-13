<script setup lang="ts">
/**
 * Een denkfout opsporen in vijf vaste stappen: naspelen, inperken, vermoeden,
 * herstellen, opnieuw testen. Links de code. Een print die je erbij zet (een sonde)
 * staat als extra regel in de code; rechts staat wat hij laat zien en of dat klopt.
 * Regels die bewezen goed zijn, worden vaag: het stuk waar de fout nog kan zitten
 * wordt elke klik kleiner. Het beeld hangt alleen af van het kliknummer: elke stap
 * beschrijft het hele beeld.
 *
 *   const stappen = [
 *     { fase: 0, verwacht: '7.0', gekregen: '4.67', zeg: '...' },
 *     { fase: 1, sondes: [{ na: 7, code: '    print(laagste, totaal)', verwacht: '4 18' }], zeg: '...' },
 *     { fase: 1, sondes: [{ na: 7, code: '...', verwacht: '4 18', uit: '4 18' }], schoon: 7, zeg: '...' },
 *     { fase: 3, vervang: { 9: '    return totaal / (len(cijfers) - 1)' }, zeg: '...' },
 *   ]
 *
 * - `fase`: 0 naspelen, 1 inperken, 2 vermoeden, 3 herstellen, 4 opnieuw testen.
 * - `sondes`: de prints die er nu in staan. `na`: na welke regel. `uit`: wat hij print
 *   (weglaten zolang het programma nog niet is uitgevoerd).
 * - `schoon`: alle regels tot en met dit nummer zijn bewezen goed.
 * - `verdacht`: de regel waar het vermoeden over gaat. `vervang`: herstelde regels.
 * - `verwacht` en `gekregen`: de uitkomst van het hele programma.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Sonde { na: number; code: string; verwacht: string; uit?: string }
interface Stap {
  fase: number
  sondes?: Sonde[]
  schoon?: number
  verdacht?: number
  vervang?: Record<number, string>
  verwacht?: string
  gekregen?: string
  zeg?: string
}

const props = withDefaults(defineProps<{
  code: string
  aanroep: string
  stappen: Stap[]
  at?: number
}>(), { at: 1 })

const FASEN = ['Naspelen', 'Inperken', 'Vermoeden', 'Herstellen', 'Opnieuw testen']

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.stappen.length))
const huidig = computed(() => (stap.value ? props.stappen[stap.value - 1] : undefined))

interface Regel { nr?: number; tekst: string; sonde?: Sonde; schoon: boolean; verdacht: boolean; nieuw: boolean }
const regels = computed(() => {
  const h = huidig.value
  const uit: Regel[] = []
  props.code.replace(/\n$/, '').split('\n').forEach((tekst, i) => {
    const nr = i + 1
    const nieuw = h?.vervang?.[nr] !== undefined
    uit.push({
      nr,
      tekst: h?.vervang?.[nr] ?? tekst,
      schoon: nr <= (h?.schoon ?? 0),
      verdacht: h?.verdacht === nr,
      nieuw,
    })
    for (const s of h?.sondes ?? []) {
      if (s.na === nr) uit.push({ tekst: s.code, sonde: s, schoon: false, verdacht: false, nieuw: false })
    }
  })
  return uit
})
function klopt(s: Sonde) { return s.uit !== undefined && s.uit === s.verwacht }
const goed = computed(() => huidig.value?.gekregen !== undefined && huidig.value.gekregen === huidig.value.verwacht)
</script>

<template>
  <div class="fz">
    <ol class="fz-fasen">
      <li
        v-for="(f, i) in FASEN"
        :key="f"
        :class="{ 'is-nu': huidig?.fase === i, 'is-klaar': huidig && huidig.fase > i }"
      ><b>{{ i + 1 }}</b> {{ f }}</li>
    </ol>
    <div class="fz-code">
      <div
        v-for="(r, i) in regels"
        :key="i"
        class="fz-regel"
        :class="{ 'is-schoon': r.schoon, 'is-verdacht': r.verdacht, 'is-sonde': !!r.sonde, 'is-nieuw': r.nieuw }"
      >
        <span class="fz-nr">{{ r.nr ?? '+' }}</span>
        <span class="fz-bron">{{ r.tekst || '&nbsp;' }}</span>
        <span v-if="r.schoon && r.nr === huidig?.schoon" class="fz-vink">tot hier goed</span>
      </div>
    </div>
    <div class="fz-rechts">
      <div class="fz-blok">
        <div class="fz-kop">Het hele programma</div>
        <div class="fz-rij"><span>aanroep</span><code>{{ aanroep }}</code></div>
        <div class="fz-rij"><span>verwacht</span><code>{{ huidig?.verwacht ?? '' }}</code></div>
        <div class="fz-rij">
          <span>gekregen</span>
          <code :class="{ 'is-fout': huidig?.gekregen !== undefined && !goed, 'is-goed': goed }">{{ huidig?.gekregen ?? '' }}</code>
        </div>
      </div>
      <div class="fz-blok" :class="{ 'is-weg': !(huidig?.sondes?.length) }">
        <div class="fz-kop">Mijn prints</div>
        <div v-for="(s, i) in huidig?.sondes ?? []" :key="i" class="fz-sonde">
          <span>na regel {{ s.na }}: verwacht <code>{{ s.verwacht }}</code></span>
          <span v-if="s.uit !== undefined" class="fz-oordeel" :class="{ 'is-goed': klopt(s) }">
            gekregen <code>{{ s.uit }}</code> {{ klopt(s) ? 'klopt' : 'klopt niet' }}
          </span>
          <span v-else class="fz-oordeel">nog niet uitgevoerd</span>
        </div>
      </div>
    </div>
    <p class="fz-zeg">{{ huidig?.zeg ?? '&nbsp;' }}</p>
  </div>
</template>

<style>
.fz {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: 10px 28px;
  align-items: start;
}
.slidev-layout ol.fz-fasen {
  grid-column: 1 / -1;
  display: flex;
  gap: 8px;
  list-style: none;
  padding: 0;
  margin: 0;
}
.slidev-layout ol.fz-fasen > li {
  margin: 0;
  padding: 3px 12px;
  font-size: 18px;
  border-radius: var(--r-sm);
  box-shadow: inset 0 0 0 2px var(--c-sage);
  color: var(--c-moss);
  transition: background-color 0.3s ease, color 0.3s ease;
}
.slidev-layout ol.fz-fasen > li::marker { content: none; }
.slidev-layout ol.fz-fasen > li.is-klaar { background: var(--c-sage); color: var(--c-forest); }
.slidev-layout ol.fz-fasen > li.is-nu {
  background: var(--c-forest);
  color: var(--c-cream);
  box-shadow: none;
  font-weight: 700;
}
.fz-code {
  font-family: var(--f-mono);
  font-size: 16.5px;
  line-height: 1.5;
  background: #F3EDDD;
  border-radius: var(--r-sm);
  padding: 8px 0;
  min-height: 289px;
}
.fz-regel {
  display: flex;
  align-items: baseline;
  padding: 0 10px 0 0;
  white-space: pre;
  border-left: 5px solid transparent;
  transition: opacity 0.3s ease, background-color 0.3s ease;
}
.fz-nr {
  width: 2em;
  text-align: right;
  padding-right: 0.7em;
  color: var(--c-forest);
  flex: none;
}
.fz-regel.is-schoon .fz-bron, .fz-regel.is-schoon .fz-nr { color: #5f5d84; }
.fz-regel.is-verdacht { background: var(--c-sunflower); border-left-color: var(--c-forest); font-weight: 700; }
.fz-regel.is-nieuw { background: var(--c-sage); border-left-color: var(--c-forest); font-weight: 700; }
.fz-regel.is-sonde { background: var(--c-forest); color: var(--c-cream); }
.fz-regel.is-sonde .fz-nr { color: var(--c-sunflower); opacity: 1; font-weight: 700; }
.fz-vink {
  margin-left: auto;
  font-family: var(--f-sans);
  font-size: 14px;
  font-weight: 700;
  color: var(--c-forest);
}
.fz-rechts { display: flex; flex-direction: column; gap: 12px; }
.fz-blok { transition: opacity 0.3s ease; min-height: 96px; }
.fz-blok.is-weg { opacity: 0; }
.fz-kop { font-size: 16px; font-weight: 700; color: var(--c-moss); margin-bottom: 4px; }
.fz-rij { display: grid; grid-template-columns: 92px 1fr; font-size: 18px; line-height: 1.55; }
.fz-rij > span { color: var(--c-moss); }
.slidev-layout .fz code {
  font-family: var(--f-mono);
  font-size: 17px;
  font-weight: 700;
  background: none;
  padding: 0 0.2em;
  border-radius: 4px;
}
.slidev-layout .fz code.is-fout { background: var(--c-sunflower); }
.slidev-layout .fz code.is-goed { background: var(--c-sage); }
.fz-sonde { display: flex; flex-direction: column; font-size: 17px; line-height: 1.35; margin-bottom: 6px; }
.fz-oordeel { color: var(--c-moss); }
.fz-oordeel.is-goed { color: var(--c-forest); font-weight: 700; }
.slidev-layout p.fz-zeg {
  grid-column: 1 / -1;
  font-size: 20px;
  line-height: 1.3;
  min-height: 2.6em;
  margin: 0;
  max-width: none;
}
</style>

<style>
@container dia (max-width: 700px) {
  .fz { grid-template-columns: minmax(0, 1fr); }
  .slidev-layout ol.fz-fasen { flex-wrap: wrap; }
  .slidev-layout ol.fz-fasen > li { font-size: 16px; }
  .fz-code { font-size: 16px; overflow-x: auto; min-height: 0; }
  .fz-regel { width: max-content; min-width: 100%; box-sizing: border-box; }
  .fz-vink { font-size: 16px; padding-left: 12px; }
  .fz-rij, .fz-sonde { font-size: 16px; }
  .fz-rij { grid-template-columns: 84px minmax(0, 1fr); }
  .slidev-layout .fz code { font-size: 16px; overflow-wrap: anywhere; }
}
</style>
