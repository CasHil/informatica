<script setup lang="ts">
/**
 * Twee machines die dezelfde opdrachten krijgen. Eén klik voert één opdracht uit.
 * Het beeld hangt alleen af van het kliknummer, dus terugstappen en springen werkt.
 *
 *   <Machines soort="raadsel" />      gesloten dozen A en B: de klas raadt de regel (8 klikken)
 *   <Machines soort="stapel" />       alleen de stapel, open (8 klikken)
 *   <Machines soort="wachtrij" />     alleen de wachtrij, open (8 klikken)
 *   <Machines soort="beide" :vanaf="5" />  allebei open, met hun naam, begint na opdracht 5 (3 klikken)
 *
 * opdrachten: 'in 1' legt een getal erin, 'uit' haalt er één uit. De machine voor een stapel
 * haalt het laatst erin gelegde getal eruit, de wachtrij het eerst erin gelegde.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  soort?: 'raadsel' | 'stapel' | 'wachtrij' | 'beide'
  opdrachten?: string[]
  at?: number
  /** Begin bij deze opdracht (het kliknummer telt erbij op). */
  vanaf?: number
}>(), {
  vanaf: 0,
  soort: 'raadsel',
  opdrachten: () => ['in 1', 'in 2', 'in 3', 'uit', 'in 4', 'uit', 'uit', 'uit'],
  at: 1,
})

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(props.vanaf + Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.opdrachten.length))

interface Staat { inhoud: string[]; eruit: string[]; laatst?: string; nieuw?: boolean }
function simuleer(regel: 'laatste' | 'eerste', tot: number): Staat {
  const inhoud: string[] = []
  const eruit: string[] = []
  let laatst: string | undefined
  let nieuw = false
  for (const o of props.opdrachten.slice(0, tot)) {
    if (o.startsWith('in ')) {
      inhoud.push(o.slice(3))
      laatst = o.slice(3)
      nieuw = true
    }
    else {
      const w = regel === 'laatste' ? inhoud.pop() : inhoud.shift()
      if (w !== undefined) eruit.push(w)
      laatst = w
      nieuw = false
    }
  }
  return { inhoud, eruit, laatst, nieuw }
}
const stapelStaat = computed(() => simuleer('laatste', stap.value))
const wachtrijStaat = computed(() => simuleer('eerste', stap.value))

const eenmaal = computed(() => props.soort === 'stapel' || props.soort === 'wachtrij')
const toonStapel = computed(() => props.soort !== 'wachtrij')
const toonWachtrij = computed(() => props.soort !== 'stapel')
const open = computed(() => props.soort !== 'raadsel')

function chip(o: string) {
  if (props.soort === 'raadsel') return o.startsWith('in ') ? `erin ${o.slice(3)}` : 'eruit'
  if (props.soort === 'stapel') return o.startsWith('in ') ? `erop ${o.slice(3)}` : 'eraf'
  if (props.soort === 'wachtrij') return o.startsWith('in ') ? `erbij ${o.slice(3)}` : 'eruit'
  return o.startsWith('in ') ? `erin ${o.slice(3)}` : 'eruit'
}
</script>

<template>
  <div class="mc">
    <div class="mc-bevel">
      <span
        v-for="(o, i) in opdrachten"
        :key="i"
        class="mc-chip"
        :class="{ 'is-klaar': i < stap - 1, 'is-nu': i === stap - 1, 'is-uit': o === 'uit' }"
      >{{ chip(o) }}</span>
    </div>

    <div class="mc-machines" :class="{ 'is-een': eenmaal }">
      <div v-if="toonStapel" class="mc-machine">
        <div class="mc-naam">{{ soort === 'raadsel' ? 'Machine A' : 'Stapel' }}<span v-if="soort === 'beide'" class="mc-regel">laatste erin, eerste eruit</span></div>
        <div v-if="open" class="mc-stapel">
          <div class="mc-bak">
            <TransitionGroup name="mc-el" tag="div" class="mc-inhoud-stapel">
              <div
                v-for="(w, i) in stapelStaat.inhoud"
                :key="w"
                class="mc-el"
                :class="{ 'is-top': i === stapelStaat.inhoud.length - 1 }"
              >{{ w }}</div>
            </TransitionGroup>
          </div>
        </div>
        <div v-else class="mc-doos"><span>A</span></div>
        <div class="mc-band">
          <span class="mc-eruit-label">eruit:</span>
          <span
            v-for="(w, i) in stapelStaat.eruit"
            :key="i"
            class="mc-uit"
            :class="{ 'is-nu': i === stapelStaat.eruit.length - 1 && opdrachten[stap - 1] === 'uit' }"
          >{{ w }}</span>
        </div>
      </div>

      <div v-if="toonWachtrij" class="mc-machine">
        <div class="mc-naam">{{ soort === 'raadsel' ? 'Machine B' : 'Wachtrij' }}<span v-if="soort === 'beide'" class="mc-regel">eerste erin, eerste eruit</span></div>
        <div v-if="open" class="mc-buis">
          <span class="mc-pijl-uit">eruit ◀</span>
          <TransitionGroup name="mc-el" tag="div" class="mc-inhoud-buis">
            <div
              v-for="(w, i) in wachtrijStaat.inhoud"
              :key="w"
              class="mc-el"
              :class="{ 'is-top': i === 0 }"
            >{{ w }}</div>
          </TransitionGroup>
          <span class="mc-pijl-in">◀ erbij</span>
        </div>
        <div v-else class="mc-doos"><span>B</span></div>
        <div class="mc-band">
          <span class="mc-eruit-label">eruit:</span>
          <span
            v-for="(w, i) in wachtrijStaat.eruit"
            :key="i"
            class="mc-uit"
            :class="{ 'is-nu': i === wachtrijStaat.eruit.length - 1 && opdrachten[stap - 1] === 'uit' }"
          >{{ w }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.mc { margin-top: 4px; }
.mc-bevel { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
.mc-chip {
  font-size: 20px;
  font-weight: 700;
  padding: 4px 12px;
  border-radius: var(--r-sm);
  box-shadow: inset 0 0 0 2px var(--c-sage);
  color: var(--c-moss);
  transition: background-color 0.3s ease, color 0.3s ease;
}
.mc-chip.is-klaar { background: var(--c-sage); color: var(--c-ink); box-shadow: none; }
.mc-chip.is-nu { background: var(--c-sunflower); color: var(--c-ink); box-shadow: none; }
.mc-machines { display: grid; grid-template-columns: 1fr 1fr; column-gap: 40px; }
.mc-machines.is-een { grid-template-columns: 1fr; max-width: 420px; }
.mc-naam { font-size: 24px; font-weight: 700; color: var(--c-forest); margin-bottom: 8px; }
.mc-regel { display: block; font-size: 18px; font-weight: 300; color: var(--c-moss); }
.mc-doos {
  height: 150px;
  width: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm);
  font-size: 64px;
  font-weight: 900;
}
.mc-bak {
  position: relative;
  width: 150px;
  height: 170px;
  border: 5px solid var(--c-forest);
  border-top: 0;
  border-radius: 0 0 var(--r-sm) var(--r-sm);
  box-sizing: border-box;
}
.mc-inhoud-stapel {
  position: absolute;
  left: 8px;
  right: 8px;
  bottom: 6px;
  display: flex;
  flex-direction: column-reverse;
  gap: 5px;
}
.mc-el {
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sage);
  color: var(--c-ink);
  font-size: 24px;
  font-weight: 700;
  border-radius: 6px;
}
.mc-el.is-top { box-shadow: inset 0 0 0 3px var(--c-moss); }
.mc-el-enter-active, .mc-el-leave-active { transition: opacity 0.3s ease; }
.mc-el-enter-from, .mc-el-leave-to { opacity: 0; }
.mc-buis {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 170px;
}
.mc-inhoud-buis {
  display: flex;
  gap: 5px;
  min-width: 200px;
  height: 64px;
  padding: 7px;
  align-items: center;
  border-top: 5px solid var(--c-forest);
  border-bottom: 5px solid var(--c-forest);
  box-sizing: content-box;
}
.mc-inhoud-buis .mc-el { width: 56px; height: 52px; }
.mc-pijl-uit, .mc-pijl-in { font-size: 18px; color: var(--c-moss); font-weight: 700; white-space: nowrap; }
.mc-band { display: flex; align-items: center; gap: 8px; margin-top: 14px; min-height: 48px; }
.mc-eruit-label { font-size: 20px; color: var(--c-moss); font-weight: 700; margin-right: 4px; }
.mc-uit {
  font-size: 26px;
  font-weight: 700;
  width: 46px;
  height: 46px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sage);
  border-radius: var(--r-sm);
}
.mc-uit.is-nu { background: var(--c-sunflower); }
</style>
