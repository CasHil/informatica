<script setup lang="ts">
/**
 * Een programma met de hand uitvoeren zoals op papier: links de code met de regel
 * die nu draait, rechts een spoortabel die per klik één regel erbij krijgt.
 * De gedeelde CodeSpoor laat vakjes zien (wat zit er NU in het geheugen); deze tabel
 * bewaart elke ronde, zodat je achteraf het patroon kunt lezen.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   const stappen = [
 *     { regel: 2, rij: 0, cel: { t: 0 }, zeg: '...' },
 *     { regel: 4, rij: 1, cel: { g: 4, 'g > t?': 'ja', t: 4 }, zeg: '...' },
 *     { regel: 8, uit: '10', zeg: '...' },
 *   ]
 *   <SpoorTabel :code="code" :kolommen="['g', 'g > t?', 't']" :rijen="['start', '1', '2']" :stappen="stappen" />
 *
 * Zet `clicks:` op de slide gelijk aan het aantal stappen.
 * - `regel`: de regel die in deze stap wordt uitgevoerd (vanaf 1).
 * - `rij` en `cel`: in welke rij van de tabel (vanaf 0) welke cellen worden ingevuld.
 * - `uit`: tekst die op het scherm komt. `zeg`: de gedachte die de docent uitspreekt.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Stap {
  regel?: number
  rij?: number
  cel?: Record<string, string | number>
  uit?: string
  zeg?: string
}

const props = withDefaults(defineProps<{
  code: string
  kolommen: string[]
  /** De kop van elke rij: 'start', '1', '2', ... */
  rijen: string[]
  stappen: Stap[]
  at?: number
}>(), { at: 1 })

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.stappen.length))
const regels = computed(() => props.code.replace(/\n$/, '').split('\n'))
const huidig = computed(() => (stap.value ? props.stappen[stap.value - 1] : undefined))

/** De tabel na alle stappen tot en met de huidige. */
const tabel = computed(() => {
  const t: Record<string, string | number>[] = props.rijen.map(() => ({}))
  for (const s of props.stappen.slice(0, stap.value)) {
    if (s.rij !== undefined && s.cel) Object.assign(t[s.rij], s.cel)
  }
  return t
})
const uitvoer = computed(() =>
  props.stappen.slice(0, stap.value).filter(s => s.uit !== undefined).map(s => String(s.uit)))

const WOORDEN = /\b(def|return|if|elif|else|while|for|in|not|and|or|True|False|None)\b/g
function kleur(regel: string) {
  const veilig = regel.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  return veilig
    .split(/("[^"]*")/)
    .map((deel, i) => (i % 2 ? `<span class="st-tekst">${deel}</span>` : deel.replace(WOORDEN, '<b>$1</b>')))
    .join('')
}
</script>

<template>
  <div class="st">
    <div class="st-code">
      <div
        v-for="(r, i) in regels"
        :key="i"
        class="st-regel"
        :class="{ 'is-nu': huidig?.regel === i + 1 }"
      >
        <span class="st-nr">{{ i + 1 }}</span>
        <span class="st-bron" v-html="kleur(r) || '&nbsp;'" />
      </div>
    </div>
    <div class="st-rechts">
      <table class="st-tabel">
        <thead>
          <tr>
            <th>ronde</th>
            <th v-for="k in kolommen" :key="k">{{ k }}</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(r, i) in rijen"
            :key="i"
            :class="{ 'is-nu': huidig?.rij === i, 'is-leeg': !Object.keys(tabel[i]).length }"
          >
            <td class="st-ronde">{{ r }}</td>
            <td v-for="k in kolommen" :key="k">
              <span
                class="st-cel"
                :class="{ 'is-nieuw': huidig?.rij === i && huidig?.cel && k in huidig.cel }"
              >{{ tabel[i][k] ?? '' }}</span>
            </td>
          </tr>
        </tbody>
      </table>
      <div class="st-uitvoer">
        <span class="st-kop">Uitvoer</span>
        <span class="st-scherm">{{ uitvoer.join(' ') || '&nbsp;' }}</span>
      </div>
    </div>
    <p class="st-zeg">{{ huidig?.zeg ?? '&nbsp;' }}</p>
  </div>
</template>

<style>
.st {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: 12px 32px;
  margin-top: 2px;
  align-items: start;
}
.st-code {
  font-family: var(--f-mono);
  font-size: 18px;
  line-height: 1.5;
  background: #EDE5D0;
  border-radius: var(--r-sm);
  padding: 10px 0;
}
.st-regel {
  display: flex;
  padding: 0 14px 0 0;
  white-space: pre;
  border-left: 5px solid transparent;
  transition: background-color 0.25s ease, border-color 0.25s ease;
}
.st-regel.is-nu { background: var(--c-sage); border-left-color: var(--c-forest); }
.st-nr {
  width: 2.2em;
  text-align: right;
  padding-right: 0.8em;
  color: var(--c-forest);
  flex: none;
  user-select: none;
}
.st-bron b { font-weight: 700; color: var(--c-forest); }
.st-tekst { color: var(--c-moss); }
.slidev-layout table.st-tabel {
  width: 100%;
  margin-top: 0;
  font-size: 19px;
  border-collapse: collapse;
}
.slidev-layout .st-tabel th,
.slidev-layout .st-tabel td {
  padding: 3px 10px 3px 0;
  height: 36px;
  text-align: center;
  border-bottom: 1px solid var(--c-sage);
}
.slidev-layout .st-tabel th {
  font-family: var(--f-mono);
  font-size: 17px;
  border-bottom: 2px solid var(--c-forest);
}
.slidev-layout .st-tabel th:first-child { font-family: var(--f-sans); }
.slidev-layout .st-tabel td.st-ronde { color: var(--c-moss); font-weight: 700; }
.slidev-layout .st-tabel tr.is-leeg td.st-ronde { color: #625f55; font-weight: 400; }
.st-cel {
  display: inline-block;
  min-width: 2.4em;
  padding: 1px 6px;
  font-family: var(--f-mono);
  font-weight: 700;
  border-radius: var(--r-sm);
  transition: background-color 0.35s ease;
}
.st-cel.is-nieuw { background: var(--c-sunflower); }
.st-uitvoer { display: flex; align-items: center; gap: 12px; margin-top: 12px; }
.st-kop { font-size: 16px; font-weight: 700; color: var(--c-moss); }
.st-scherm {
  flex: 1;
  font-family: var(--f-mono);
  font-size: 18px;
  font-weight: 700;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm);
  padding: 6px 14px;
  min-height: 38px;
}
.slidev-layout p.st-zeg {
  grid-column: 1 / -1;
  font-size: 21px;
  line-height: 1.3;
  min-height: 2.6em;
  margin: 0;
  max-width: none;
}
</style>

<style>
@container dia (max-width: 700px) {
  .st { grid-template-columns: minmax(0, 1fr); }
  .st-code { font-size: 16px; overflow-x: auto; }
  .st-regel { width: max-content; min-width: 100%; box-sizing: border-box; }
  .slidev-layout table.st-tabel { font-size: 18px; }
  .slidev-layout .st-tabel th, .slidev-layout .st-tabel td { padding-right: 4px; }
  .slidev-layout .st-tabel th { font-size: 16px; }
  .st-cel { min-width: 1.8em; padding: 1px 3px; }
  .st-rechts { overflow-x: auto; }
}
</style>
