<script setup lang="ts">
/**
 * Een tekst kun je niet op één plek veranderen: `woord[0] = "b"` geeft een TypeError. Je bouwt
 * een nieuwe tekst van stukken van de oude. Vijf stappen: de tekst, de poging, de foutmelding,
 * de nieuwe tekst uit stukken en het resultaat (de oude tekst is niet veranderd).
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <TekstOnveranderlijk />       clicks: 4
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ woord?: string; letter?: string; at?: number }>(), { woord: 'kat', letter: 'b', at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const rest = computed(() => props.woord.slice(1))
const nieuw = computed(() => props.letter + rest.value)
const poging = computed(() => `woord[0] = "${props.letter}"`)
const bouw = computed(() => `nieuw = "${props.letter}" + woord[1:]`)
const REGELS = computed(() => [`woord = "${props.woord}"`, stap.value >= 3 ? `# ${poging.value}` : poging.value, bouw.value, 'print(woord, nieuw)'])
const actieveRegel = computed(() => [1, 2, 2, 3, 4][stap.value])
const TEKST = computed(() => [
  `De variabele \`woord\` bevat de tekst "${props.woord}": ${props.woord.length} tekens, elk in een eigen vakje met een nummer. Stel, je wilt van "${props.woord}" de tekst "${nieuw.value}" maken.`,
  `Je probeert het eerste teken te vervangen: \`${poging.value}\`. Bij een lijst zou dat werken, maar een tekst is niet zo te veranderen.`,
  `Python weigert met een **TypeError**: een tekst ondersteunt geen toewijzing aan één plek. De tekst blijft zoals hij was.`,
  `Bij de fout stopt het programma, dus regel 2 staat nu uit met \`#\`. De oplossing: bouw een **nieuwe** tekst. Neem "${props.letter}" en plak er de rest van het woord achter: \`woord[1:]\` is alles vanaf teken 1, dus "${rest.value}".`,
  `\`nieuw\` is "${nieuw.value}". En \`woord\` is nog steeds "${props.woord}": je hebt een tweede tekst gemaakt en de eerste niet aangepast.`,
][stap.value])
const delen = computed(() => TEKST.value.split(/(`[^`]+`|\*\*[^*]+\*\*)/).filter(Boolean).map((t) => (
  t.startsWith('`') ? { k: 'c', t: t.slice(1, -1) } : t.startsWith('**') ? { k: 'b', t: t.slice(2, -2) } : { k: 't', t })))
</script>

<template>
  <div class="to">
    <div class="to-boven">
      <div class="to-code">
        <div v-for="(r, i) in REGELS" :key="i" class="to-regel" :class="{ 'is-nu': actieveRegel === i + 1, 'is-fout': i === 1 && stap >= 1 && stap <= 2 }">
          <code>{{ r }}</code>
        </div>
        <div v-if="stap === 2" class="to-fout">TypeError: 'str' object does not support item assignment</div>
      </div>
      <div class="to-geheugen">
        <div class="to-rij">
          <span class="to-naam">woord</span>
          <div class="to-vakken">
            <div v-for="(l, i) in woord" :key="i" class="to-vak" :class="{ 'is-fout': stap === 1 || stap === 2 ? i === 0 : false, 'is-stuk': stap === 3 && i >= 1 }">
              <b>{{ l }}</b><i>{{ i }}</i>
            </div>
          </div>
        </div>
        <div class="to-rij" :class="{ 'is-weg': stap < 3 }">
          <span class="to-naam">nieuw</span>
          <div class="to-vakken">
            <div v-for="(l, i) in nieuw" :key="i" class="to-vak" :class="{ 'is-nieuw': i === 0, 'is-stuk': i >= 1 }">
              <b>{{ l }}</b><i>{{ i }}</i>
            </div>
          </div>
        </div>
      </div>
    </div>
    <p class="to-tekst" aria-live="polite">
      <template v-for="(d, i) in delen" :key="i"><code v-if="d.k === 'c'">{{ d.t }}</code><b v-else-if="d.k === 'b'">{{ d.t }}</b><template v-else>{{ d.t }}</template></template>
    </p>
  </div>
</template>

<style scoped>
.to { width: 100%; max-width: 880px; }
.to-boven { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; align-items: start; }
.to-code { background: color-mix(in srgb, var(--c-ink) 4%, transparent); border-radius: 14px; padding: 10px 12px; min-height: 190px; }
.to-regel { padding: 3px 8px; border-radius: 8px; border: 2px solid transparent; }
.to-regel code { font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace; font-size: 17px; white-space: pre-wrap; overflow-wrap: anywhere; background: none; padding: 0; }
.to-regel.is-nu { background: #f9e08b; border-color: #c99700; }
.to-regel.is-fout { background: #f6c9c4; border-color: #d62828; }
.to-fout { margin: 8px 0 0; padding: 8px 10px; border-radius: 8px; background: var(--c-ink); color: #ff9d94; font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 14px; }
.to-geheugen { display: flex; flex-direction: column; gap: 22px; padding-top: 6px; }
.to-rij { display: flex; align-items: center; gap: 12px; transition: opacity 300ms ease; }
.to-rij.is-weg { opacity: 0; }
.to-naam { width: 56px; font-size: 15px; font-weight: 700; }
.to-vakken { display: flex; gap: 6px; }
.to-vak { position: relative; width: 52px; height: 56px; border: 3px solid var(--c-ink); border-radius: 8px; background: #ffffff; display: flex; align-items: center; justify-content: center; transition: background 250ms ease, border-color 250ms ease; }
.to-vak b { font-size: 26px; font-family: ui-monospace, Menlo, Consolas, monospace; }
.to-vak i { position: absolute; bottom: -22px; font-style: normal; font-size: 14px; color: var(--c-muted); }
.to-vak.is-fout { border-color: #d62828; background: #f6c9c4; animation: to-wiebel 400ms ease 2; }
.to-vak.is-nieuw { background: var(--c-sunflower); }
.to-vak.is-stuk { background: var(--c-sage); }
@keyframes to-wiebel { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-4px); } 75% { transform: translateX(4px); } }
p.to-tekst { margin: 28px 0 0; font-size: 20px; line-height: 1.4; min-height: 4.2em; }
p.to-tekst code { font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace; font-size: 0.9em; background: color-mix(in srgb, var(--c-ink) 8%, transparent); border-radius: 5px; padding: 1px 5px; }
@media (prefers-reduced-motion: reduce) { .to-vak, .to-rij { transition: none; animation: none !important; } }
@media (max-width: 640px) { .to-boven { grid-template-columns: 1fr; } p.to-tekst { font-size: 17px; } }
@container dia (max-width: 700px) {
  .to-vak i, .to-naam { font-size: 16px; }
  .to-fout { font-size: 16px; }
}
</style>
