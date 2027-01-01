<script setup lang="ts">
/**
 * Een stuk uit een tekst halen met `woord[start:stop]`. De tekens staan in vakjes; de nummers
 * van `start` en `stop` horen bij de streepjes tússen de vakjes. Het stuk begint bij het
 * start-streepje en eindigt bij het stop-streepje: het teken dat vlak na stop staat, telt niet mee.
 * Vier stappen: de tekst met streepjes, het start-streepje, het stop-streepje, het stuk.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <TekstSnijden woord="zonnebloem" :start="1" :stop="4" />       clicks: 3
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ woord?: string; start?: number; stop?: number; at?: number }>(), { woord: 'zonnebloem', start: 1, stop: 4, at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(3, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const lengte = computed(() => props.woord.length)
const van = computed(() => Math.min(Math.max(0, Math.round(props.start)), lengte.value))
const tot = computed(() => Math.min(Math.max(0, Math.round(props.stop)), lengte.value))
const stuk = computed(() => (tot.value > van.value ? props.woord.slice(van.value, tot.value) : ''))
const code = computed(() => `woord[${van.value}:${tot.value}]`)
const TEKST = computed(() => {
  const w = props.woord
  const leeg = stuk.value === ''
  return [
    `De tekst "${w}" heeft ${lengte.value} tekens. De nummers onder de streepjes tussen de vakjes laten zien waar je kunt knippen: streepje 0 staat voor het eerste teken, streepje ${lengte.value} achter het laatste.`,
    `\`${code.value}\`: het eerste getal is **start**. De snee begint bij streepje ${van.value}. Alles links van dat streepje valt af.`,
    `Het tweede getal is **stop**: de snee eindigt bij streepje ${tot.value}. Alles rechts van dat streepje valt af. Het teken vlak achter dat streepje hoort er dus niet meer bij.`,
    leeg
      ? `Het stuk is leeg: ${tot.value} is niet groter dan ${van.value}, dus er valt niets tussen de twee streepjes. Python geeft dan een lege tekst \`""\` en geen foutmelding.`
      : `Het stuk tussen de streepjes is "${stuk.value}": ${tot.value - van.value} ${tot.value - van.value === 1 ? 'teken' : 'tekens'}, namelijk stop min start (${tot.value} - ${van.value}).`,
  ][stap.value]
})
const delen = computed(() => TEKST.value.split(/(`[^`]+`|\*\*[^*]+\*\*)/).filter(Boolean).map((t) => (
  t.startsWith('`') ? { k: 'c', t: t.slice(1, -1) } : t.startsWith('**') ? { k: 'b', t: t.slice(2, -2) } : { k: 't', t })))
const binnen = (i: number) => stap.value >= 3 && i >= van.value && i < tot.value
</script>

<template>
  <div class="ts">
    <code class="ts-code">{{ code }}</code>
    <div class="ts-band" :style="{ width: `min(100%, ${lengte * 76}px)` }">
      <div v-for="(l, i) in woord" :key="i" class="ts-vak" :class="{ 'is-binnen': binnen(i), 'is-buiten': stap >= 3 && !binnen(i) }">
        <b>{{ l }}</b>
      </div>
      <div class="ts-streepjes">
        <div v-for="k in lengte + 1" :key="k" class="ts-streep" :style="{ left: `calc(${(k - 1) / lengte * 100}%)` }"
          :class="{ 'is-start': stap >= 1 && k - 1 === van, 'is-stop': stap >= 2 && k - 1 === tot }">
          <span class="ts-nr">{{ k - 1 }}</span>
          <span v-if="stap >= 1 && k - 1 === van" class="ts-label is-start">start</span>
          <span v-if="stap >= 2 && k - 1 === tot" class="ts-label is-stop">stop</span>
        </div>
      </div>
    </div>
    <div class="ts-uit">
      <span class="ts-pijl">{{ code }}</span>
      <b class="ts-resultaat" :class="{ 'is-aan': stap >= 3 }">"{{ stap >= 3 ? stuk : '' }}"</b>
    </div>
    <p class="ts-tekst" aria-live="polite">
      <template v-for="(d, i) in delen" :key="i"><code v-if="d.k === 'c'">{{ d.t }}</code><b v-else-if="d.k === 'b'">{{ d.t }}</b><template v-else>{{ d.t }}</template></template>
    </p>
  </div>
</template>

<style scoped>
.ts { width: 100%; max-width: 880px; }
.ts-code { display: inline-block; font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace; font-size: 24px; background: #ffffff; border: 2px solid var(--c-ink); border-radius: 10px; padding: 4px 14px; }
.ts-band { position: relative; display: flex; margin: 50px 0 60px; }
.ts-vak { flex: 1 1 0; min-width: 0; aspect-ratio: 1 / 1.1; border: 3px solid var(--c-ink); margin-left: -3px; background: #ffffff; display: flex; align-items: center; justify-content: center; transition: background 250ms ease, opacity 250ms ease; }
.ts-vak:first-child { margin-left: 0; }
.ts-vak b { font-size: 26px; font-family: ui-monospace, Menlo, Consolas, monospace; }
.ts-vak.is-binnen { background: var(--c-sunflower); }
.ts-vak.is-buiten { border-style: dashed; border-color: var(--c-muted); color: var(--c-muted); }
.ts-streepjes { position: absolute; left: 0; right: 0; top: 0; bottom: 0; pointer-events: none; }
.ts-streep { position: absolute; top: -8px; bottom: -26px; width: 0; border-left: 2px dashed transparent; }
.ts-nr { position: absolute; bottom: -22px; left: 0; transform: translateX(-50%); font-size: 14px; color: var(--c-muted); }
.ts-streep.is-start, .ts-streep.is-stop { border-left: 4px solid #d62828; }
.ts-streep.is-stop { border-left-color: var(--c-ink); }
.ts-streep.is-start .ts-nr, .ts-streep.is-stop .ts-nr { font-weight: 800; color: var(--c-ink); }
.ts-label { position: absolute; top: -34px; left: 0; transform: translateX(-50%); font-size: 14px; font-weight: 800; border-radius: 999px; padding: 1px 10px; color: var(--c-cream); background: #a4262c; }
.ts-label.is-stop { background: var(--c-ink); }
.ts-uit { display: flex; align-items: center; gap: 14px; }
.ts-pijl { font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 18px; color: var(--c-muted); }
.ts-pijl::after { content: ' ='; }
.ts-resultaat { font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 24px; min-width: 40px; opacity: 0; transition: opacity 300ms ease; }
.ts-resultaat.is-aan { opacity: 1; }
p.ts-tekst { margin: 12px 0 0; font-size: 20px; line-height: 1.4; min-height: 4.2em; }
p.ts-tekst code { font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace; font-size: 0.9em; background: color-mix(in srgb, var(--c-ink) 8%, transparent); border-radius: 5px; padding: 1px 5px; }
@media (prefers-reduced-motion: reduce) { .ts-vak, .ts-resultaat { transition: none; } }
@media (max-width: 640px) { .ts-vak b { font-size: 18px; } p.ts-tekst { font-size: 17px; } }
@container dia (max-width: 700px) {
  .ts-nr, .ts-label { font-size: 16px; }
}
</style>
