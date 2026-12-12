<script setup lang="ts">
/**
 * De vier netwerklagen als dozen in dozen. Elke klik voegt één laag toe aan de verzendkant:
 * 1 toepassing (de zin), 2 transport (genummerde stukken), 3 internet (Aan en Van), 4 verbinding (naar de volgende buur).
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 4))

const lagen = [
  { naam: 'Toepassing', klus: 'De app maakt het bericht', rand: 'Je chat-app: "om zeven uur"' },
  { naam: 'Transport', klus: 'Knipt in stukken, telt ze, vraagt een ontbrekend stuk opnieuw', rand: 'Stuk 2 van 4' },
  { naam: 'Internet', klus: 'Zet Aan en Van erop, kiest de weg', rand: 'Aan: Yara, Van: Sam' },
  { naam: 'Verbinding', klus: 'Brengt het naar de volgende buur', rand: 'Over wifi of kabel naar de buur' },
]
</script>

<template>
  <div class="ip">
    <div class="ip-links">
      <div v-for="(l, i) in lagen" :key="l.naam" class="ip-laag" :class="{ 'is-open': stap > i, 'is-nu': stap === i + 1 }">
        <span class="ip-naam">{{ i + 1 }}. {{ l.naam }}</span>
        <span class="ip-klus">{{ l.klus }}</span>
      </div>
    </div>
    <div class="ip-dozen">
      <div class="ip-doos ip-d4" :class="{ 'is-open': stap >= 4 }">
        <span class="ip-etiket">{{ lagen[3].rand }}</span>
        <div class="ip-doos ip-d3" :class="{ 'is-open': stap >= 3 }">
          <span class="ip-etiket">{{ lagen[2].rand }}</span>
          <div class="ip-doos ip-d2" :class="{ 'is-open': stap >= 2 }">
            <span class="ip-etiket">{{ lagen[1].rand }}</span>
            <div class="ip-doos ip-d1" :class="{ 'is-open': stap >= 1 }">{{ lagen[0].rand }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.ip { margin-top: 10px; display: flex; gap: 28px; align-items: flex-start; }
.ip-links { width: 380px; display: flex; flex-direction: column; gap: 10px; }
.ip-laag { padding: 8px 14px; border-radius: var(--r-sm); background: var(--c-sage); transition: background-color 0.3s ease; }
.ip-laag:not(.is-open) { background: transparent; outline: 2px dashed #5F5D84; outline-offset: -2px; }
.ip-laag:not(.is-open) .ip-naam, .ip-laag:not(.is-open) .ip-klus { color: #5F5D84; }
.ip-laag.is-nu { background: var(--c-sunflower); }
.ip-naam { display: block; font-size: 22px; font-weight: 900; color: var(--c-forest); }
.ip-klus { display: block; font-size: 18px; color: var(--c-ink); }
.ip-dozen { flex: 1; }
.ip-doos { border: 3px dashed transparent; border-radius: var(--r-sm); padding: 6px 10px; transition: all 0.3s ease; font-size: 18px; }
.ip-doos.is-open { border: 3px solid var(--c-forest); background: var(--c-cream); }
.ip-etiket { display: block; font-size: 17px; font-weight: 900; color: var(--c-moss); opacity: 0; min-height: 22px; transition: opacity 0.3s ease; }
.ip-doos.is-open > .ip-etiket { opacity: 1; }
.ip-d1 { font-size: 20px; font-weight: 700; opacity: 0; min-height: 52px; background: var(--c-sage); color: var(--c-forest); display: flex; align-items: center; }
.ip-d1.is-open { opacity: 1; border-color: var(--c-sage); }
</style>
