<script setup lang="ts">
/**
 * Een lijst berichten waarvan per klik het goede antwoord (spam of geen spam)
 * verschijnt. De klas past eerst de eigen regel toe en kijkt dan. Het beeld hangt
 * alleen af van het kliknummer. Zet `clicks:` op de slide gelijk aan het aantal rijen.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

defineProps<{ rijen: { tekst: string; spam: boolean }[] }>()

const { $clicks } = useSlideContext()
const stap = computed(() => $clicks.value ?? 0)
</script>

<template>
  <div class="bl">
    <div v-for="(r, i) in rijen" :key="i" class="bl-rij" :class="{ 'is-open': stap > i, 'is-nu': stap === i + 1 }">
      <span class="bl-nr">{{ i + 1 }}</span>
      <span class="bl-tekst">{{ r.tekst }}</span>
      <span class="bl-uit"><span class="bl-vraag">?</span><b class="bl-label" :class="{ 'is-spam': r.spam }">{{ r.spam ? 'spam' : 'geen spam' }}</b></span>
    </div>
  </div>
</template>

<style>
.bl { display: flex; flex-direction: column; gap: 12px; margin-top: 22px; }
.bl-rij { display: grid; grid-template-columns: 34px 1fr 170px; column-gap: 14px; align-items: center; }
.bl-nr { font-size: 24px; font-weight: 700; color: var(--c-moss); }
.bl-tekst { font-size: 26px; }
.bl-uit { position: relative; height: 42px; }
.bl-uit > * { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; border-radius: var(--r-sm); transition: opacity 0.3s ease, background-color 0.35s ease; }
.bl-vraag { font-size: 24px; font-weight: 900; color: var(--c-moss); box-shadow: inset 0 0 0 2px var(--c-sage); }
.bl-label { font-size: 22px; background: var(--c-sage); color: var(--c-ink); opacity: 0; }
.bl-label.is-spam { background: var(--c-forest); color: var(--c-cream); }
.bl-rij.is-open .bl-vraag { opacity: 0; }
.bl-rij.is-open .bl-label { opacity: 1; }
.bl-rij.is-nu .bl-label { box-shadow: 0 0 0 3px var(--c-sunflower); }
</style>
