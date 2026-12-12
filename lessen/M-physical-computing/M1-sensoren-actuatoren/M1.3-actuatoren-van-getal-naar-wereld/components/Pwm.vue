<script setup lang="ts">
/**
 * Pulsbreedtemodulatie (PWM): een lampje dat heel snel aan en uit gaat, lijkt zwakker te branden.
 * De docent kiest de inschakelduur (het deel van de tijd dat het lampje aan is) met de schuif en
 * schakelt tussen "vertraagd" (je ziet het knipperen) en "echt snel" (je ziet alleen de gemiddelde
 * helderheid). Bovenin staat het signaal: een rij pulsen, hoog is aan.
 * Het beeld hangt alleen af van de schuif en de keuze, niet van het kliknummer.
 *
 * <Pwm />
 */
import { computed, onBeforeUnmount, onMounted, ref, inject, type Ref } from 'vue'
// Speed of the explorer on /vis/ pages (always 1 in the deck).
const snelheid = inject<Ref<number>>(Symbol.for('vis-snelheid'), ref(1))

const props = withDefaults(defineProps<{ start?: number }>(), { start: 50 })

const duty = ref(props.start)
const snel = ref(false)
const fase = ref(0)           // 0 tot 1 binnen één periode (alleen in vertraagde stand)
let id: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  id = setInterval(() => { fase.value = (fase.value + (0.05 / 1.6) * snelheid.value) % 1 }, 50)
})
onBeforeUnmount(() => clearInterval(id))

const aan = computed(() => fase.value < duty.value / 100)
const opacity = computed(() => (snel.value ? 0.08 + 0.92 * (duty.value / 100) : aan.value ? 1 : 0.08))

const perioden = 6
const breedte = 540
const hoogte = 70
const pad = computed(() => {
  const p = breedte / perioden
  const hoogDeel = (duty.value / 100) * p
  let d = `M 0 ${hoogte}`
  for (let i = 0; i < perioden; i++) {
    const x = i * p
    if (duty.value > 0) d += ` L ${x} 8 L ${x + hoogDeel} 8 L ${x + hoogDeel} ${hoogte}`
    if (duty.value < 100) d += ` L ${x + p} ${hoogte}`
    else d += ` L ${x + p} 8`
  }
  return d
})
</script>

<template>
  <div class="pw">
    <div class="pw-links">
      <svg :viewBox="`0 0 ${breedte} ${hoogte + 12}`" :width="breedte" :height="hoogte + 12" class="pw-signaal">
        <path :d="pad" fill="none" stroke="var(--c-forest)" stroke-width="5" stroke-linejoin="round" />
      </svg>
      <p class="pw-label">signaal: hoog is aan, laag is uit</p>
      <label class="pw-schuif">
        <span>inschakelduur <b>{{ duty }}%</b></span>
        <input type="range" min="0" max="100" step="5" v-model.number="duty" @click.stop />
      </label>
      <div class="pw-knoppen">
        <button class="les-knop" :class="{ 'is-stil': snel }" @click.stop="snel = false">Vertraagd</button>
        <button class="les-knop" :class="{ 'is-stil': !snel }" @click.stop="snel = true">Echt snel</button>
      </div>
    </div>
    <div class="pw-rechts">
      <div class="pw-lamp" :style="{ opacity }" />
      <p class="pw-uitleg">{{ snel ? `je oog ziet het gemiddelde: ${duty}%` : 'vertraagd: je ziet het knipperen' }}</p>
    </div>
  </div>
</template>

<style>
.pw { display: grid; grid-template-columns: 560px 1fr; gap: 40px; align-items: center; margin-top: 14px; }
.pw-signaal { display: block; }
.slidev-layout p.pw-label { margin: 4px 0 16px; font-size: 18px; color: var(--c-moss); }
.pw-schuif { display: block; font-size: 24px; margin-bottom: 14px; }
.pw-schuif span { display: block; margin-bottom: 4px; }
.pw-schuif input { width: 100%; accent-color: var(--c-forest); }
.pw-knoppen { display: flex; gap: 10px; }
.pw-rechts { text-align: center; }
.pw-lamp {
  width: 190px;
  height: 190px;
  margin: 0 auto;
  border-radius: 50%;
  background: var(--c-sunflower);
  box-shadow: 0 0 0 8px var(--c-forest);
}
.slidev-layout p.pw-uitleg { margin: 18px 0 0; font-size: 22px; font-weight: 700; color: var(--c-forest); }
@container dia (max-width: 700px) {
  .pw { grid-template-columns: minmax(0, 1fr); gap: 20px; }
  .pw-signaal { width: 100%; height: auto; }
  .pw-lamp { width: 140px; height: 140px; }
  .pw-schuif input { min-height: 34px; }
  .pw-knoppen { flex-wrap: wrap; }
  .pw-knoppen .les-knop { padding: 10px 16px; }
}
</style>
