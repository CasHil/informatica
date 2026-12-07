<script setup lang="ts">
/**
 * Een interview regel voor regel. Links wat er gezegd wordt (ik: de interviewer, zij: de gebruiker),
 * rechts wat de interviewer daarbij denkt. Elke klik toont één regel met zijn gedachte.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <Gesprek :regels="[{ wie: 'ik', tekst: 'Wat is lastig?' }, { wie: 'zij', tekst: 'Alles.', denk: 'Een mening.' }]" />
 *   zet `clicks:` op de slide gelijk aan het aantal regels
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  regels: { wie: 'ik' | 'zij'; tekst: string; denk?: string }[]
  at?: number
  /** Naam van de gebruiker (de 'zij'-regels). */
  naam?: string
}>(), { at: 1, naam: 'Zij' })

const { $clicks } = useSlideContext()
const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))
</script>

<template>
  <div class="gs">
    <div v-for="(r, i) in regels" :key="i" class="gs-rij" :class="{ 'is-aan': stap > i }">
      <div class="gs-zeg" :class="r.wie === 'ik' ? 'is-ik' : 'is-zij'">
        <b>{{ r.wie === 'ik' ? 'Ik' : naam }}</b>{{ r.tekst }}
      </div>
      <div class="gs-denk">{{ r.denk ?? '' }}</div>
    </div>
  </div>
</template>

<style>
.gs { display: flex; flex-direction: column; gap: 8px; margin-top: 6px; }
.gs-rij {
  display: grid;
  grid-template-columns: 560px 1fr;
  column-gap: 24px;
  align-items: center;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.35s ease, transform 0.35s ease;
}
.gs-rij.is-aan { opacity: 1; transform: none; }
.gs-zeg {
  border-radius: var(--r-sm);
  padding: 7px 14px;
  font-size: 20px;
  line-height: 1.25;
}
.gs-zeg b { font-weight: 900; margin-right: 10px; }
.gs-zeg.is-ik { background: var(--c-forest); color: var(--c-cream); }
.gs-zeg.is-zij { background: var(--c-sage); color: var(--c-ink); }
.gs-denk {
  font-size: 18px;
  line-height: 1.25;
  color: var(--c-forest);
  font-weight: 700;
  border-left: 5px solid var(--c-sunflower);
  padding-left: 12px;
}
.gs-denk:empty { border-left: 0; }
</style>
