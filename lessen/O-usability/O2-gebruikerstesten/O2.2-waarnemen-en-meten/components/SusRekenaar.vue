<script setup lang="ts">
/**
 * De SUS-score van één tester, stap voor stap. Het beeld hangt alleen af van het kliknummer:
 *   0 de tien stellingen met de antwoorden (1 tot en met 5),
 *   1 punten van de oneven stellingen (antwoord min 1),
 *   2 punten van de even stellingen (5 min antwoord),
 *   3 het totaal, 4 maal 2,5: de score.
 * Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, Math.max(0, $clicks.value ?? 0)))

const stellingen = [
  'Ik zou deze app vaak willen gebruiken',
  'Ik vond de app onnodig ingewikkeld',
  'Ik vond de app makkelijk te gebruiken',
  'Ik had hulp nodig om de app te gebruiken',
  'De onderdelen passen goed bij elkaar',
  'Ik vond de app tegenstrijdig',
  'De meeste mensen leren dit snel',
  'Ik vond de app lastig in gebruik',
  'Ik voelde me zelfverzekerd bij het gebruik',
  'Ik moest veel leren voordat ik kon beginnen',
]
const antwoorden = [4, 2, 5, 1, 4, 3, 3, 3, 4, 2]
const punten = antwoorden.map((a, i) => (i % 2 === 0 ? a - 1 : 5 - a))
const toon = (i: number) => (i % 2 === 0 ? stap.value >= 1 : stap.value >= 2)
const totaal = punten.reduce((s, p) => s + p, 0)
const score = totaal * 2.5
const nl = (x: number) => String(x).replace('.', ',')
</script>

<template>
  <div class="su">
    <div class="su-rij su-kop"><span>#</span><span>Stelling</span><span>Antwoord</span><span>Punten</span></div>
    <div v-for="(s, i) in stellingen" :key="i" class="su-rij" :class="{ 'is-even': i % 2 === 1 }">
      <span>{{ i + 1 }}</span>
      <span>{{ s }}</span>
      <span class="su-ant">{{ antwoorden[i] }}</span>
      <b class="su-pt" :class="{ 'is-open': toon(i) }">{{ punten[i] }}</b>
    </div>
    <div class="su-uit">
      <span :class="{ 'is-open': stap >= 3 }">Totaal {{ totaal }}</span>
      <span :class="{ 'is-open': stap >= 4 }">maal 2,5 = <b>{{ nl(score) }}</b></span>
    </div>
  </div>
</template>

<style>
.su { margin-top: 0; width: 880px; }
.su-rij { display: grid; grid-template-columns: 36px 1fr 100px 90px; gap: 10px; font-size: 19px; line-height: 1.15; padding: 3px 0; border-bottom: 1px solid var(--c-sage); }
.su-kop { font-weight: 700; color: var(--c-forest); border-bottom: 2px solid var(--c-forest); }
.su-ant { text-align: center; font-weight: 700; }
.su-pt { opacity: 0; color: var(--c-forest); text-align: center; transition: opacity 0.3s; }
.su-pt.is-open { opacity: 1; }
.su-rij.is-even > span:nth-child(2) { font-style: italic; }
.su-uit { display: flex; gap: 40px; font-size: 28px; font-weight: 700; color: var(--c-forest); margin-top: 8px; min-height: 40px; }
.su-uit span { opacity: 0; transition: opacity 0.3s; }
.su-uit span.is-open { opacity: 1; }
.su-uit b { font-size: 36px; }
@container dia (max-width: 700px) {
  .su { width: 100%; }
  .su-rij { grid-template-columns: 28px minmax(0, 1fr) 70px 60px; gap: 6px; font-size: 18px; }
  .su-uit { gap: 16px; flex-wrap: wrap; font-size: 24px; }
  .su-uit b { font-size: 30px; }
}
</style>
