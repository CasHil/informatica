<script lang="ts">
import { reactive } from 'vue'
/** Gedeelde stand: de keuze blijft staan als je van slide wisselt. */
export const stand = reactive({ zicht: false, werelden: 1 })

export const NUMMERS = 8
export const LUISTERAARS = 40

/** Vaste reeks willekeurige getallen (mulberry32). */
export function reeks(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Eén wereld: 40 luisteraars kiezen na elkaar uit 8 even goede nummers. */
export function wereld(nr: number, zicht: boolean): number[] {
  const rnd = reeks(nr * 7919 + (zicht ? 99 : 6))
  const telling = new Array(NUMMERS).fill(0)
  for (let l = 0; l < LUISTERAARS; l++) {
    const gewicht = telling.map((n) => 1 + (zicht ? n : 0))
    const totaal = gewicht.reduce((a, b) => a + b, 0)
    let r = rnd() * totaal
    let kies = 0
    while (kies < NUMMERS - 1 && r >= gewicht[kies]) { r -= gewicht[kies]; kies++ }
    telling[kies]++
  }
  return telling
}
</script>

<script setup lang="ts">
/**
 * Acht nummers, even goed. Veertig luisteraars kiezen na elkaar. Zonder te zien wat anderen kiezen
 * is elke keuze gelijk; met zicht op de tellers kiest een luisteraar vaker wat al populair is
 * (de kans is evenredig met 1 plus het aantal keuzes tot nu toe). Dit is een model, geen meting.
 * De docent kiest "zonder zicht" of "met zicht" en zet er steeds een nieuwe wereld bij.
 * Dezelfde wereld geeft altijd hetzelfde beeld (vaste reeks). Geen klikken nodig.
 *
 *   <Hitlijst />
 */
import { computed } from 'vue'

const werelden = computed(() => Array.from({ length: stand.werelden }, (_, i) => wereld(i + 1, stand.zicht)))
const laatste = computed(() => werelden.value[werelden.value.length - 1])
const winnaar = (t: number[]) => t.indexOf(Math.max(...t))
const hoogste = computed(() => Math.max(...laatste.value))
</script>

<template>
  <div class="hl">
    <div class="hl-knoppen">
      <button class="les-knop" :class="{ 'is-stil': stand.zicht }" @click="stand.zicht = false; stand.werelden = 1">Zonder te zien wat anderen kiezen</button>
      <button class="les-knop" :class="{ 'is-stil': !stand.zicht }" @click="stand.zicht = true; stand.werelden = 1">Met zicht op de tellers</button>
      <button class="les-knop is-stil" :disabled="stand.werelden >= 6" @click="stand.werelden++">Nog een wereld</button>
    </div>

    <div class="hl-grafiek">
      <div v-for="(n, i) in laatste" :key="i" class="hl-kol">
        <b>{{ n }}</b>
        <i :class="{ win: i === winnaar(laatste) }" :style="{ height: (n / 24) * 190 + 'px' }" />
        <span>{{ i + 1 }}</span>
      </div>
    </div>

    <div class="hl-rij">
      <div class="hl-groot"><span>{{ hoogste }}</span> van de {{ LUISTERAARS }} voor de winnaar</div>
      <div class="hl-werelden">
        <div v-for="(w, i) in werelden" :key="i" :class="{ nu: i === werelden.length - 1 }">wereld {{ i + 1 }}: nummer {{ winnaar(w) + 1 }} wint ({{ Math.max(...w) }})</div>
      </div>
    </div>
  </div>
</template>

<style>
.hl { display: flex; flex-direction: column; gap: 12px; }
.hl-knoppen { display: flex; gap: 10px; }
.hl-grafiek { display: flex; gap: 14px; align-items: flex-end; height: 240px; border-bottom: 3px solid var(--c-sage); padding: 0 6px; }
.hl-kol { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; width: 100px; height: 240px; }
.hl-kol b { font-size: 20px; font-weight: 900; color: var(--c-forest); margin-bottom: 3px; }
.hl-kol i { display: block; width: 80px; background: var(--c-sage); border-radius: 5px 5px 0 0; transition: height 0.4s ease; }
.hl-kol i.win { background: var(--c-sunflower); }
.hl-kol span { position: absolute; bottom: -30px; font-size: 18px; font-weight: 700; color: var(--c-moss); }
.hl-rij { display: flex; justify-content: space-between; align-items: flex-start; margin-top: 30px; gap: 20px; }
.hl-groot { font-size: 22px; line-height: 1.15; }
.hl-groot span { font-size: 46px; font-weight: 900; color: var(--c-forest); margin-right: 8px; }
.hl-werelden { font-size: 17px; line-height: 1.35; color: var(--c-moss); }
.hl-werelden .nu { font-weight: 900; color: var(--c-forest); }
@media (prefers-reduced-motion: reduce) { .hl-kol i { transition: none; } }
@container dia (max-width: 700px) {
.hl-knoppen { flex-wrap: wrap; }
.hl-knoppen .les-knop { min-height: 36px; }
.hl-grafiek { gap: 4px; padding: 0 2px; }
.hl-kol { width: 50px; }
.hl-kol i { width: 40px; }
.hl-rij { flex-direction: column; gap: 12px; }
}
</style>
