<script setup lang="ts">
/**
 * Vier volledige optellers achter elkaar, één klik per stap. Het beeld hangt alleen af van
 * het kliknummer. Zonder `aftrekken`: klik 0 toont A en B, klik 1 tot en met 4 maakt de
 * kolommen van rechts naar links af (de overdracht loopt mee). Met `aftrekken`: klik 1 draait
 * B om en zet de overdracht van de eerste kolom op 1, klik 2 tot en met 5 maakt de kolommen af.
 * Zet `clicks:` op de slide op 4 (optellen) of 5 (aftrekken).
 *
 * <Optelketen a="0110" b="0111" />
 * <Optelketen a="0110" b="0011" aftrekken />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  /** Vier bits, links het hoogste bit. */
  a: string
  b: string
  aftrekken?: boolean
  at?: number
}>(), { aftrekken: false, at: 1 })

const { $clicks } = useSlideContext()
const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))
const basis = computed(() => (props.aftrekken ? 1 : 0))

const bitsA = computed(() => [...props.a].reverse().map(Number)) // index 0 = rechts
const bitsB = computed(() => [...props.b].reverse().map(Number))
const bitsB2 = computed(() => bitsB.value.map(x => (props.aftrekken ? 1 - x : x)))
const oin0 = computed(() => (props.aftrekken ? 1 : 0))

const kol = computed(() => {
  let over = oin0.value
  const uit: { cin: number; som: number; cout: number }[] = []
  for (let k = 0; k < 4; k++) {
    const t = bitsA.value[k] + bitsB2.value[k] + over
    const som = t % 2
    const cout = t >> 1
    uit.push({ cin: over, som, cout })
    over = cout
  }
  return uit
})

const klaar = (k: number) => stap.value >= basis.value + 1 + k
const bInvoer = computed(() => !props.aftrekken || stap.value >= 1)
const gedaan = computed(() => stap.value >= basis.value + 4)
const waarde = (bits: number[]) => bits.reduce((s, b, i) => s + b * 2 ** i, 0)
const uitkomst = computed(() => waarde(kol.value.map(c => c.som)))
const cx = [700, 520, 340, 160]
const regel = computed(() => {
  const s = stap.value
  const A = waarde(bitsA.value)
  const B = waarde(bitsB.value)
  if (s === 0) return `A = ${props.a} (${A}), B = ${props.b} (${B})`
  if (props.aftrekken && s === 1) return `B omgedraaid: ${[...bitsB2.value].reverse().join('')}. De overdracht van de eerste kolom is 1.`
  const k = Math.min(3, s - basis.value - 1)
  const c = kol.value[k]
  const t = `kolom ${k + 1}: ${bitsA.value[k]} + ${bitsB2.value[k]} + ${c.cin} = ${c.cout}${c.som}, dus som ${c.som} en overdracht ${c.cout}.`
  if (!gedaan.value) return t.charAt(0).toUpperCase() + t.slice(1)
  const rest = c.cout === 1
    ? (props.aftrekken ? ' De overdracht uit de laatste kolom valt weg.' : ' De uitkomst past niet in vier bits: overloop.')
    : ''
  return `Uitkomst ${[...kol.value].reverse().map(x => x.som).join('')} (${uitkomst.value}).${rest}`
})
</script>

<template>
  <div class="ok">
    <svg viewBox="0 0 840 318" width="840" height="318" role="img" aria-label="Optelketen: vier opgetelde bits van rechts naar links, met de overdracht van kolom naar kolom">
      <text x="4" y="24" class="ok-rij">A</text>
      <text x="4" y="68" class="ok-rij">B</text>
      <text v-if="aftrekken" x="4" y="112" class="ok-rij ok-klein" :class="{ 'is-uit': !bInvoer }">B omgedraaid</text>
      <text v-if="aftrekken" x="4" y="132" class="ok-rij ok-klein ok-dun" :class="{ 'is-uit': !bInvoer }">(XOR met 1)</text>
      <text x="4" y="296" class="ok-rij">som</text>
      <g v-for="(x, k) in cx" :key="k">
        <rect :x="x - 28" y="4" width="56" height="34" rx="6" class="ok-bit" :class="{ 'is-aan': bitsA[k] === 1 }" />
        <text :x="x" y="30" text-anchor="middle" class="ok-cijfer" :class="{ 'is-aan': bitsA[k] === 1 }">{{ bitsA[k] }}</text>
        <rect :x="x - 28" y="48" width="56" height="34" rx="6" class="ok-bit" :class="{ 'is-aan': bitsB[k] === 1 }" />
        <text :x="x" y="74" text-anchor="middle" class="ok-cijfer" :class="{ 'is-aan': bitsB[k] === 1 }">{{ bitsB[k] }}</text>
        <g v-if="aftrekken" :class="{ 'is-uit': !bInvoer }" class="ok-draai">
          <path :d="`M${x},82 V96`" class="ok-draad" />
          <rect :x="x - 28" y="96" width="56" height="34" rx="6" class="ok-bit" :class="{ 'is-aan': bitsB2[k] === 1 }" />
          <text :x="x" y="122" text-anchor="middle" class="ok-cijfer" :class="{ 'is-aan': bitsB2[k] === 1 }">{{ bitsB2[k] }}</text>
        </g>
        <path :d="`M${x - 14},${aftrekken ? 130 : 82} V158`" class="ok-draad" />
        <rect :x="x - 54" y="158" width="108" height="64" rx="8" class="ok-opt" :class="{ 'is-klaar': klaar(k) }" />
        <text :x="x" y="196" text-anchor="middle" class="ok-type" :class="{ 'is-klaar': klaar(k) }">+</text>
        <path v-if="klaar(k)" :d="`M${x},222 V250`" class="ok-draad is-aan" />
        <g v-if="klaar(k)">
          <rect :x="x - 28" y="250" width="56" height="34" rx="6" class="ok-bit ok-uit" :class="{ 'is-aan': kol[k].som === 1 }" />
          <text :x="x" y="276" text-anchor="middle" class="ok-cijfer" :class="{ 'is-aan': kol[k].som === 1 }">{{ kol[k].som }}</text>
        </g>
        <!-- overdracht naar links -->
        <g v-if="klaar(k)">
          <path :d="`M${x - 54},190 H${x - 126}`" class="ok-draad is-aan" />
          <circle :cx="x - 90" cy="190" r="15" class="ok-lamp" :class="{ 'is-aan': kol[k].cout === 1 }" />
          <text :x="x - 90" y="196" text-anchor="middle" class="ok-lampcijfer">{{ kol[k].cout }}</text>
        </g>
      </g>
      <!-- overdracht erin, rechts -->
      <g v-if="bInvoer">
        <path d="M790,190 H754" class="ok-draad" :class="{ 'is-aan': oin0 === 1 }" />
        <circle cx="800" cy="190" r="15" class="ok-lamp" :class="{ 'is-aan': oin0 === 1 }" />
        <text x="800" y="196" text-anchor="middle" class="ok-lampcijfer">{{ oin0 }}</text>
      </g>
      <text x="800" y="164" text-anchor="middle" class="ok-klein ok-rij">in</text>
      <text x="34" y="164" text-anchor="middle" class="ok-klein ok-rij" v-if="klaar(3)">uit</text>
    </svg>
    <p class="ok-tekst">{{ regel }}</p>
  </div>
</template>

<style>
.ok svg { display: block; max-width: 100%; height: auto; margin-top: 0; }
.ok-rij { font-size: 20px; font-weight: 700; fill: var(--c-forest); }
.ok-klein { font-size: 16px; }
.ok-dun { font-weight: 400; fill: var(--c-moss); }
.ok-bit { fill: var(--c-sage); stroke: var(--c-forest); stroke-width: 2; transition: fill 0.3s ease; }
.ok-bit.is-aan { fill: var(--c-forest); }
.ok-cijfer { font-size: 24px; font-weight: 700; fill: var(--c-ink); transition: fill 0.3s ease; }
.ok-cijfer.is-aan { fill: var(--c-cream); }
.ok-draad { fill: none; stroke: var(--c-sage); stroke-width: 4; }
.ok-draad.is-aan { stroke: var(--c-moss); stroke-width: 5; }
.ok-opt { fill: var(--c-cream); stroke: var(--c-forest); stroke-width: 2; stroke-dasharray: 8 6; transition: fill 0.3s ease; }
.ok-opt.is-klaar { fill: var(--c-sage); stroke-dasharray: none; }
.ok-type { font-size: 36px; font-weight: 700; fill: var(--c-moss); }
.ok-type.is-klaar { fill: var(--c-ink); }
.ok-lamp { fill: var(--c-cream); stroke: var(--c-forest); stroke-width: 3; transition: fill 0.3s ease; }
.ok-lamp.is-aan { fill: var(--c-sunflower); }
.ok-lampcijfer { font-size: 18px; font-weight: 700; fill: var(--c-ink); }
.ok-draai.is-uit, .ok-rij.is-uit { opacity: 0; }
.slidev-layout p.ok-tekst { font-size: var(--t-body); min-height: 1.6em; margin-top: 4px; }
</style>
