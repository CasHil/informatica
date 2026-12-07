<script setup lang="ts">
/**
 * Een bericht controleren tegen de regels van een protocol, één regel per klik.
 * Boven staan de woorden van het bericht als vakjes. Elke klik toont de volgende controle:
 * de vraag, de woorden waar het om gaat (die lichten op) en of het klopt. Na de laatste controle
 * volgt het antwoord van de server. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks:` op de slide gelijk aan het aantal controles plus één.
 *
 *   <Controleren :woorden="['BESTEL', 'drie', 'spek']"
 *     :stappen="[{ vraag: 'Een bekende opdracht?', vakjes: [0], ok: true }]" uit="FOUT aantal" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Stap = { vraag: string; vakjes: number[]; ok: boolean; uitleg?: string }

const props = withDefaults(defineProps<{
  woorden: string[]
  stappen: Stap[]
  uit: string
  at?: number
}>(), { at: 1 })

const { $clicks } = useSlideContext()
const n = computed(() => Math.min(props.stappen.length + 1, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const nu = computed(() => (n.value >= 1 && n.value <= props.stappen.length ? n.value - 1 : -1))

function stand(v: number): string {
  if (nu.value >= 0 && props.stappen[nu.value].vakjes.includes(v)) return props.stappen[nu.value].ok ? 'is-nu' : 'is-fout'
  for (let i = 0; i < Math.min(n.value, props.stappen.length); i++) {
    if (props.stappen[i].vakjes.includes(v)) return props.stappen[i].ok ? 'is-goed' : 'is-fout'
  }
  return ''
}
</script>

<template>
  <div class="cr">
    <div class="cr-woorden">
      <span v-for="(w, v) in woorden" :key="v" class="cr-vak" :class="stand(v)">{{ w }}</span>
    </div>
    <div class="cr-rijen">
      <div v-for="(s, i) in stappen" :key="i" class="cr-rij" :class="{ 'is-open': n > i, 'is-nu': n === i + 1, 'is-slecht': !s.ok }">
        <span class="cr-teken">{{ s.ok ? 'ja' : 'nee' }}</span>
        <span class="cr-vraag">{{ s.vraag }}</span>
      </div>
      <div class="cr-uit" :class="{ 'is-open': n > stappen.length }">
        Server: <b>{{ uit }}</b>
      </div>
    </div>
  </div>
</template>

<style>
.cr { margin-top: 16px; }
.cr-woorden { display: flex; gap: 14px; margin-bottom: 26px; }
.cr-vak {
  font-family: var(--f-mono);
  font-size: 34px;
  font-weight: 700;
  padding: 8px 20px;
  border-radius: var(--r-sm);
  background: var(--c-sage);
  box-shadow: inset 0 0 0 3px transparent;
  transition: background-color 0.3s ease, box-shadow 0.3s ease;
}
.cr-vak.is-nu { background: var(--c-sunflower); }
.cr-vak.is-goed { background: var(--c-sage); box-shadow: inset 0 0 0 3px var(--c-forest); }
.cr-vak.is-fout { background: var(--c-sunflower); box-shadow: inset 0 0 0 3px var(--c-ink); }
.cr-rijen { display: flex; flex-direction: column; gap: 12px; }
.cr-rij {
  display: grid;
  grid-template-columns: 70px 1fr;
  align-items: center;
  font-size: 26px;
  opacity: 0;
  transition: opacity 0.3s ease;
}
.cr-rij.is-open { opacity: 1; }
.cr-teken {
  font-weight: 900;
  font-size: 22px;
  text-align: center;
  padding: 2px 0;
  border-radius: var(--r-sm);
  color: var(--c-cream);
  background: var(--c-forest);
  width: 56px;
}
.cr-rij.is-slecht .cr-teken { background: var(--c-ink); }
.cr-rij.is-nu .cr-vraag { font-weight: 700; }
.cr-uit {
  margin-top: 8px;
  font-size: 30px;
  opacity: 0;
  transition: opacity 0.3s ease;
}
.cr-uit b { font-family: var(--f-mono); background: var(--c-sunflower); padding: 2px 14px; border-radius: var(--r-sm); }
.cr-uit.is-open { opacity: 1; }
</style>
