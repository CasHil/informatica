<script setup lang="ts">
/**
 * Eén element eruit halen, drie keer: uit een stapel op een lijst (`pop()`), uit een wachtrij
 * op een lijst (`pop(0)`) en uit een wachtrij als keten met een kop en een staart.
 * Eén klik per stap, met een teller voor het aantal stappen. Het beeld hangt alleen af van
 * het kliknummer (4 klikken): terugstappen en springen geeft hetzelfde beeld.
 *
 *   <UitDeRij />      clicks: 4
 *
 * Telregels (B2.1, met eruit halen erbij): een element eruit halen of een knoop bekijken is 1 stap, een element
 * naar een ander vakje zetten is 1 stap, een wijzer aanpassen is 1 stap.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const NAMEN = ['Sam', 'Noor', 'Daan', 'Eva', 'Lars']
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), 4))

/** Rij 1: de stapel, het laatste element gaat eraf. */
const stapel = computed(() => NAMEN.map((w, i) => ({ w, weg: stap.value >= 1 && i === NAMEN.length - 1, slot: i })))
const stapelStappen = computed(() => (stap.value >= 1 ? 1 : 0))

/** Rij 2: de wachtrij op een lijst, het eerste element gaat eruit en de rest schuift op. */
const wachtrij = computed(() => NAMEN.map((w, i) => ({
  w,
  weg: stap.value >= 2 && i === 0,
  slot: stap.value >= 3 && i > 0 ? i - 1 : i,
  wacht: (i - 1) * 120,
})))
const wachtrijStappen = computed(() => (stap.value >= 3 ? 5 : stap.value >= 2 ? 1 : 0))

/** Rij 3: de wachtrij als keten, de kop wijst naar de volgende knoop. */
const keten = computed(() => NAMEN.map((w, i) => ({ w, weg: stap.value >= 4 && i === 0 })))
const kopBij = computed(() => (stap.value >= 4 ? 1 : 0))
const ketenStappen = computed(() => (stap.value >= 4 ? 2 : 0))

const SW = 104
</script>

<template>
  <div class="ur">
    <div class="ur-rij">
      <div class="ur-label">Stapel<br><span>pop()</span></div>
      <div class="ur-baan" :style="{ width: 5 * SW + 'px' }">
        <div
          v-for="e in stapel"
          :key="e.w"
          class="ur-vak"
          :class="{ 'is-weg': e.weg }"
          :style="{ left: e.slot * SW + 'px' }"
        >{{ e.w }}</div>
      </div>
      <div class="ur-teller">stappen <strong>{{ stapelStappen }}</strong></div>
    </div>

    <div class="ur-rij">
      <div class="ur-label">Wachtrij op een lijst<br><span>pop(0)</span></div>
      <div class="ur-baan" :style="{ width: 5 * SW + 'px' }">
        <div
          v-for="e in wachtrij"
          :key="e.w"
          class="ur-vak"
          :class="{ 'is-weg': e.weg }"
          :style="{ left: e.slot * SW + 'px', transitionDelay: (e.weg ? 0 : Math.max(e.wacht, 0)) + 'ms' }"
        >{{ e.w }}</div>
      </div>
      <div class="ur-teller">stappen <strong>{{ wachtrijStappen }}</strong></div>
    </div>

    <div class="ur-rij ur-keten" :class="{ 'is-zicht': stap >= 4 }">
      <div class="ur-label">Wachtrij als keten<br><span>kop en staart</span></div>
      <div class="ur-baan" :style="{ width: 5 * SW + 'px' }">
        <div
          v-for="(e, i) in keten"
          :key="e.w"
          class="ur-vak ur-knoop"
          :class="{ 'is-weg': e.weg }"
          :style="{ left: i * SW + 'px' }"
        >{{ e.w }}<span v-if="i < 4" class="ur-pijl">→</span></div>
        <div class="ur-wijs" :style="{ left: (kopBij * SW) + 'px' }">kop</div>
        <div class="ur-wijs ur-staart" :style="{ left: (4 * SW) + 'px' }">staart</div>
      </div>
      <div class="ur-teller">stappen <strong>{{ ketenStappen }}</strong></div>
    </div>
  </div>
</template>

<style>
.ur { margin-top: 8px; }
.ur-rij {
  display: grid;
  grid-template-columns: 210px 530px 1fr;
  align-items: center;
  height: 92px;
  transition: opacity 0.4s ease;
}
.ur-keten { opacity: 0; }
.ur-keten.is-zicht { opacity: 1; }
.ur-label { font-size: 20px; font-weight: 700; color: var(--c-forest); line-height: 1.2; }
.ur-label span { font-family: var(--f-mono); font-size: 18px; color: var(--c-moss); font-weight: 400; }
.ur-baan { position: relative; height: 54px; }
.ur-vak {
  position: absolute;
  top: 0;
  width: 80px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sage);
  color: var(--c-ink);
  border-radius: var(--r-sm);
  font-size: 20px;
  font-weight: 700;
  transition: left 0.45s cubic-bezier(0.65, 0, 0.35, 1), opacity 0.35s ease, background-color 0.3s ease;
}
.ur-vak.is-weg { opacity: 0.12; background: var(--c-sunflower); }
.ur-pijl {
  position: absolute;
  right: -22px;
  top: 12px;
  font-size: 22px;
  color: var(--c-moss);
}
.ur-wijs {
  position: absolute;
  top: -24px;
  width: 80px;
  text-align: center;
  font-size: 18px;
  font-weight: 700;
  color: var(--c-cream);
  background: var(--c-moss);
  border-radius: 4px;
  height: 22px;
  line-height: 22px;
  transition: left 0.45s cubic-bezier(0.65, 0, 0.35, 1);
}
.ur-staart { background: var(--c-forest); }
.ur-teller { font-size: 20px; color: var(--c-moss); font-weight: 700; padding-left: 12px; white-space: nowrap; }
.ur-teller strong { font-size: 30px; color: var(--c-forest); }
</style>
