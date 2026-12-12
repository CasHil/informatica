<script setup lang="ts">
/**
 * Dezelfde aftelling op twee manieren geschreven: links met `for`, rechts met `while`. Per stap
 * lichten in beide programma's dezelfde drie klussen op: het begin (waar de teller start), de stop
 * (wanneer de lus ophoudt) en de vernieuwing (de teller naar het volgende getal). Bij `for` zitten
 * die drie in één regel; bij `while` staan ze verspreid. Het beeld hangt alleen af van het kliknummer.
 * Het aantal stappen is 3 × start + 3 (start 1 tot en met 8).
 *
 *   <ForOfWhile :start="3" />      clicks: 12
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ start?: number; at?: number }>(), { start: 3, at: 1 })
const { $clicks } = useSlideContext()

type Rol = 'begin' | 'stop' | 'vernieuw' | 'werk' | 'klaar'
interface Beeld { rol: Rol | null; voor: number; terwijl: number; teller: [number | null, number | null]; uit: string[]; tekst: string }

const n = computed(() => Math.min(8, Math.max(1, Math.round(props.start))))
const beelden = computed<Beeld[]>(() => {
  const s = n.value
  const uit: Beeld[] = []
  const gedrukt: string[] = []
  uit.push({ rol: null, voor: -1, terwijl: -1, teller: [null, null], uit: [], tekst: `Twee programma's die allebei aftellen van ${s} naar 1. Links een \`for\`, rechts een \`while\`. In elke lus zitten drie klussen: waar de teller **begint**, wanneer de lus **stopt** en hoe de teller naar het **volgende** getal gaat.` })
  uit.push({ rol: 'begin', voor: 1, terwijl: 1, teller: [s, s], uit: [], tekst: `**Begin.** De teller wordt ${s}. Bij \`for\` doet \`range(${s}, 0, -1)\` dat: die levert de getallen ${s} tot en met 1. Bij \`while\` moet je het zelf doen met \`teller = ${s}\`.` })
  for (let t = s; t >= 1; t--) {
    uit.push({ rol: 'stop', voor: 1, terwijl: 2, teller: [t, t], uit: [...gedrukt], tekst: `**Stop?** Bij \`for\`: is er nog een getal over in de range? Ja, ${t}. Bij \`while\` staat de vraag in de regel zelf: \`${t} > 0\` is waar, dus de lus gaat door.` })
    gedrukt.push(String(t))
    uit.push({ rol: 'werk', voor: 2, terwijl: 3, teller: [t, t], uit: [...gedrukt], tekst: `**Werk.** De inhoud van de lus draait één keer: \`print(teller)\` laat ${t} zien.` })
    const volgende = t - 1
    uit.push({ rol: 'vernieuw', voor: 1, terwijl: 4, teller: [volgende >= 1 ? volgende : t, volgende], uit: [...gedrukt],
      tekst: volgende >= 1
        ? `**Volgende.** De teller wordt ${volgende}. Bij \`for\` pakt de lus zelf het volgende getal uit de range. Bij \`while\` moet je dat zelf opschrijven: \`teller = teller - 1\`.`
        : `**Volgende.** Bij \`while\` wordt de teller ${volgende}: \`teller = teller - 1\`. Bij \`for\` komt er geen nieuw getal meer: de range is op.` })
  }
  uit.push({ rol: 'stop', voor: 1, terwijl: 2, teller: [1, 0], uit: [...gedrukt], tekst: `**Stop.** Bij \`while\`: \`0 > 0\` is niet waar, dus de lus houdt op. Bij \`for\`: de range is op, dus de lus houdt op. Vergeet je bij \`while\` de vernieuwing, dan is de vraag altijd waar en stopt de lus nooit.` })
  uit.push({ rol: 'klaar', voor: 3, terwijl: 5, teller: [1, 0], uit: [...gedrukt, 'Lift-off!'], tekst: `Beide programma's laten dezelfde uitvoer zien. Het verschil: bij \`for\` zorgt de lus zelf voor begin, stop en vernieuwing; bij \`while\` schrijf je ze alle drie zelf op.` })
  return uit
})
const stap = computed(() => Math.min(beelden.value.length - 1, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const b = computed(() => beelden.value[stap.value])

const codeVoor = computed(() => [`for teller in range(${n.value}, 0, -1):`, '    print(teller)', 'print("Lift-off!")'])
const codeTerwijl = computed(() => [`teller = ${n.value}`, 'while teller > 0:', '    print(teller)', '    teller = teller - 1', 'print("Lift-off!")'])
const rolVoorRegel = (kant: 'voor' | 'terwijl', i: number): Rol | null => {
  if (b.value.rol === null || (kant === 'voor' ? b.value.voor : b.value.terwijl) !== i + 1) return null
  return b.value.rol
}
const LABEL: Record<Rol, string> = { begin: 'begin', stop: 'stop?', vernieuw: 'volgende', werk: 'werk', klaar: 'klaar' }
const delen = computed(() => b.value.tekst.split(/(`[^`]+`|\*\*[^*]+\*\*)/).filter(Boolean).map((t) => (
  t.startsWith('`') ? { k: 'c', t: t.slice(1, -1) } : t.startsWith('**') ? { k: 'b', t: t.slice(2, -2) } : { k: 't', t })))
</script>

<template>
  <div class="fw">
    <div class="fw-kolommen">
      <section v-for="(kant, ki) in (['voor', 'terwijl'] as const)" :key="kant" class="fw-paneel">
        <h4>{{ kant === 'voor' ? 'Met for' : 'Met while' }}</h4>
        <div class="fw-code">
          <div v-for="(r, i) in (kant === 'voor' ? codeVoor : codeTerwijl)" :key="i" class="fw-regel" :class="rolVoorRegel(kant, i) ? `is-${rolVoorRegel(kant, i)}` : ''">
            <code>{{ r }}</code>
            <span v-if="rolVoorRegel(kant, i)" class="fw-rol">{{ LABEL[rolVoorRegel(kant, i)!] }}</span>
          </div>
        </div>
        <div class="fw-onder">
          <div class="fw-vak"><span>teller</span><b>{{ b.teller[ki] ?? '' }}</b></div>
          <div class="fw-uit"><span v-if="!b.uit.length" class="fw-leeg">uitvoer</span><span v-for="(u, i) in b.uit" :key="i">{{ u }}</span></div>
        </div>
      </section>
    </div>
    <p class="fw-tekst" aria-live="polite">
      <template v-for="(d, i) in delen" :key="i"><code v-if="d.k === 'c'">{{ d.t }}</code><b v-else-if="d.k === 'b'">{{ d.t }}</b><template v-else>{{ d.t }}</template></template>
    </p>
  </div>
</template>

<style scoped>
.fw { width: 100%; max-width: 880px; }
.fw-kolommen { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.fw-paneel { min-width: 0; background: rgb(31 29 82 / 0.04); border-radius: 14px; padding: 10px 12px 12px; }
.fw-paneel h4 { margin: 0 0 8px; font-size: 18px; font-weight: 800; }
.fw-code { display: flex; flex-direction: column; gap: 3px; min-height: 160px; }
.fw-regel { display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 3px 8px; border-radius: 8px; border: 2px solid transparent; transition: background 250ms ease; }
.fw-regel code { font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace; font-size: 16px; white-space: pre; background: none; padding: 0; }
.fw-rol { font-size: 12px; font-weight: 800; border-radius: 999px; padding: 1px 8px; white-space: nowrap; background: #1f1d52; color: #fbf7ec; }
.fw-regel.is-begin { background: #d6d3e8; border-color: #4a4880; }
.fw-regel.is-stop { background: #f6c9c4; border-color: #d62828; }
.fw-regel.is-vernieuw { background: #f9e08b; border-color: #c99700; }
.fw-regel.is-werk, .fw-regel.is-klaar { background: #fffdf6; border-color: #1f1d52; }
.fw-onder { display: flex; gap: 12px; align-items: stretch; margin-top: 10px; }
.fw-vak { display: flex; flex-direction: column; align-items: center; min-width: 64px; }
.fw-vak span { font-size: 12px; color: #5f5d84; }
.fw-vak b { display: flex; align-items: center; justify-content: center; width: 54px; height: 40px; border: 3px solid #1f1d52; border-radius: 8px; font-size: 22px; background: #fffdf6; }
.fw-uit { flex: 1; min-width: 0; min-height: 56px; background: #1f1d52; color: #fbf7ec; border-radius: 8px; padding: 6px 10px; font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 15px; display: flex; flex-direction: column; }
.fw-leeg { color: #d6d3e8; }
p.fw-tekst { margin: 12px 0 0; font-size: 20px; line-height: 1.4; min-height: 4.2em; }
p.fw-tekst code { font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace; font-size: 0.9em; background: rgb(31 29 82 / 0.08); border-radius: 5px; padding: 1px 5px; }
@media (max-width: 640px) { .fw-kolommen { grid-template-columns: 1fr; } p.fw-tekst { font-size: 17px; } }
@container dia (max-width: 700px) {
  .fw-kolommen { grid-template-columns: minmax(0, 1fr); }
  .fw-paneel h4 { font-size: 20px; }
  .fw-regel code { font-size: 18px; }
  .fw-rol { font-size: 16px; }
  .fw-vak span { font-size: 16px; color: #5f5d84; }
  .fw-uit { font-size: 18px; }
  p.fw-tekst { font-size: 20px; }
}
</style>
