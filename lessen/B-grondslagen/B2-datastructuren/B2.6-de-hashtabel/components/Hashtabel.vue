<script setup lang="ts">
/**
 * Een hashtabel met tien emmers (0 tot en met 9) en de hashfunctie van de les.
 * `modus="vullen"`: de eerste vijf namen staan er al in; elke klik zet de volgende naam in de tabel
 *   (zet `clicks: 5`).
 * `modus="zoeken"`: de tabel is vol; elke klik zoekt een naam (zet `clicks: 3`): Luuk, Nina, Jip.
 * `zonder-tekst`: alleen de tabel (voor een vraag erbij). `at`: de klik waarop het zoeken begint.
 * Het beeld hangt alleen af van het kliknummer.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { namen, codes, som, hash } from './hashdata'

const props = withDefaults(defineProps<{ modus: 'vullen' | 'zoeken'; at?: number; zonderTekst?: boolean }>(), { at: 1, zonderTekst: false })
const GROOTTE = 10
const VOORGEVULD = 5
const ZOEK = ['Luuk', 'Nina', 'Jip']

const { $clicks } = useSlideContext()
const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))

function tabelNa(aantal: number): string[][] {
  const t: string[][] = Array.from({ length: GROOTTE }, () => [])
  for (const n of namen.slice(0, aantal)) t[hash(n, GROOTTE)].push(n)
  return t
}

const aantalIn = computed(() => (props.modus === 'vullen' ? Math.min(namen.length, VOORGEVULD + stap.value) : namen.length))
const tabel = computed(() => tabelNa(aantalIn.value))
const nieuw = computed(() => (props.modus === 'vullen' && stap.value > 0 ? namen[aantalIn.value - 1] : null))
const zoek = computed(() => (props.modus === 'zoeken' && stap.value > 0 ? ZOEK[Math.min(stap.value, ZOEK.length) - 1] : null))
const doel = computed(() => nieuw.value ?? zoek.value)
const emmer = computed(() => (doel.value ? hash(doel.value, GROOTTE) : null))
/** In de zoekmodus: de namen in de emmer die we vergelijken, tot en met de gevonden naam. */
const vergeleken = computed(() => {
  if (!zoek.value || emmer.value === null) return []
  const e = tabel.value[emmer.value]
  const i = e.indexOf(zoek.value)
  return i >= 0 ? e.slice(0, i + 1) : e
})

const som_tekst = computed(() => {
  if (!doel.value) return ''
  const d = doel.value
  return `${d}: ${codes(d).join(' + ')} = ${som(d)}.  ${som(d)} % ${GROOTTE} = ${emmer.value}.`
})
const gedachte = computed(() => {
  if (!doel.value) {
    return props.modus === 'vullen'
      ? 'Vijf namen staan al in de tabel. Wat gebeurt er met de volgende?'
      : 'De tabel is vol. We zoeken drie namen.'
  }
  const e = tabel.value[emmer.value as number]
  if (props.modus === 'vullen') {
    const eerder = e.filter(n => n !== doel.value)
    return eerder.length === 0
      ? `Emmer ${emmer.value} is leeg. ${doel.value} gaat erin.`
      : `Emmer ${emmer.value} is al bezet door ${eerder.join(' en ')}. ${doel.value} komt erbij: een botsing.`
  }
  if (e.length === 0) return `Emmer ${emmer.value} is leeg: ${doel.value} zit er niet in. Nul vergelijkingen.`
  const gevonden = e.includes(doel.value as string)
  return gevonden
    ? `${vergeleken.value.length} ${vergeleken.value.length === 1 ? 'vergelijking' : 'vergelijkingen'}: ${doel.value} gevonden.`
    : `${vergeleken.value.length} ${vergeleken.value.length === 1 ? 'vergelijking' : 'vergelijkingen'}: ${e.join(' en ')} ${e.length > 1 ? 'zijn' : 'is'} niet ${doel.value}, dus ${doel.value} zit er niet in.`
})
function stijl(emmerNr: number, naam: string) {
  return {
    'is-nieuw': props.modus === 'vullen' && naam === nieuw.value,
    'is-gevonden': props.modus === 'zoeken' && emmerNr === emmer.value && naam === zoek.value,
    'is-nee': props.modus === 'zoeken' && emmerNr === emmer.value && vergeleken.value.includes(naam) && naam !== zoek.value,
  }
}
</script>

<template>
  <div class="ht">
    <div class="ht-tabel" :class="{ 'is-twee': zonderTekst }">
      <div v-for="(e, i) in tabel" :key="i" class="ht-emmer" :class="{ 'is-actief': emmer === i }">
        <span class="ht-nr">{{ i }}</span>
        <span class="ht-inhoud">
          <span v-for="n in e" :key="n" class="ht-naam" :class="stijl(i, n)">{{ n }}</span>
        </span>
      </div>
    </div>
    <div v-if="!zonderTekst" class="ht-rechts">
      <div class="ht-kop">{{ modus === 'vullen' ? 'Nieuwe naam' : 'Zoeken naar' }}</div>
      <div class="ht-doel">{{ doel ?? '...' }}</div>
      <p class="ht-som">{{ som_tekst }}</p>
      <p class="ht-gedachte">{{ gedachte }}</p>
    </div>
  </div>
</template>

<style>
.ht { display: flex; gap: 30px; align-items: flex-start; margin-top: 2px; }
.ht-tabel { flex: 0 0 380px; display: flex; flex-direction: column; gap: 4px; }
.ht-emmer { display: flex; align-items: center; min-height: 30px; border-radius: 4px; background: #EDE5D0; transition: box-shadow 0.3s ease; }
.ht-emmer.is-actief { box-shadow: inset 0 0 0 3px var(--c-forest); }
.ht-nr { width: 34px; text-align: center; font-weight: 700; font-size: 20px; color: var(--c-moss); }
.ht-inhoud { display: flex; gap: 6px; padding: 2px 6px; }
.ht-naam { background: var(--c-sage); border-radius: 4px; padding: 0 10px; font-size: 18px; font-weight: 700; }
.ht-naam.is-nieuw { background: var(--c-sunflower); }
.ht-naam.is-gevonden { background: var(--c-sunflower); }
.ht-naam.is-nee { background: var(--c-moss); color: var(--c-cream); }
.ht-tabel.is-twee { flex: 1; display: grid; grid-template-columns: 1fr 1fr; grid-auto-flow: column; grid-template-rows: repeat(5, auto); gap: 4px 24px; }
.ht-rechts { flex: 1; min-width: 0; }
.ht-kop { font-size: var(--t-caption); font-weight: 700; color: var(--c-moss); }
.ht-doel { font-size: 40px; font-weight: 900; color: var(--c-forest); min-height: 1.3em; }
.slidev-layout p.ht-som { font-family: var(--f-mono); font-size: 18px; min-height: 3.2em; margin-top: 6px; }
.slidev-layout p.ht-gedachte { font-size: 22px; min-height: 4em; margin-top: 10px; }
</style>
