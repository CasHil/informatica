<script setup lang="ts">
/**
 * Een poort zegt welk programma op een computer het stuk krijgt. De server (rechts) heeft drie
 * programma's, elk achter een eigen poort. Klik 1: een pakketje naar poort 80 (webprogramma).
 * Klik 2: een pakketje naar poort 25 (mailprogramma). Klik 3: het antwoord gaat terug naar poort 50312
 * (de browser van Sam). Het beeld hangt alleen af van het kliknummer. Zet `clicks: 3` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(3, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const regel = [
  'Welk programma krijgt welk stuk?',
  'Een pakketje voor poort 80: het webprogramma.',
  'Een pakketje voor poort 25: het mailprogramma.',
  'Het antwoord gaat naar poort 50312: de browser van Sam.',
]
</script>

<template>
  <div class="pt">
    <div class="pt-kolommen">
      <div class="pt-doos">
        <div class="pt-kop">Laptop van Sam<small>192.0.2.10</small></div>
        <div class="pt-prog" :class="{ 'is-aan': stap === 3 }"><b>Browser</b><span>poort 50312</span></div>
        <div class="pt-prog pt-stil"><b>Muziekapp</b><span>poort 50400</span></div>
      </div>
      <div class="pt-doos">
        <div class="pt-kop">Server<small>198.51.100.7</small></div>
        <div class="pt-prog" :class="{ 'is-aan': stap === 1 }"><b>Webprogramma</b><span>poort 80</span></div>
        <div class="pt-prog" :class="{ 'is-aan': stap === 2 }"><b>Mailprogramma</b><span>poort 25</span></div>
        <div class="pt-prog pt-stil"><b>Naamprogramma</b><span>poort 53</span></div>
      </div>
    </div>
    <p class="pt-regel">{{ regel[stap] }}</p>
  </div>
</template>

<style>
.pt { margin-top: 10px; }
.pt-kolommen { display: flex; gap: 60px; align-items: flex-start; }
.pt-doos { flex: 1; display: flex; flex-direction: column; gap: 8px; padding: 14px; border-radius: var(--r-sm); box-shadow: inset 0 0 0 3px var(--c-sage); }
.pt-kop { font-size: 24px; font-weight: 900; color: var(--c-forest); display: flex; justify-content: space-between; align-items: baseline; }
.pt-kop small { font-family: var(--f-mono); font-size: 18px; font-weight: 400; color: var(--c-moss); }
.pt-prog {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 48px;
  padding: 0 14px;
  border-radius: var(--r-sm);
  background: var(--c-sage);
  font-size: 22px;
  transition: background-color 0.3s ease;
}
.pt-prog span { font-family: var(--f-mono); font-size: 20px; font-weight: 700; }
.pt-prog.is-aan { background: var(--c-sunflower); }
.slidev-layout .pt-regel { margin-top: 18px; font-size: 26px; font-weight: 700; min-height: 36px; }
@container dia (max-width: 700px) {
  .pt-kolommen { flex-direction: column; gap: 16px; align-items: stretch; }
  .pt-doos { flex: none; }
  .slidev-layout .pt-regel { font-size: 24px; }
}
</style>
