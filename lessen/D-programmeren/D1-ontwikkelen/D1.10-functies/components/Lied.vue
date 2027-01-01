<script setup lang="ts">
/**
 * Het lied met het refrein: eerst als programma vol kopieerwerk, daarna met een functie.
 * Het beeld hangt alleen af van het kliknummer.
 *
 * Standen:
 *   0  het programma met drie keer hetzelfde refrein
 *   1  de regel die anders moet, licht op drie plekken op
 *   2  de drie gelijke blokken zijn gemarkeerd
 *   3  hetzelfde lied met een functie: het blok staat er nog één keer
 *   4  de regel die anders moet, staat nu op één plek
 *
 *   <Lied />                 clicks: 2   (stand 0, 1, 2)
 *   <Lied :start="2" />      clicks: 2   (stand 2, 3, 4)
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ start?: number }>(), { start: 0 })
const { $clicks } = useSlideContext()
const stand = computed(() => Math.min(4, Math.max(0, props.start + ($clicks.value ?? 0))))

const refrein = ['print("Wij typen door,")', 'print("wij testen door,")', 'print("tot het werkt!")']
const coupletten = ['print("Maandag om half negen")', 'print("Een fout op regel tien")', 'print("Nog een keer proberen")']

interface Regel { tekst: string; blok: boolean; doel: boolean }
const oud: Regel[] = coupletten.flatMap(c => [
  { tekst: c, blok: false, doel: false },
  ...refrein.map((r, i) => ({ tekst: r, blok: true, doel: i === 2 })),
])
const nieuw: Regel[] = [
  { tekst: 'def refrein():', blok: true, doel: false },
  ...refrein.map((r, i) => ({ tekst: `    ${r}`, blok: true, doel: i === 2 })),
  { tekst: '', blok: false, doel: false },
  ...coupletten.flatMap(c => [
    { tekst: c, blok: false, doel: false },
    { tekst: 'refrein()', blok: false, doel: false },
  ]),
]
const regels = computed(() => (stand.value >= 3 ? nieuw : oud))
const toonBlok = computed(() => stand.value === 2 || stand.value === 3)
const toonDoel = computed(() => stand.value === 1 || stand.value === 4)

const bij = computed(() => [
  { getal: '12', tekst: 'regels, en veel kopieerwerk' },
  { getal: '3', tekst: 'plekken om één regel te veranderen' },
  { getal: '3', tekst: 'keer precies hetzelfde blok' },
  { getal: '1', tekst: 'keer het blok, met een naam erop' },
  { getal: '1', tekst: 'plek om de regel te veranderen' },
][stand.value])

function kleur(regel: string) {
  const veilig = regel.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  return veilig
    .split(/("[^"]*")/)
    .map((d, i) => (i % 2 ? `<span class="lied-tekst">${d}</span>` : d.replace(/\b(def)\b/g, '<b>$1</b>')))
    .join('')
}
</script>

<template>
  <div class="lied">
    <div class="lied-code">
      <div
        v-for="(r, i) in regels"
        :key="`${stand >= 3}-${i}`"
        class="lied-regel"
        :class="{ 'is-blok': toonBlok && r.blok, 'is-doel': toonDoel && r.doel }"
      >
        <span class="lied-nr">{{ i + 1 }}</span>
        <span v-html="kleur(r.tekst) || '&nbsp;'" />
      </div>
    </div>
    <div class="lied-bij">
      <span class="lied-getal">{{ bij.getal }}</span>
      <span class="lied-uitleg">{{ bij.tekst }}</span>
    </div>
  </div>
</template>

<style>
.lied {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: 40px;
  align-items: center;
  margin-top: 4px;
}
.lied-code {
  font-family: var(--f-mono);
  font-size: 18px;
  line-height: 1.5;
  background: var(--c-track);
  border-radius: var(--r-sm);
  padding: 10px 0;
  min-height: 344px;
}
.lied-regel {
  display: flex;
  white-space: pre;
  padding-right: 14px;
  border-left: 5px solid transparent;
  transition: background-color 0.3s ease, border-color 0.3s ease;
}
.lied-regel.is-blok { background: var(--c-sage); border-left-color: var(--c-forest); }
.lied-regel.is-doel { background: var(--c-sunflower); border-left-color: var(--c-ink); font-weight: 700; }
.lied-nr {
  width: 2.2em;
  text-align: right;
  padding-right: 0.8em;
  color: var(--c-forest);
  flex: none;
}
.lied-code b { color: var(--c-forest); }
.lied-tekst { color: var(--c-moss); }
.lied-regel.is-blok .lied-tekst { color: var(--c-forest); }
.lied-regel.is-doel .lied-tekst { color: var(--c-ink); }
.lied-bij { display: flex; flex-direction: column; }
.lied-getal { font-size: 150px; font-weight: 900; line-height: 0.9; color: var(--c-forest); }
.lied-uitleg { font-size: 26px; font-weight: 700; line-height: 1.2; margin-top: 10px; max-width: 300px; }
</style>
