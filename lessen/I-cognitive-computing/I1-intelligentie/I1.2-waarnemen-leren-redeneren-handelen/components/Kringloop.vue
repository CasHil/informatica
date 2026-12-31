<script setup lang="ts">
/**
 * De vier processen van een intelligent systeem als rij van vier vakken met een pijl
 * terug naar het begin. Per klik licht het volgende vak op en komt de tekst eronder.
 * De laatste klik laat de lus terug naar waarnemen zien. Het beeld hangt alleen af van
 * het kliknummer, dus terug en springen werkt. Zet `clicks:` op de slide op 5.
 *
 *   <Kringloop :teksten="['…', '…', '…', '…']" terug="…" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  /** Wat het systeem in elk van de vier vakken doet, in de volgorde van de namen. */
  teksten: [string, string, string, string]
  /** Tekst bij de pijl terug naar het begin. */
  terug: string
  namen?: [string, string, string, string]
}>(), { namen: () => ['Waarnemen', 'Leren', 'Redeneren', 'Handelen'] })

const { $clicks } = useSlideContext()
const stap = computed(() => $clicks.value ?? 0)
</script>

<template>
  <div class="kl">
    <div class="kl-rij">
      <div v-for="(n, i) in namen" :key="i" class="kl-vak" :class="{ 'is-open': stap > i, 'is-nu': stap === i + 1 }">
        <b class="kl-naam">{{ n }}</b>
        <span class="kl-tekst">{{ teksten[i] }}</span>
        <span v-if="i < 3" class="kl-pijl">→</span>
      </div>
    </div>
    <div class="kl-terug" :class="{ 'is-open': stap > 4 }">
      <span class="kl-lijn" />
      <span class="kl-terugtekst">↩ {{ terug }}</span>
    </div>
  </div>
</template>

<style>
.kl { margin-top: 26px; width: 848px; }
.kl-rij { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.kl-vak {
  position: relative;
  min-height: 200px;
  border-radius: var(--r-sm);
  padding: 14px 14px 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: var(--c-track);
  outline: 2px dashed var(--c-muted);
  outline-offset: -2px;
  transition: background-color 0.35s ease;
}
.kl-vak:not(.is-open) .kl-naam, .kl-vak:not(.is-open) .kl-tekst { color: var(--c-muted); }
.kl-vak.is-open { background: var(--c-sage); outline: none; }
.kl-vak.is-nu { background: var(--c-sunflower); }
.kl-naam { font-size: 25px; color: var(--c-forest); }
.kl-tekst { font-size: 22px; line-height: 1.25; color: var(--c-ink); }
.kl-pijl { position: absolute; right: -19px; top: 12px; font-size: 26px; font-weight: 700; color: var(--c-moss); z-index: 2; }
.kl-terug { margin-top: 18px; opacity: 0; transition: opacity 0.4s ease; }
.kl-terug.is-open { opacity: 1; }
.kl-lijn { display: block; height: 14px; border: 3px solid var(--c-moss); border-top: 0; border-radius: 0 0 var(--r-sm) var(--r-sm); margin: 0 12.5%; }
.kl-terugtekst { display: block; text-align: center; font-size: 22px; font-weight: 700; color: var(--c-forest); margin-top: 8px; }
@container dia (max-width: 700px) {
  .kl { width: 100%; }
  .kl-rij { grid-template-columns: 1fr; gap: 30px; }
  .kl-vak { min-height: 0; }
  .kl-pijl { right: auto; left: 50%; top: auto; bottom: -34px; transform: translateX(-50%) rotate(90deg); }
  .kl-lijn { margin: 0 20%; }
}
</style>
