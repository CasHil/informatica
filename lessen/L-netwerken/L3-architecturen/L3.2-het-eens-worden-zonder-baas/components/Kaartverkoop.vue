<script setup lang="ts">
/**
 * Twee klanten (Sam en Noor) willen dezelfde laatste concertkaart. Vijf knopen bewaren elk een kopie
 * van de lijst en zeggen ja tegen de eerste die vraagt. Eén klik is één stap; de drempel (hoeveel ja's
 * je nodig hebt om de kaart te krijgen) gaat omhoog van 1 naar 3. Het beeld hangt alleen af van het
 * kliknummer. Zet `clicks: 6` op de slide.
 *
 *   <Kaartverkoop />
 *
 * Alleen voor deze les: het scenario (Sam vraagt knoop 1 en 2, Noor knoop 4 en 5, knoop 3 is traag) is vast.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Wie = 'vrij' | 'Sam' | 'Noor'
interface Beeld {
  knopen: Wie[]
  vraagt: ('Sam' | 'Noor' | null)[]
  drempel: number | null
  zeg: string
}

const vrij: Wie[] = ['vrij', 'vrij', 'vrij', 'vrij', 'vrij']
const na: Wie[] = ['Sam', 'Sam', 'vrij', 'Noor', 'Noor']
const beelden: Beeld[] = [
  { knopen: vrij, vraagt: [null, null, null, null, null], drempel: null,
    zeg: 'Eén kaart over. Vijf knopen hebben elk een kopie van de lijst: kaart 17 is vrij.' },
  { knopen: vrij, vraagt: ['Sam', 'Sam', null, 'Noor', 'Noor'], drempel: null,
    zeg: 'Sam vraagt knoop 1 en 2 om de kaart. Noor vraagt tegelijk knoop 4 en 5.' },
  { knopen: na, vraagt: ['Sam', 'Sam', null, 'Noor', 'Noor'], drempel: null,
    zeg: 'Elke knoop zegt ja tegen de eerste die vraagt en schrijft zijn naam op. Knoop 3 is traag en hoort nog niets.' },
  { knopen: na, vraagt: ['Sam', 'Sam', null, 'Noor', 'Noor'], drempel: 1,
    zeg: 'Regel: één ja is genoeg. Sam heeft de kaart. Noor ook. Dubbel verkocht.' },
  { knopen: na, vraagt: ['Sam', 'Sam', null, 'Noor', 'Noor'], drempel: 2,
    zeg: 'Regel: twee ja\'s zijn genoeg. Sam heeft er 2, Noor ook. Weer dubbel verkocht.' },
  { knopen: na, vraagt: ['Sam', 'Sam', null, 'Noor', 'Noor'], drempel: 3,
    zeg: 'Regel: drie ja\'s. Niemand heeft er genoeg. De kaart blijft vrij: veilig, maar niemand is blij.' },
  { knopen: ['Sam', 'Sam', 'Sam', 'Noor', 'Noor'], vraagt: ['Sam', 'Sam', 'Sam', 'Noor', 'Noor'], drempel: 3,
    zeg: 'Knoop 3 antwoordt Sam, die hij als eerste hoorde. Sam heeft 3 ja\'s: de kaart is van Sam. Noor heeft er 2.' },
]

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), beelden.length - 1))
const beeld = computed(() => beelden[stap.value])
const ja = (wie: 'Sam' | 'Noor') => beeld.value.knopen.filter(k => k === wie).length
const heeft = (wie: 'Sam' | 'Noor') => beeld.value.drempel !== null && ja(wie) >= beeld.value.drempel
const dubbel = computed(() => heeft('Sam') && heeft('Noor'))
const uitslag = (wie: 'Sam' | 'Noor') => {
  if (beeld.value.drempel === null) return ''
  return heeft(wie) ? 'heeft de kaart' : 'wacht'
}
</script>

<template>
  <div class="kv">
    <div class="kv-kop">
      <div class="kv-klant is-sam">
        <span class="kv-naam">Sam</span>
        <span class="kv-ja">{{ ja('Sam') }} ja</span>
        <span class="kv-uitslag" :class="{ 'is-heeft': heeft('Sam') }">{{ uitslag('Sam') }}</span>
      </div>
      <div class="kv-drempel">
        <span v-if="beeld.drempel !== null">Genoeg: {{ beeld.drempel }} ja</span>
        <span v-else>&nbsp;</span>
      </div>
      <div class="kv-klant is-noor">
        <span class="kv-naam">Noor</span>
        <span class="kv-ja">{{ ja('Noor') }} ja</span>
        <span class="kv-uitslag" :class="{ 'is-heeft': heeft('Noor') }">{{ uitslag('Noor') }}</span>
      </div>
    </div>
    <div class="kv-rij">
      <div v-for="(k, i) in beeld.knopen" :key="i" class="kv-knoop" :class="['is-' + k.toLowerCase()]">
        <span class="kv-vraagt" :class="beeld.vraagt[i] ? 'is-' + (beeld.vraagt[i] as string).toLowerCase() : ''">{{ beeld.vraagt[i] ? beeld.vraagt[i] + ' vraagt' : '' }}</span>
        <span class="kv-nr">Knoop {{ i + 1 }}</span>
        <span class="kv-kaart">kaart 17: {{ k === 'vrij' ? 'vrij' : k }}</span>
      </div>
    </div>
    <p class="kv-alarm" :class="{ 'is-aan': dubbel }">Dubbel verkocht!</p>
    <p class="kv-zeg">{{ beeld.zeg }}</p>
  </div>
</template>

<style>
.kv { margin-top: 4px; width: 100%; }
.kv-kop { display: grid; grid-template-columns: 1fr 1fr 1fr; align-items: center; }
.kv-klant { display: flex; flex-direction: column; gap: 2px; font-size: 22px; }
.kv-klant.is-noor { align-items: flex-end; text-align: right; }
.kv-naam { font-size: 28px; font-weight: 900; color: var(--c-forest); }
.kv-ja { font-weight: 700; color: var(--c-moss); }
.kv-uitslag { min-height: 30px; font-weight: 900; color: var(--c-moss); }
.kv-uitslag.is-heeft { color: var(--c-ink); background: var(--c-sunflower); padding: 0 10px; border-radius: var(--r-sm); width: fit-content; }
.kv-drempel { text-align: center; font-size: 26px; font-weight: 900; color: var(--c-forest); }
.kv-rij { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; margin-top: 10px; }
.kv-knoop { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 8px 4px; border-radius: var(--r-sm); background: var(--c-sage); color: var(--c-forest); transition: background-color 0.3s ease; }
.kv-knoop.is-sam { background: var(--c-forest); color: var(--c-cream); }
.kv-knoop.is-noor { background: var(--c-moss); color: var(--c-cream); }
.kv-nr { font-size: 22px; font-weight: 900; }
.kv-kaart { font-size: 17px; font-weight: 700; }
.kv-vraagt { font-size: 16px; font-weight: 900; min-height: 22px; color: var(--c-moss); }
.kv-vraagt.is-sam, .kv-vraagt.is-noor { color: inherit; }
.kv-alarm { margin: 8px 0 0; font-size: 26px; font-weight: 900; color: var(--c-ink); background: var(--c-sunflower); width: fit-content; padding: 0 14px; border-radius: var(--r-sm); opacity: 0; transition: opacity 0.3s ease; }
.kv-alarm.is-aan { opacity: 1; }
.kv-zeg { font-size: 22px; font-weight: 700; color: var(--c-forest); margin: 8px 0 0; min-height: 60px; line-height: 1.25; }
</style>
