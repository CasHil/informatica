<script setup lang="ts">
/**
 * Een rij bits in groepjes van vier, en wat elk groepje waard is. Het beeld hangt alleen af
 * van het kliknummer, dus terugstappen en direct naar de slide springen werkt.
 *
 * modus "ontdek" (alle groepjes tegelijk, 4 klikken):
 *   klik 1 verdeelt in groepjes, klik 2 toont elk groepje als decimaal getal, klik 3 zet de
 *   getallen van 10 of meer in het geel (twee cijfers in één plek), klik 4 geeft ze één teken.
 *   <Nibbles modus="ontdek" bits="000111110001110101010010" />      clicks: 4
 * modus "voordoen" (één klik per groepje, 1 + aantal groepjes klikken):
 *   klik 1 verdeelt, daarna telt elke klik de waarden van één groepje op en geeft het zijn teken.
 *   <Nibbles modus="voordoen" bits="10111100" />                     clicks: 3
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  bits: string
  modus: 'ontdek' | 'voordoen'
  at?: number
}>(), { at: 1 })

const SYMBOLEN = '0123456789ABCDEF'
const { $clicks } = useSlideContext()
const groepen = computed(() => props.bits.match(/.{1,4}/g) ?? [])
const maxStap = computed(() => (props.modus === 'ontdek' ? 4 : 1 + groepen.value.length))
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), maxStap.value))

const waarde = (g: string) => parseInt(g, 2)
const termen = (g: string) => {
  const delen = [...g].map((b, i) => (b === '1' ? String(2 ** (g.length - 1 - i)) : null)).filter(Boolean)
  return delen.length ? delen.join('+') : '0'
}

const verdeeld = computed(() => stap.value >= 1)
// Per groepje: tot welke stap is het klaar?
const toonWaarde = (i: number) => (props.modus === 'ontdek' ? stap.value >= 2 : stap.value >= i + 2)
const toonTeken = (i: number) => (props.modus === 'ontdek' ? stap.value >= 4 : stap.value >= i + 2)
const nu = (i: number) => props.modus === 'voordoen' && stap.value === i + 2
const lastig = (g: string) => props.modus === 'ontdek' && stap.value === 3 && waarde(g) >= 10
const lastigBlijf = (g: string) => props.modus === 'ontdek' && stap.value >= 3 && waarde(g) >= 10

const zeg = computed(() => {
  const s = stap.value
  if (props.modus === 'ontdek') {
    return [
      `${props.bits.length} bits achter elkaar. Veel te lang om foutloos over te schrijven.`,
      'Verdeel de bits in groepjes van vier.',
      'Elk groepje is een getal van 0 tot en met 15.',
      'Een groepje van 10 tot en met 15 is een getal van twee cijfers, in het blauw. Dan weet je niet meer waar het ene groepje ophoudt en het volgende begint.',
      'Geef elk getal van 0 tot en met 15 één eigen teken. Na de 9 komen de letters A tot en met F.',
    ][s]
  }
  if (s === 0) return 'Eén byte: acht bits achter elkaar.'
  if (s === 1) return 'Twee groepjes van vier bits.'
  const i = s - 2
  const g = groepen.value[i]
  return `Groepje ${i + 1}: ${termen(g)} is ${waarde(g)}. Dat is het teken ${SYMBOLEN[waarde(g)]}.`
})
</script>

<template>
  <div class="nb">
    <div class="nb-rij" :class="{ 'is-verdeeld': verdeeld }">
      <div
        v-for="(g, i) in groepen"
        :key="i"
        class="nb-groep"
        :class="{ 'is-verdeeld': verdeeld, 'is-even': i % 2 === 0, 'is-nu': nu(i) }"
      >
        <code class="nb-bits">{{ g }}</code>
        <span v-if="modus === 'voordoen'" class="nb-regel" :class="{ 'is-aan': toonWaarde(i) }">{{ termen(g) }}</span>
        <span class="nb-regel nb-dec" :class="{ 'is-aan': toonWaarde(i), 'is-lastig': lastig(g), 'is-lastig-blijf': lastigBlijf(g) }">
          {{ waarde(g) }}
        </span>
        <span class="nb-teken" :class="{ 'is-aan': toonTeken(i) }">{{ SYMBOLEN[waarde(g)] }}</span>
      </div>
    </div>
    <p class="nb-zeg">{{ zeg }}</p>
  </div>
</template>

<style>
.nb { margin-top: 18px; }
.nb-rij { display: flex; align-items: flex-start; }
.nb-groep {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 8px 0;
  margin-right: 0;
  border-radius: var(--r-sm);
  transition: margin-right 0.4s ease, background-color 0.4s ease, box-shadow 0.3s ease, padding 0.4s ease;
}
.nb-groep.is-verdeeld { margin-right: 14px; padding: 8px 10px; }
.nb-rij:not(.is-verdeeld) .nb-regel,
.nb-rij:not(.is-verdeeld) .nb-teken { min-width: 0; padding: 0; }
.nb-groep.is-verdeeld.is-even { background: var(--c-sage); }
.nb-groep.is-nu { box-shadow: 0 0 0 4px var(--c-sunflower); }
.slidev-layout .nb-bits {
  font-family: var(--f-mono);
  font-size: 38px;
  font-weight: 700;
  background: none;
  padding: 0;
  letter-spacing: 0;
  color: var(--c-ink);
}
.nb-regel {
  font-family: var(--f-mono);
  font-size: 26px;
  color: var(--c-moss);
  height: 38px;
  min-width: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease, background-color 0.3s ease;
  border-radius: var(--r-sm);
  padding: 0 8px;
}
.nb-regel.is-aan { opacity: 1; }
.nb-dec { font-weight: 700; color: var(--c-ink); font-size: 30px; }
.nb-dec.is-lastig { background: var(--c-sunflower); }
.nb-teken {
  font-family: var(--f-mono);
  font-size: 44px;
  font-weight: 900;
  height: 60px;
  min-width: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--r-sm);
  background: var(--c-forest);
  color: var(--c-cream);
  opacity: 0;
  transform: translateY(-6px);
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.nb-teken.is-aan { opacity: 1; transform: none; }
.slidev-layout p.nb-zeg { font-size: 26px; font-weight: 700; margin: 22px 0 0; min-height: 2.6em; max-width: none; }
@container dia (max-width: 700px) {
  .nb-rij { flex-wrap: wrap; row-gap: 6px; }
  .nb-groep { gap: 4px; }
  .nb-groep.is-verdeeld { margin-right: 6px; padding: 6px 6px; }
  .slidev-layout .nb-bits { font-size: 24px; }
  .nb-regel { font-size: 18px; min-width: 0; padding: 0; height: 30px; }
  .nb-dec { font-size: 22px; }
  .nb-teken { font-size: 30px; height: 44px; min-width: 44px; }
  .slidev-layout p.nb-zeg { font-size: 22px; }
}
</style>
