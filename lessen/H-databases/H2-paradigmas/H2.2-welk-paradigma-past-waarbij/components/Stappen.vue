<script setup lang="ts">
/**
 * Hoeveel stappen van Sam is Lotte? Links de zoekopdracht voor een vast aantal stappen:
 * elke stap erbij is een regel JOIN erbij. Rechts de lus op een graaf: alleen het getal
 * verandert. Klik 0: 1 stap. Klik 1 tot en met 3: 2, 3 en 4 stappen.
 * Het beeld hangt alleen af van het kliknummer.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const k = computed(() => Math.min(Math.max($clicks.value ?? 0, 0), 3) + 1)

const regels = computed(() => {
  const r = [`SELECT v${k.value}.naar`, 'FROM vriendschap v1']
  for (let i = 2; i <= k.value; i++) r.push(`JOIN vriendschap v${i}\n  ON v${i}.van = v${i - 1}.naar`)
  r.push("WHERE v1.van = 'Sam'")
  return r
})
</script>

<template>
  <div class="st">
    <div class="st-kolom">
      <div class="st-titel">Tabel: {{ k }} {{ k === 1 ? 'stap' : 'stappen' }}</div>
      <pre class="st-code"><span v-for="(r, i) in regels" :key="i" :class="{ 'is-nieuw': i === regels.length - 2 && k > 1 }">{{ r }}</span></pre>
      <div class="st-teller">Elke stap erbij: de zoekopdracht <b>herschrijven</b></div>
    </div>
    <div class="st-kolom">
      <div class="st-titel">Graaf: {{ k }} {{ k === 1 ? 'stap' : 'stappen' }}</div>
      <pre class="st-code st-klein"><span>def binnen(graaf, start, stappen):</span><span>    rand = [start]</span><span>    gezien = [start]</span><span>    for ronde in range(stappen):</span><span>        nieuw = []</span><span>        for knoop in rand:</span><span>            for buur in graaf[knoop]:</span><span>                if buur not in gezien:</span><span>                    gezien.append(buur)</span><span>                    nieuw.append(buur)</span><span>        rand = nieuw</span><span>    return gezien</span></pre>
      <pre class="st-code st-aanroep"><span class="is-nieuw">binnen(vrienden, "Sam", {{ k }})</span></pre>
      <div class="st-teller">Alleen het <b>getal</b> verandert</div>
    </div>
  </div>
</template>

<style>
.st { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; margin-top: 8px; }
.st-titel { font-weight: 800; color: var(--c-forest); font-size: 22px; margin-bottom: 8px; }
.st-code {
  font-family: var(--f-mono); font-size: 17px; line-height: 1.5;
  background: var(--c-track); border-radius: var(--r-sm); padding: 14px 16px; margin: 0;
  min-height: 200px; white-space: pre-wrap;
}
.st-code span { display: block; }
.st-code .is-nieuw { background: var(--c-sunflower); border-radius: 4px; }
.st-teller { margin-top: 12px; font-size: 24px; color: var(--c-forest); }
.st-teller b { font-weight: 900; }
.st-klein { font-size: 15px; line-height: 1.3; min-height: 0; }
.st-aanroep { margin-top: 8px; min-height: 0; padding: 8px 16px; }
@container dia (max-width: 700px) {
  .st { grid-template-columns: 1fr; gap: 16px; }
  .st-code { font-size: 16px; padding: 10px 12px; min-height: 0; }
  .st-klein { font-size: 16px; }
  .st-aanroep { padding: 8px 12px; }
  .st-teller { font-size: 20px; }
}
</style>
