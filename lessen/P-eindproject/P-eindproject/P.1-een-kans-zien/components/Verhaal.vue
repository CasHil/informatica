<script setup lang="ts">
/**
 * Twee interviewvragen aan dezelfde gebruiker (Noor, trainer van een jeugdteam).
 * Links: de vraag naar een wens, met een antwoord dat een oplossing is.
 * Rechts: de vraag naar een verhaal, met een antwoord vol feiten.
 * Onderaan: het probleem dat uit het verhaal komt.
 * Het beeld hangt alleen af van het kliknummer, dus vooruit, terug en springen kloppen.
 *
 *   <Verhaal />        zet `clicks: 7` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))
</script>

<template>
  <div class="vh">
    <div class="vh-kolom">
      <div class="vh-kop">Vraag naar een wens</div>
      <div class="vh-vraag" :class="{ 'is-aan': stap >= 1 }">Wat moet de app kunnen?</div>
      <div class="vh-antw" :class="{ 'is-aan': stap >= 2 }">
        Een rooster. En een chat.
        <span class="vh-merk">Een oplossing. Het rooster en de chat bestaan al.</span>
      </div>
    </div>
    <div class="vh-kolom">
      <div class="vh-kop">Vraag naar een verhaal</div>
      <div class="vh-vraag" :class="{ 'is-aan': stap >= 3 }">Vertel over de laatste keer dat een training uitviel.</div>
      <div class="vh-antw is-lang" :class="{ 'is-aan': stap >= 4 }">
        <div class="vh-regel" :class="{ 'is-aan': stap >= 4 }">Het regende. Om half vijf appte ik de groep.</div>
        <div class="vh-regel" :class="{ 'is-aan': stap >= 5 }">Om zes uur hadden <b>9</b> van de <b>14</b> ouders gereageerd.</div>
        <div class="vh-regel" :class="{ 'is-aan': stap >= 6 }"><b>3</b> kinderen stonden toch op het veld. Ik belde <b>5</b> ouders.</div>
      </div>
    </div>
    <div class="vh-slot" :class="{ 'is-aan': stap >= 7 }">
      Het echte probleem: Noor weet te laat wie er komt.
    </div>
  </div>
</template>

<style>
.vh {
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 32px;
  row-gap: 0;
  margin-top: 6px;
}
.vh-kolom { display: flex; flex-direction: column; gap: 12px; }
.vh-kop { font-size: 18px; font-weight: 900; color: var(--c-moss); }
.vh-vraag, .vh-antw {
  border-radius: var(--r-sm);
  padding: 12px 16px;
  font-size: 22px;
  line-height: 1.3;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.35s ease, transform 0.35s ease;
}
.vh-vraag { background: var(--c-forest); color: var(--c-cream); font-weight: 700; }
.vh-antw { background: var(--c-sage); color: var(--c-ink); min-height: 40px; }
.vh-vraag.is-aan, .vh-antw.is-aan { opacity: 1; transform: none; }
.vh-merk {
  display: block;
  margin-top: 8px;
  font-size: 18px;
  font-weight: 700;
  color: var(--c-forest);
}
.vh-regel {
  opacity: 0;
  transition: opacity 0.35s ease;
  margin-bottom: 6px;
}
.vh-regel:last-child { margin-bottom: 0; }
.vh-regel.is-aan { opacity: 1; }
.vh-regel b {
  background: var(--c-sunflower);
  border-radius: 4px;
  padding: 0 0.2em;
}
.vh-slot {
  grid-column: 1 / span 2;
  margin-top: 22px;
  font-size: 28px;
  font-weight: 900;
  color: var(--c-forest);
  border-left: 8px solid var(--c-sunflower);
  padding-left: 16px;
  opacity: 0;
  transition: opacity 0.4s ease;
}
.vh-slot.is-aan { opacity: 1; }
</style>
