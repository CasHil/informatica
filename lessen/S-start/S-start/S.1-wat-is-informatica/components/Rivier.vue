<script setup lang="ts">
/**
 * Ontdekopdracht: wolf, geit en kool. De docent bedient de slide, de klas zegt
 * wat er in de boot moet. Tik op de wolf, de geit of de kool aan de kant van de
 * boot om hem in te laden, daarna "Vaar over". Na elke overtocht kijkt het
 * onderdeel of er iets wordt opgegeten. De teller telt de overtochten.
 * Hangt niet aan het kliknummer: bedien de slide in het venster dat de klas ziet.
 */
import { computed, onBeforeUnmount, ref, inject, type Ref } from 'vue'
// Speed of the explorer on /vis/ pages (always 1 in the deck).
const snelheid = inject<Ref<number>>(Symbol.for('vis-snelheid'), ref(1))

type Ding = 'wolf' | 'geit' | 'kool'
interface Stand { links: Ding[]; boerLinks: boolean }

const alles: Ding[] = ['wolf', 'geit', 'kool']
const links = ref<Ding[]>([...alles])
const boerLinks = ref(true)
const inBoot = ref<Ding | null>(null)
const vaart = ref(false)
const terug = ref<Stand[]>([])
let timer: ReturnType<typeof setTimeout> | undefined

const rechts = computed(() => alles.filter(d => !links.value.includes(d)))
/** Wat er op een oever te zien is: wie in de boot zit, staat niet meer op de kant. */
function opOever(kantLinks: boolean) {
  const lijst = kantLinks ? links.value : rechts.value
  return lijst.filter(d => d !== inBoot.value)
}
/** De kant waar de boer niet is: daar kan iets worden opgegeten. */
const gevaar = computed(() => {
  if (vaart.value) return ''
  const alleen = boerLinks.value ? rechts.value : links.value
  if (alleen.includes('wolf') && alleen.includes('geit')) return 'De wolf eet de geit op.'
  if (alleen.includes('geit') && alleen.includes('kool')) return 'De geit eet de kool op.'
  return ''
})
const klaar = computed(() => !vaart.value && links.value.length === 0 && !boerLinks.value)
const vast = computed(() => vaart.value || gevaar.value !== '' || klaar.value)

function kies(d: Ding, kantLinks: boolean) {
  if (vast.value || kantLinks !== boerLinks.value) return
  inBoot.value = d
}
function uitBoot() {
  if (!vaart.value) inBoot.value = null
}
function vaarOver() {
  if (vast.value) return
  terug.value = [...terug.value, { links: [...links.value], boerLinks: boerLinks.value }]
  const mee = inBoot.value
  if (mee) {
    links.value = boerLinks.value
      ? links.value.filter(d => d !== mee)
      : alles.filter(d => links.value.includes(d) || d === mee)
  }
  boerLinks.value = !boerLinks.value
  vaart.value = true
  timer = setTimeout(() => {
    inBoot.value = null
    vaart.value = false
  }, 900 / snelheid.value)
}
function stapTerug() {
  clearTimeout(timer)
  const vorige = terug.value[terug.value.length - 1]
  if (!vorige) return
  terug.value = terug.value.slice(0, -1)
  links.value = vorige.links
  boerLinks.value = vorige.boerLinks
  inBoot.value = null
  vaart.value = false
}
function opnieuw() {
  clearTimeout(timer)
  links.value = [...alles]
  boerLinks.value = true
  inBoot.value = null
  vaart.value = false
  terug.value = []
}
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="rivier">
    <div class="rivier-kop">
      <span class="rivier-teller"><strong>{{ terug.length }}</strong> {{ terug.length === 1 ? 'overtocht' : 'overtochten' }}</span>
      <span v-if="gevaar" class="rivier-melding">{{ gevaar }}</span>
      <span v-else-if="klaar" class="rivier-melding">Iedereen is over.</span>
    </div>
    <div class="rivier-beeld">
      <div v-for="kant in [true, false]" :key="String(kant)" class="rivier-oever" :class="kant ? 'is-links' : 'is-rechts'">
        <button
          v-for="d in opOever(kant)"
          :key="d"
          class="rivier-ding"
          :disabled="vast || kant !== boerLinks"
          @click.stop="kies(d, kant)"
        >
          {{ d }}
        </button>
      </div>
      <div class="rivier-water">
        <div class="rivier-boot" :class="{ 'is-rechts': !boerLinks }">
          <span class="rivier-ding is-boer">boer</span>
          <button v-if="inBoot" class="rivier-ding" :disabled="vaart" @click.stop="uitBoot">{{ inBoot }}</button>
          <span v-else class="rivier-plek" />
        </div>
      </div>
    </div>
    <div class="rivier-knoppen">
      <button class="les-knop" :disabled="vast" @click.stop="vaarOver">Vaar over</button>
      <button class="les-knop is-stil" :disabled="terug.length === 0" @click.stop="stapTerug">Stap terug</button>
      <button class="les-knop is-stil" @click.stop="opnieuw">Opnieuw</button>
    </div>
  </div>
</template>

<style>
.rivier { margin-top: 0; }
.rivier-kop {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: var(--t-body);
  min-height: 52px;
  margin-bottom: 8px;
}
.rivier-teller strong {
  font-weight: 900;
  font-size: 42px;
  color: var(--c-forest);
  font-variant-numeric: tabular-nums;
}
.rivier-melding {
  background: var(--c-sunflower);
  color: var(--c-ink);
  font-weight: 700;
  border-radius: var(--r-sm);
  padding: 2px 12px;
}
.rivier-beeld {
  display: grid;
  grid-template-columns: 170px 1fr 170px;
  grid-template-areas: 'links water rechts';
  height: 222px;
}
.rivier-oever {
  background: var(--c-sage);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 12px;
}
.rivier-oever.is-links { grid-area: links; border-radius: var(--r-sm) 0 0 var(--r-sm); }
.rivier-oever.is-rechts { grid-area: rechts; border-radius: 0 var(--r-sm) var(--r-sm) 0; }
.rivier-water {
  grid-area: water;
  background: var(--c-forest);
  position: relative;
}
.rivier-boot {
  position: absolute;
  top: 50%;
  left: 14px;
  transform: translateY(-50%);
  display: flex;
  gap: 10px;
  padding: 14px;
  background: var(--c-moss);
  border-radius: 8px 8px 40px 40px;
  transition: left 0.9s cubic-bezier(0.65, 0, 0.35, 1);
}
.rivier-boot.is-rechts { left: calc(100% - 14px - 272px); }
.rivier-ding,
.rivier-plek {
  width: 117px;
  height: 50px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--r-sm);
}
.rivier-ding {
  font-family: var(--f-sans);
  font-size: 24px;
  font-weight: 700;
  color: var(--c-ink);
  background: var(--c-cream);
  border: 0;
  cursor: pointer;
}
.rivier-ding:disabled { cursor: default; color: var(--c-ink); }
.rivier-ding.is-boer { background: var(--c-sunflower); cursor: default; }
.rivier-plek { box-shadow: inset 0 0 0 2px var(--c-sage); opacity: 0.6; }
.rivier-knoppen {
  display: flex;
  gap: 10px;
  margin-top: 18px;
}
@container dia (max-width: 700px) {
  .rivier-beeld { grid-template-columns: 100px 1fr 100px; }
  .rivier-boot { left: 8px; gap: 8px; padding: 10px; }
  .rivier-boot.is-rechts { left: calc(100% - 8px - 188px); }
  .rivier-ding, .rivier-plek { width: 80px; }
  .rivier-knoppen { flex-wrap: wrap; }
}
</style>
