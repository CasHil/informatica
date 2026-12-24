<script setup lang="ts">
/**
 * Een bericht (mail, chat of telefoongesprek) met aanwijsbare stukjes.
 * De docent klikt, of een leerling tikt op een stukje, en dan verschijnt de uitleg.
 *
 *   modus="oordeel": klik 1 toont "echt" of "nep" en alle aanwijzingen tegelijk
 *                    (zonder de namen van de hefbomen). Zet `clicks: 1`.
 *   modus="stap":    elke klik toont de volgende aanwijzing; `namen` zet de naam van de
 *                    hefboom erbij. Zet `clicks:` op het aantal aanwijzingen
 *                    (zie `aantal` onderaan: bericht 1 heeft er 5).
 *
 * Het beeld hangt alleen af van het kliknummer, plus wat iemand zelf aantikt.
 * Terugstappen en direct naar de slide springen werkt dus. De berichten staan in
 * berichten.ts (adressen op example.nl).
 */
import { computed, ref } from 'vue'
import { useSlideContext } from '@slidev/client'
import { berichten } from './berichten'
import { vind } from '../../../../../addon/gedeeld/vind'

const props = withDefaults(defineProps<{
  nr: number
  modus?: 'oordeel' | 'stap'
  namen?: boolean
  at?: number
}>(), { modus: 'oordeel', namen: false, at: 1 })

const { $clicks } = useSlideContext()
const bericht = computed(() => vind(berichten, b => b.nr === props.nr))

// Elk stukje met een hint krijgt een volgnummer, in leesvolgorde.
const regels = computed(() => {
  let i = 0
  const nummer = (d: { hint?: string }) => (d.hint ? i++ : -1)
  const kop = bericht.value.kop ? { ...bericht.value.kop, i: nummer(bericht.value.kop) } : null
  const uit = bericht.value.regels.map(r => ({
    label: r.label,
    delen: r.delen.map(d => ({ ...d, i: nummer(d) })),
  }))
  return { kop, regels: uit }
})
const aanwijzingen = computed(() => {
  const lijst: { i: number; hint: string; hefboom?: string }[] = []
  const r = regels.value
  if (r.kop && r.kop.i >= 0) lijst.push({ i: r.kop.i, hint: r.kop.hint!, hefboom: r.kop.hefboom })
  for (const regel of r.regels) {
    for (const d of regel.delen) if (d.i >= 0) lijst.push({ i: d.i, hint: d.hint!, hefboom: d.hefboom })
  }
  return lijst.toSorted((a, b) => a.i - b.i)
})
const aantal = computed(() => aanwijzingen.value.length)

const zelf = ref<Set<number>>(new Set())
const klikken = computed(() => $clicks.value ?? 0)
const stap = computed(() => Math.max(0, klikken.value - props.at + 1))
const oordeelZichtbaar = computed(() => props.modus === 'oordeel' && stap.value >= 1)

function open(i: number) {
  if (i < 0) return false
  if (zelf.value.has(i)) return true
  return props.modus === 'oordeel' ? stap.value >= 1 : i < stap.value
}
function wissel(i: number) {
  if (i < 0) return
  const nieuw = new Set(zelf.value)
  if (nieuw.has(i)) nieuw.delete(i)
  else nieuw.add(i)
  zelf.value = nieuw
}
const zichtbaar = computed(() => aanwijzingen.value.filter(a => open(a.i)))
const soortNaam = { email: 'E-mail', chat: 'Chat', telefoon: 'Telefoongesprek' }
</script>

<template>
  <div class="bk">
    <div class="bk-links">
      <p class="bk-context">{{ soortNaam[bericht.soort] }}. {{ bericht.context }}</p>
      <div class="bk-kaart" :class="`is-${bericht.soort}`">
        <div v-if="oordeelZichtbaar" class="bk-oordeel" :class="bericht.echt ? 'is-echt' : 'is-nep'">
          {{ bericht.echt ? 'Echt' : 'Nep' }}
        </div>
        <div v-if="regels.kop" class="bk-kop">
          <span
            class="bk-deel"
            :class="{ 'is-klik': regels.kop.i >= 0, 'is-open': open(regels.kop.i), 'is-hefboom': !!regels.kop.hefboom }"
            @click.stop="wissel(regels.kop.i)"
          >{{ regels.kop.t }}</span>
        </div>
        <div
          v-for="(r, ri) in regels.regels"
          :key="ri"
          class="bk-regel"
          :class="{ 'heeft-label': !!r.label }"
        >
          <span v-if="r.label" class="bk-label">{{ r.label }}</span>
          <span class="bk-tekst">
            <span
              v-for="(d, di) in r.delen"
              :key="di"
              class="bk-deel"
              :class="{ 'is-klik': d.i >= 0, 'is-open': open(d.i), 'is-hefboom': !!d.hefboom }"
              @click.stop="wissel(d.i)"
            >{{ d.t }}</span>
          </span>
        </div>
      </div>
    </div>
    <ul class="bk-uitleg">
      <li v-for="a in zichtbaar" :key="a.i">
        <span v-if="namen && a.hefboom" class="bk-chip">{{ a.hefboom }}</span>
        {{ a.hint }}
      </li>
    </ul>
  </div>
</template>

<style>
.bk {
  display: grid;
  grid-template-columns: 500px 1fr;
  gap: 28px;
  align-items: start;
  margin-top: 6px;
}
.slidev-layout p.bk-context {
  font-size: var(--t-caption);
  color: var(--c-moss);
  margin: 0 0 28px;
}
.bk-kaart {
  position: relative;
  border: 2px solid var(--c-sage);
  border-radius: 10px;
  padding: 14px 18px;
  font-size: 20px;
  line-height: 1.3;
  background: var(--c-cream);
}
.bk-kaart.is-telefoon { border-left: 8px solid var(--c-moss); }
.bk-kop {
  font-weight: 700;
  color: var(--c-forest);
  padding-bottom: 8px;
  margin-bottom: 8px;
  border-bottom: 1px solid var(--c-sage);
}
.bk-regel { margin: 6px 0; }
.bk-regel.heeft-label { display: grid; grid-template-columns: 110px 1fr; gap: 8px; font-size: 18px; word-break: break-word; }
.bk-label { color: var(--c-moss); font-weight: 700; }
.is-chat .bk-regel,
.is-telefoon .bk-regel {
  background: #F3EDDD;
  border-radius: 12px;
  padding: 8px 12px;
  margin: 8px 40px 8px 0;
}
.bk-deel { border-radius: 4px; transition: background 0.2s; }
.bk-deel.is-klik { cursor: pointer; }
.bk-deel.is-open { background: var(--c-sage); padding: 0 3px; }
.bk-deel.is-open.is-hefboom { background: var(--c-sunflower); color: var(--c-ink); }
.bk-oordeel {
  position: absolute;
  top: -20px;
  right: 16px;
  font-weight: 900;
  font-size: 24px;
  padding: 2px 16px;
  border-radius: var(--r-sm);
  color: var(--c-cream);
  transform: rotate(-3deg);
}
.bk-oordeel.is-nep { background: var(--c-forest); }
.bk-oordeel.is-echt { background: var(--c-moss); }
.bk-uitleg { list-style: none; padding: 0; margin: 34px 0 0; }
.slidev-layout .bk-uitleg li {
  font-size: 18px;
  line-height: 1.3;
  margin: 0 0 10px;
  padding: 0 0 0 12px;
  border-left: 4px solid var(--c-sage);
}
.slidev-layout .bk-uitleg li::before { display: none; }
.bk-chip {
  display: inline-block;
  background: var(--c-sunflower);
  color: var(--c-ink);
  font-weight: 700;
  border-radius: 4px;
  padding: 0 6px;
  margin-right: 4px;
}
@container dia (max-width: 700px) {
  .bk { grid-template-columns: 1fr; gap: 14px; }
  .bk-regel.heeft-label { grid-template-columns: 84px 1fr; }
  .bk-uitleg { margin-top: 8px; }
}
</style>
