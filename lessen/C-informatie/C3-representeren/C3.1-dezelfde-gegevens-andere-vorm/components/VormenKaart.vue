<script setup lang="ts">
/**
 * Dezelfde vier leerlingen in vier representaties: twee lijsten, een dictionary, een lijst van
 * dictionaries en een tekstbestand. Elke klik markeert in alle vier tegelijk een gegeven.
 * Een representatie die dat gegeven niet bewaart, krijgt een stippellijn-label.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 3` op de slide.
 *
 * Standaard: klik 1 = de klassen, klik 2 = alles van Noor, klik 3 = de cijfers.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Stap { soort?: 'n' | 'k' | 'c'; wie?: number }
const props = withDefaults(defineProps<{ stappen?: Stap[] }>(), {
  stappen: () => [{}, { soort: 'k' }, { wie: 2 }, { soort: 'c' }],
})
const { $clicks } = useSlideContext()
const stap = computed(() => props.stappen[Math.min(Math.max(0, $clicks.value ?? 0), props.stappen.length - 1)])
const soortNaam: Record<string, string> = { n: 'naam', k: 'klas', c: 'cijfer' }

// ‹n1:Sam› = de naam van leerling 1; k = klas, c = cijfer.
const vormen = [
  {
    titel: 'Twee lijsten',
    soorten: ['n', 'c'],
    regels: [
      'namen = ["‹n1:Sam›", "‹n2:Noor›", "‹n3:Daan›", "‹n4:Yara›"]',
      'cijfers = [‹c1:7.5›, ‹c2:6.0›, ‹c3:5.0›, ‹c4:8.5›]',
    ],
  },
  {
    titel: 'Dictionary',
    soorten: ['n', 'c'],
    regels: [
      'cijfers = {',
      '  "‹n1:Sam›": ‹c1:7.5›, "‹n2:Noor›": ‹c2:6.0›,',
      '  "‹n3:Daan›": ‹c3:5.0›, "‹n4:Yara›": ‹c4:8.5›}',
    ],
  },
  {
    titel: 'Lijst van dictionaries',
    soorten: ['n', 'k', 'c'],
    regels: [
      'leerlingen = [',
      '  {"naam": "‹n1:Sam›", "klas": "‹k1:4B›", "cijfer": ‹c1:7.5›},',
      '  {"naam": "‹n2:Noor›", "klas": "‹k2:4A›", "cijfer": ‹c2:6.0›},',
      '  {"naam": "‹n3:Daan›", "klas": "‹k3:4B›", "cijfer": ‹c3:5.0›},',
      '  {"naam": "‹n4:Yara›", "klas": "‹k4:4A›", "cijfer": ‹c4:8.5›},',
      ']',
    ],
  },
  {
    titel: 'Tekstbestand',
    soorten: ['n', 'k', 'c'],
    regels: ['‹n1:Sam›;‹k1:4B›;‹c1:7.5›', '‹n2:Noor›;‹k2:4A›;‹c2:6.0›', '‹n3:Daan›;‹k3:4B›;‹c3:5.0›', '‹n4:Yara›;‹k4:4A›;‹c4:8.5›'],
  },
]

function delen(regel: string) {
  const uit: { t: string; soort?: string; wie?: number }[] = []
  const re = /‹([nkc])(\d):([^›]*)›/g
  let laatste = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(regel))) {
    if (m.index > laatste) uit.push({ t: regel.slice(laatste, m.index) })
    uit.push({ t: m[3], soort: m[1], wie: Number(m[2]) })
    laatste = re.lastIndex
  }
  if (laatste < regel.length) uit.push({ t: regel.slice(laatste) })
  return uit
}
const aan = (d: { soort?: string; wie?: number }) =>
  !!d.soort && ((stap.value.soort && d.soort === stap.value.soort) || (stap.value.wie && d.wie === stap.value.wie))
const mist = (v: { soorten: string[] }) => !!stap.value.soort && !v.soorten.includes(stap.value.soort)
</script>

<template>
  <div class="vf">
    <div v-for="(v, i) in vormen" :key="i" class="vf-paneel" :class="'vf-p' + (i + 1)">
      <div class="vf-kop">
        <span class="vf-titel">{{ i + 1 }}. {{ v.titel }}</span>
        <span v-if="mist(v)" class="vf-mist">{{ soortNaam[stap.soort!] }}: niet bewaard</span>
      </div>
      <pre class="vf-code"><template v-for="(r, j) in v.regels" :key="j"><template v-for="(d, k) in delen(r)" :key="k"><span v-if="d.soort" :class="{ 'vf-aan': aan(d) }">{{ d.t }}</span><template v-else>{{ d.t }}</template></template>{{ '\n' }}</template></pre>
    </div>
  </div>
</template>

<style>
.vf { display: grid; grid-template-columns: 1.45fr 1fr; gap: 14px 16px; margin-top: 6px; }
.vf-p3, .vf-p4 { grid-row: 2; }
.vf-paneel { background: var(--c-track); border-radius: var(--r-sm); padding: 8px 14px; min-width: 0; }
.vf-kop { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; min-height: 26px; }
.vf-titel { font-weight: 900; font-size: 18px; color: var(--c-forest); }
.vf-mist { font-size: 18px; color: var(--c-forest); border: 2px dashed var(--c-forest); border-radius: 4px; padding: 0 8px; }
.slidev-layout pre.vf-code { margin: 4px 0 0; padding: 0; background: transparent; font-family: var(--f-mono); font-size: 16px; line-height: 1.4; white-space: pre; overflow: hidden; }
.vf-aan { background: var(--c-sunflower); border-radius: 3px; padding: 0 2px; margin: 0 -2px; }
@container dia (max-width: 700px) { .vf-paneel { grid-column: 1; } .vf-p3, .vf-p4 { grid-row: auto; } .slidev-layout pre.vf-code { white-space: pre-wrap; overflow-wrap: anywhere; } .vf-kop { flex-wrap: wrap; } }
</style>
