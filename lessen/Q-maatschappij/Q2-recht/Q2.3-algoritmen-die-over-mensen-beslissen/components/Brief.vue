<script setup lang="ts">
/**
 * Een brief van een gemeente (verzonnen) waar bij elke klik één antwoord op een vraag van de burger
 * bijkomt. De vier vragen staan links; ze worden afgevinkt naarmate de brief ze beantwoordt.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const c = computed(() => $clicks.value ?? 0)

const vragen = ['Wie besliste?', 'Welke feiten telden?', 'Hoe zwaar telden ze?', 'Wat kan ik doen?']
const regels = [
  'Dit besluit is genomen door een medewerker, met een score van het systeem als hulp.',
  'Bij uw aanvraag telden mee: 2 verhuizingen in twee jaar, een wisselend inkomen en de wijk Zuid.',
  'Samen gaf dat 65 punten. Vanaf 50 punten controleren wij.',
  'Bent u het er niet mee eens? Maak binnen zes weken bezwaar. Een medewerker kijkt dan opnieuw.',
]
</script>

<template>
  <div class="br">
    <div class="br-vragen">
      <div v-for="(v, i) in vragen" :key="i" class="br-vraag" :class="{ 'is-ja': c > i, 'is-nu': c === i + 1 }">
        <span class="br-vink">{{ c > i ? '✓' : '○' }}</span>{{ v }}
      </div>
    </div>
    <div class="br-brief">
      <p class="br-r"><b>Betreft:</b> uw aanvraag kamerhuursubsidie</p>
      <p class="br-r">Uw aanvraag is geselecteerd voor extra controle. Reden: risicoscore.</p>
      <p v-for="(r, i) in regels" v-show="c > i" :key="i" class="br-r br-nieuw">{{ r }}</p>
    </div>
  </div>
</template>

<style>
.br { display: grid; grid-template-columns: 260px 1fr; gap: 24px; margin-top: 6px; }
.br-vragen { display: flex; flex-direction: column; gap: 10px; }
.br-vraag { font-size: 21px; font-weight: 700; color: var(--c-sage); border: 2px dashed var(--c-sage); border-radius: var(--r-sm); padding: 8px 12px; }
.br-vraag.is-ja { color: var(--c-forest); border: 2px solid var(--c-forest); }
.br-vraag.is-nu { background: var(--c-forest); color: var(--c-cream); }
.br-vink { display: inline-block; width: 28px; }
.br-brief { background: #EDE5D0; border-radius: var(--r-sm); padding: 14px 20px; }
.br-r { font-size: 20px; line-height: 1.3; margin: 0 0 10px; }
.br-nieuw { border-left: 5px solid var(--c-forest); padding-left: 10px; animation: br-in 0.3s ease both; }
@keyframes br-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .br-nieuw { animation: none; } }
</style>
