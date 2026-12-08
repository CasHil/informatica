<script setup lang="ts">
/**
 * Een graaf breedte eerst doorlopen met een wachtrij, één klik per knoop die uit de
 * wachtrij komt. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks:` op de slide gelijk aan het aantal knopen (7 voor de vriendengroep).
 * Klik 0 is het begin: alleen de startknoop staat in de wachtrij.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import Graaf from './Graaf.vue'
import { kanten, buren } from './graafdata'

const props = withDefaults(defineProps<{ start?: string; at?: number }>(), { start: 'Sam', at: 1 })

interface Beeld {
  huidig: string | null
  wachtrij: string[]
  bezocht: string[]
  klaar: string[]
  ronde: Record<string, number>
  gedachte: string
  gekozenKanten: [string, string][]
}

const beelden = computed<Beeld[]>(() => {
  const uit: Beeld[] = []
  const bezocht = [props.start]
  const ronde: Record<string, number> = { [props.start]: 0 }
  let wachtrij = [props.start]
  const klaar: string[] = []
  uit.push({
    huidig: null, wachtrij: [...wachtrij], bezocht: [...bezocht], klaar: [], ronde: { ...ronde },
    gedachte: `Ik begin bij ${props.start}. Hij gaat in de wachtrij en op de lijst bezocht.`,
    gekozenKanten: [],
  })
  while (wachtrij.length > 0) {
    const k = wachtrij[0]
    wachtrij = wachtrij.slice(1)
    const nieuw: string[] = []
    const gezien: string[] = []
    const ks: [string, string][] = []
    for (const b of buren(k)) {
      ks.push([k, b])
      if (!bezocht.includes(b)) {
        bezocht.push(b)
        wachtrij.push(b)
        ronde[b] = ronde[k] + 1
        nieuw.push(b)
      }
      else gezien.push(b)
    }
    klaar.push(k)
    const delen = [`Ik pak ${k} uit de wachtrij.`]
    if (nieuw.length > 0) delen.push(`Nieuw: ${nieuw.join(' en ')}. Die gaan achteraan in de wachtrij.`)
    if (gezien.length > 0) delen.push(`${gezien.join(' en ')} ${gezien.length > 1 ? 'staan' : 'staat'} al bij bezocht.`)
    if (nieuw.length === 0 && gezien.length === 0) delen.push('Geen buren.')
    uit.push({
      huidig: k, wachtrij: [...wachtrij], bezocht: [...bezocht], klaar: klaar.slice(0, -1),
      ronde: { ...ronde }, gedachte: delen.join(' '), gekozenKanten: ks,
    })
  }
  uit[uit.length - 1].gedachte += ' De wachtrij is leeg, dus ik ben klaar.'
  return uit
})

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), beelden.value.length - 1))
const beeld = computed(() => beelden.value[stap.value])

const toestand = computed(() => {
  const t: Record<string, string> = {}
  for (const k of beeld.value.bezocht) t[k] = 'wacht'
  for (const k of beeld.value.klaar) t[k] = 'klaar'
  if (beeld.value.huidig) t[beeld.value.huidig] = 'huidig'
  return t
})
</script>

<template>
  <div class="gs">
    <div class="gs-links">
      <Graaf :toestand="toestand" :ronde="beeld.ronde" :kanten-markeer="beeld.gekozenKanten" :breedte="400" />
    </div>
    <div class="gs-rechts">
      <div class="gs-kop">Wachtrij</div>
      <div class="gs-rij">
        <span class="gs-kant">eruit</span>
        <span v-for="(n, i) in beeld.wachtrij" :key="`w${i}${n}`" class="gs-vak">{{ n }}</span>
        <span v-if="beeld.wachtrij.length === 0" class="gs-leeg">leeg</span>
        <span class="gs-kant">erin</span>
      </div>
      <div class="gs-kop">Bezocht</div>
      <div class="gs-rij">
        <span v-for="(n, i) in beeld.bezocht" :key="`b${i}${n}`" class="gs-vak is-bezocht">{{ n }}</span>
      </div>
      <p class="gs-gedachte">{{ beeld.gedachte }}</p>
    </div>
  </div>
</template>

<style>
.gs { display: flex; gap: 24px; align-items: flex-start; margin-top: 4px; }
.gs-links { flex: 0 0 400px; }
.gs-rechts { flex: 1; min-width: 0; }
.gs-kop {
  font-size: var(--t-caption);
  font-weight: 700;
  color: var(--c-moss);
  margin: 6px 0 6px;
}
.gs-rij { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; min-height: 48px; }
.gs-vak {
  background: var(--c-sunflower);
  color: var(--c-ink);
  font-size: 20px;
  font-weight: 700;
  padding: 6px 12px;
  border-radius: var(--r-sm);
}
.gs-vak.is-bezocht { background: var(--c-sage); font-size: 18px; padding: 4px 10px; }
.gs-kant { font-size: 18px; color: var(--c-moss); font-weight: 700; padding: 0 4px; }
.gs-leeg { font-size: 20px; color: var(--c-moss); }
.slidev-layout p.gs-gedachte {
  font-size: 22px;
  margin-top: 14px;
  min-height: 3.2em;
}
</style>
