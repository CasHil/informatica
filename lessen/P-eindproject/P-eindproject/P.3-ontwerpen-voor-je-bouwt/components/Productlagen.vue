<script setup lang="ts">
/**
 * Een product in de drie lagen van E1: toepassingslaag, logische laag, fysieke laag.
 * Klik 1 tot en met 3: wat er in elke laag van ons product zit. Klik 4: de reis van "bewaar de lijst":
 * ons programma vraagt het besturingssysteem, dat de schijf aanstuurt. Een laag praat alleen met zijn buren.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <Productlagen />        zet `clicks: 4` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 4))
</script>

<template>
  <div class="pl">
    <div class="pl-laag is-ons" :class="{ 'is-aan': stap >= 1 }">
      <div class="pl-naam">Toepassingslaag</div>
      <div class="pl-tekst">ons programma: menu, functies, de lijst met spelers. Python voert het uit</div>
    </div>
    <div class="pl-pijl" :class="{ 'is-aan': stap >= 4 }"><span>▼</span> open("spelers.txt", "w")</div>
    <div class="pl-laag" :class="{ 'is-aan': stap >= 2 }">
      <div class="pl-naam">Logische laag</div>
      <div class="pl-tekst">het besturingssysteem: weet hoe bestanden en schijven werken</div>
    </div>
    <div class="pl-pijl" :class="{ 'is-aan': stap >= 4 }"><span>▼</span> schrijft de gegevens op de schijf</div>
    <div class="pl-laag" :class="{ 'is-aan': stap >= 3 }">
      <div class="pl-naam">Fysieke laag</div>
      <div class="pl-tekst">de laptop: geheugen, schijf, scherm, toetsenbord</div>
      <div class="pl-bestand" :class="{ 'is-aan': stap >= 4 }">spelers.txt</div>
    </div>
  </div>
</template>

<style>
.pl { margin-top: 4px; width: 760px; }
.pl-laag {
  position: relative;
  border-radius: var(--r-sm);
  padding: 8px 16px;
  min-height: 56px;
  box-shadow: inset 0 0 0 2px var(--c-sage);
  opacity: 0.35;
  transition: opacity 0.35s ease;
}
.pl-laag.is-aan { opacity: 1; }
.pl-laag.is-ons.is-aan { background: var(--c-forest); color: var(--c-cream); box-shadow: none; }
.pl-naam { font-size: 18px; font-weight: 900; color: var(--c-moss); }
.pl-laag.is-ons.is-aan .pl-naam { color: var(--c-sage); }
.pl-tekst { font-size: 21px; line-height: 1.25; min-height: 26px; visibility: hidden; }
.pl-laag.is-aan .pl-tekst { visibility: visible; }
.pl-pijl {
  height: 34px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding-left: 24px;
  font-family: var(--f-mono);
  font-size: 17px;
  color: var(--c-forest);
  font-weight: 700;
  opacity: 0;
  transition: opacity 0.35s ease;
}
.pl-pijl.is-aan { opacity: 1; }
.pl-pijl span { color: var(--c-moss); font-size: 20px; }
.pl-bestand {
  position: absolute;
  right: 16px;
  top: 14px;
  font-family: var(--f-mono);
  font-size: 18px;
  font-weight: 700;
  background: var(--c-sunflower);
  color: var(--c-ink);
  border-radius: var(--r-sm);
  padding: 2px 10px;
  opacity: 0;
  transition: opacity 0.35s ease;
}
.pl-bestand.is-aan { opacity: 1; }
</style>
