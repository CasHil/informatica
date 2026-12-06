<script setup lang="ts">
/**
 * Aftelklok voor een werkfase. Start pas als de docent klikt.
 * <Timer :minuten="5" />
 */
import { computed, onBeforeUnmount, ref } from 'vue'

const props = withDefaults(defineProps<{ minuten?: number }>(), { minuten: 5 })

const rest = ref(props.minuten * 60)
const loopt = ref(false)
let id: ReturnType<typeof setInterval> | undefined

function wissel() {
  if (loopt.value) {
    clearInterval(id)
    loopt.value = false
    return
  }
  if (rest.value === 0) rest.value = props.minuten * 60
  loopt.value = true
  id = setInterval(() => {
    rest.value = Math.max(0, rest.value - 1)
    if (rest.value === 0) {
      clearInterval(id)
      loopt.value = false
    }
  }, 1000)
}
function terug() {
  clearInterval(id)
  loopt.value = false
  rest.value = props.minuten * 60
}
onBeforeUnmount(() => clearInterval(id))

const tekst = computed(() => {
  const m = Math.floor(rest.value / 60)
  const s = String(rest.value % 60).padStart(2, '0')
  return `${m}:${s}`
})
</script>

<template>
  <div class="timer" :class="{ 'is-op': rest === 0 }">
    <span class="timer-tijd">{{ tekst }}</span>
    <button class="les-knop" @click.stop="wissel">{{ loopt ? 'Pauze' : 'Start' }}</button>
    <button class="les-knop is-stil" @click.stop="terug">Opnieuw</button>
  </div>
</template>

<style>
.timer {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 24px;
}
.timer-tijd {
  font-size: 64px;
  font-weight: 900;
  line-height: 1;
  color: var(--c-forest);
  font-variant-numeric: tabular-nums;
  min-width: 3.2ch;
}
.timer.is-op .timer-tijd {
  background: var(--c-sunflower);
  border-radius: var(--r-sm);
  padding: 0 0.1em;
}
</style>
