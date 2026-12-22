<script setup lang="ts">
/**
 * Een brief van een gemeente waar bij elke klik één antwoord op een vraag van de burger
 * bijkomt. De vier vragen staan links; ze worden afgevinkt naarmate de brief ze beantwoordt.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const c = computed(() => $clicks.value ?? 0)

const vragen = ['Wie besliste?', 'Welke feiten telden?', 'Hoe zwaar telden ze?', 'Wat kan ik doen?']
const regels = [
  'De keuze voor extra controle is gemaakt door een medewerker, met een score van het systeem als hulp.',
  'Bij uw aanvraag telden mee: 2 verhuizingen in twee jaar, een wisselend inkomen en de wijk Zuid.',
  'Verhuizingen telden voor 20 punten, het inkomen voor 20 en de wijk voor 25: samen 65. Vanaf 50 punten controleren wij.',
  'U kunt nu uitleg en inzage vragen. Bent u het straks niet eens met het besluit op uw aanvraag? Maak dan binnen zes weken bezwaar.',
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
.br-vraag { font-size: 21px; font-weight: 700; color: #5F5D84; border: 2px dashed #5F5D84; border-radius: var(--r-sm); padding: 8px 12px; }
.br-vraag.is-ja { color: var(--c-forest); border: 2px solid var(--c-forest); }
.br-vraag.is-nu { background: var(--c-forest); color: var(--c-cream); }
.br-vink { display: inline-block; width: 28px; }
.br-brief { background: #F3EDDD; border-radius: var(--r-sm); padding: 14px 20px; }
.br-r { font-size: 20px; line-height: 1.3; margin: 0 0 10px; }
.br-nieuw { border-left: 5px solid var(--c-forest); padding-left: 10px; animation: br-in 0.3s ease both; }
@keyframes br-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .br-nieuw { animation: none; } }
</style>
