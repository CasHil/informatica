<script setup lang="ts">
/**
 * Een bericht beoordelen met geleerde woordscores. Per klik komt de score van het
 * volgende woord erbij, daarna de som, daarna het oordeel (som groter dan 0 is spam)
 * en of dat klopt. Met `scores2` komt er een laatste klik waarop dezelfde berichten
 * opnieuw worden beoordeeld met scores uit meer voorbeelden. Het beeld hangt alleen af
 * van het kliknummer. Zet `clicks:` op aantal woorden + 3 (+ 1 met scores2, dus woorden + 4).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = defineProps<{
  bericht: string
  scores: Record<string, number>
  scores2?: Record<string, number>
  /** Is het bericht echt spam? */
  echt: boolean
}>()

const { $clicks } = useSlideContext()
const stap = computed(() => $clicks.value ?? 0)
const woorden = computed(() => props.bericht.split(' '))
const n = computed(() => woorden.value.length)
const tweede = computed(() => !!props.scores2 && stap.value >= n.value + 4)
const gebruikt = computed(() => (tweede.value && props.scores2) || props.scores)
const toon = (i: number) => tweede.value || stap.value > i
const som = computed(() => woorden.value.reduce((t, w) => t + (gebruikt.value[w] ?? 0), 0))
const toonSom = computed(() => tweede.value || stap.value > n.value)
const toonOordeel = computed(() => tweede.value || stap.value > n.value + 1)
const oordeelSpam = computed(() => som.value > 0)
const toonKlopt = computed(() => tweede.value || stap.value > n.value + 2)
</script>

<template>
  <div class="bo">
    <div class="bo-rij">
      <div v-for="(w, i) in woorden" :key="i" class="bo-woord" :class="{ 'is-open': toon(i) }">
        <span class="bo-w">{{ w }}</span>
        <b class="bo-s" :class="{ 'is-neg': (gebruikt[w] ?? 0) < 0, 'is-pos': (gebruikt[w] ?? 0) > 0 }">{{ toon(i) ? ((gebruikt[w] ?? 0) > 0 ? '+' : '') + (gebruikt[w] ?? 0) : '?' }}</b>
      </div>
    </div>
    <p class="bo-som" :class="{ 'is-open': toonSom }">Som: <b>{{ som }}</b>
      <span class="bo-oordeel" :class="{ 'is-open': toonOordeel, 'is-spam': oordeelSpam }">{{ oordeelSpam ? 'spam' : 'geen spam' }}</span>
      <span class="bo-klopt" :class="{ 'is-open': toonKlopt, 'is-fout': oordeelSpam !== echt }">{{ oordeelSpam === echt ? 'klopt' : 'fout' }}</span>
    </p>
    <p v-if="scores2" class="bo-extra" :class="{ 'is-open': tweede }">Nu met twee voorbeelden meer.</p>
  </div>
</template>

<style>
.bo { margin-top: 26px; }
.bo-rij { display: flex; gap: 14px; flex-wrap: wrap; }
.bo-woord { display: flex; flex-direction: column; align-items: center; gap: 8px; }
.bo-w { font-size: 28px; font-weight: 700; background: var(--c-sage); border-radius: var(--r-sm); padding: 6px 14px; }
.bo-s { font-size: 28px; font-variant-numeric: tabular-nums; color: var(--c-moss); min-width: 40px; text-align: center; transition: color 0.3s ease; }
.bo-s.is-pos { color: var(--c-forest); }
.bo-s.is-neg { color: var(--c-moss); }
.slidev-layout p.bo-som { margin-top: 30px; font-size: 30px; display: flex; align-items: center; gap: 18px; opacity: 0; transition: opacity 0.3s ease; }
.slidev-layout p.bo-som.is-open { opacity: 1; }
.bo-oordeel, .bo-klopt { font-size: 26px; font-weight: 700; padding: 2px 14px; border-radius: var(--r-sm); background: var(--c-sage); opacity: 0; transition: opacity 0.3s ease; }
.bo-oordeel.is-spam { background: var(--c-forest); color: var(--c-cream); }
.bo-oordeel.is-open, .bo-klopt.is-open { opacity: 1; }
.bo-klopt.is-fout { background: var(--c-sunflower); }
.slidev-layout p.bo-extra { margin-top: 10px; font-size: 24px; color: var(--c-moss); opacity: 0; transition: opacity 0.3s ease; }
.slidev-layout p.bo-extra.is-open { opacity: 1; }
</style>
