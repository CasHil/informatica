<script setup lang="ts">
/**
 * Twee onzekerheden, vier werelden. Klik 1 toont de assen, klik 2 tot en met 5 elk een scenario
 * met naam, winnaar en verliezer. Het beeld hangt alleen af van het kliknummer. Zet `clicks: 5` op de slide.
 * Voorbeeld: een leerhulp-app voor elke leerling.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const c = computed(() => $clicks.value ?? 0)

const cellen = [
  { naam: 'Overal dezelfde fouten', w: 'de maker van de app', v: 'wie blind vertrouwt' },
  { naam: 'Gelijke tutor', w: 'leerlingen zonder hulp thuis', v: 'bijlesbureaus' },
  { naam: 'Weinig gebruik', w: 'leraren die zelf uitleggen', v: 'wie er wel op rekende' },
  { naam: 'Tutor voor wie betaalt', w: 'gezinnen met geld', v: 'gezinnen zonder geld' },
]
</script>

<template>
  <div class="kw">
    <div class="kw-hoek" />
    <div class="kw-as kw-x" :class="{ 'is-open': c >= 1 }"><template v-if="c >= 1">Vaak fouten</template></div>
    <div class="kw-as kw-x" :class="{ 'is-open': c >= 1 }"><template v-if="c >= 1">Bijna altijd goed</template></div>

    <div class="kw-as kw-y" :class="{ 'is-open': c >= 1 }"><template v-if="c >= 1">School betaalt</template></div>
    <div v-for="i in [0, 1]" :key="i" class="kw-cel" :class="{ 'is-open': c >= i + 2 }">
      <template v-if="c >= i + 2"><b>{{ cellen[i].naam }}</b><span>Wint: {{ cellen[i].w }}</span><span>Verliest: {{ cellen[i].v }}</span></template>
    </div>

    <div class="kw-as kw-y" :class="{ 'is-open': c >= 1 }"><template v-if="c >= 1">Ouders betalen</template></div>
    <div v-for="i in [2, 3]" :key="i" class="kw-cel" :class="{ 'is-open': c >= i + 2 }">
      <template v-if="c >= i + 2"><b>{{ cellen[i].naam }}</b><span>Wint: {{ cellen[i].w }}</span><span>Verliest: {{ cellen[i].v }}</span></template>
    </div>
  </div>
</template>

<style>
.kw { display: grid; grid-template-columns: 150px 1fr 1fr; grid-template-rows: 40px 1fr 1fr; gap: 10px; height: 340px; margin-top: 8px; }
.kw-as { font-size: 19px; font-weight: 900; color: var(--c-forest); display: flex; align-items: center; justify-content: center; text-align: center; }
.kw-as.is-open { animation: kw-in 0.3s ease both; }
.kw-cel { border: 3px dashed var(--c-sage); border-radius: var(--r-sm); padding: 8px 12px; display: flex; flex-direction: column; justify-content: center; gap: 4px; font-size: 18px; line-height: 1.2; }
.kw-cel.is-open { background: var(--c-track); border: 3px solid var(--c-forest); animation: kw-in 0.3s ease both; }
.kw-cel b { font-size: 22px; font-weight: 900; color: var(--c-forest); }
@keyframes kw-in { from { opacity: 0; transform: scale(0.97); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .kw-as.is-open, .kw-cel.is-open { animation: none; } }
</style>
