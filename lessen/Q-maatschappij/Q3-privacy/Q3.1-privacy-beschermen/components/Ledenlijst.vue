<script setup lang="ts">
/**
 * De gelekte ledenlijst van zwemclub De Brasem (12 leden, zonder namen).
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 3` (modus zoek of grover)
 * of `clicks: 1` (modus homogeen) op de slide.
 *
 *  modus="zoek"     klik 1, 2, 3: een feit over Noor erbij; de rijen die niet passen worden vaag.
 *  modus="grover"   klik 1: postcode grover, klik 2: ook geboortejaar grover, klik 3: ook geslacht weg.
 *                   Rechts: de kleinste groep (k), hoeveel leden een eigen rij hebben, welke vragen
 *                   de club nog kan beantwoorden.
 *  modus="homogeen" na stap 3; klik 1 markeert de groep van drie waar iedereen dezelfde bijzonderheid heeft.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ modus?: 'zoek' | 'grover' | 'homogeen' }>(), { modus: 'grover' })
const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))

interface Lid { jaar: number; post: string; g: 'm' | 'v'; med: string }
const leden: Lid[] = [
  { jaar: 2012, post: '7412', g: 'v', med: 'geen' },
  { jaar: 2010, post: '7421', g: 'v', med: 'diabetes' },
  { jaar: 2011, post: '7412', g: 'v', med: 'astma' }, // Noor
  { jaar: 2013, post: '7411', g: 'v', med: 'geen' },
  { jaar: 2010, post: '7411', g: 'm', med: 'geen' },
  { jaar: 2012, post: '7411', g: 'm', med: 'geen' },
  { jaar: 2011, post: '7421', g: 'v', med: 'diabetes' },
  { jaar: 2012, post: '7412', g: 'm', med: 'astma' },
  { jaar: 2010, post: '7422', g: 'v', med: 'diabetes' },
  { jaar: 2011, post: '7412', g: 'm', med: 'geen' },
  { jaar: 2010, post: '7412', g: 'm', med: 'geen' },
  { jaar: 2011, post: '7411', g: 'v', med: 'geen' },
]

const stap = computed(() => (props.modus === 'grover' ? Math.min(klik.value, 3) : props.modus === 'homogeen' ? 3 : 0))
const toon = (l: Lid) => ({
  jaar: stap.value >= 2 ? (l.jaar <= 2011 ? '2010 of 2011' : '2012 of 2013') : String(l.jaar),
  post: stap.value >= 1 ? l.post.slice(0, 3) + '*' : l.post,
  g: stap.value >= 3 ? 'weg' : l.g === 'v' ? 'meisje' : 'jongen',
})
const sleutel = (l: Lid) => Object.values(toon(l)).join('|')
const groepsgrootte = computed(() => {
  const n: Record<string, number> = {}
  leden.forEach((l) => { n[sleutel(l)] = (n[sleutel(l)] ?? 0) + 1 })
  return leden.map((l) => n[sleutel(l)])
})
const k = computed(() => Math.min(...groepsgrootte.value))
const eigen = computed(() => groepsgrootte.value.filter((x) => x === 1).length)

// zoek: feiten over Noor
const feiten = [
  { t: 'geboren in 2011', f: (l: Lid) => l.jaar === 2011 },
  { t: 'postcode 7412', f: (l: Lid) => l.post === '7412' },
  { t: 'een meisje', f: (l: Lid) => l.g === 'v' },
]
const passend = computed(() => leden.map((l) => feiten.slice(0, klik.value).every((x) => x.f(l))))
const aantalPast = computed(() => passend.value.filter(Boolean).length)

const vragen = [
  { t: 'Hoeveel leden wonen in postcode 7411?', ok: (s: number) => s < 1 },
  { t: 'Hoeveel leden zijn in 2013 geboren?', ok: (s: number) => s < 2 },
  { t: 'Hoeveel meisjes zijn er?', ok: (s: number) => s < 3 },
  { t: 'Hoeveel leden hebben diabetes?', ok: () => true },
]
const homoRij = (l: Lid) => props.modus === 'homogeen' && klik.value >= 1 && l.jaar <= 2011 && l.post.startsWith('742')
</script>

<template>
  <div class="ll">
    <table class="ll-tabel">
      <thead>
        <tr><th>Rij</th><th>Geboortejaar</th><th>Postcode</th><th>Geslacht</th><th>Bijzonderheid</th><th v-if="modus !== 'zoek'">Groep</th></tr>
      </thead>
      <tbody>
        <tr
          v-for="(l, i) in leden" :key="i"
          :class="{
            'is-uniek': modus === 'grover' && groepsgrootte[i] === 1,
            'is-vaag': modus === 'zoek' && klik > 0 && !passend[i],
            'is-raak': modus === 'zoek' && klik === 3 && passend[i],
            'is-homo': homoRij(l),
          }"
        >
          <td>{{ i + 1 }}</td>
          <td>{{ toon(l).jaar }}</td>
          <td>{{ toon(l).post }}</td>
          <td :class="{ 'll-weg': toon(l).g === 'weg' }">{{ toon(l).g === 'weg' ? '' : toon(l).g }}</td>
          <td>{{ l.med }}</td>
          <td v-if="modus !== 'zoek'" class="ll-groep">{{ groepsgrootte[i] }}</td>
        </tr>
      </tbody>
    </table>

    <div v-if="modus === 'zoek'" class="ll-paneel">
      <b class="ll-kop">Wat je weet over Noor</b>
      <div v-for="(x, i) in feiten" :key="i" class="ll-feit" :class="{ 'is-aan': klik > i }">{{ x.t }}</div>
      <div class="ll-groot"><span>{{ klik === 0 ? 12 : aantalPast }}</span> {{ (klik === 0 ? 12 : aantalPast) === 1 ? 'rij past' : 'rijen passen' }}</div>
    </div>

    <div v-else-if="modus === 'grover'" class="ll-paneel">
      <div class="ll-groot"><span>{{ k }}</span> kleinste groep (k)</div>
      <div class="ll-groot"><span>{{ eigen }}</span> {{ eigen === 1 ? 'lid' : 'leden' }} met een eigen rij</div>
      <b class="ll-kop">Dit kan de club nog vragen</b>
      <div v-for="(v, i) in vragen" :key="i" class="ll-vraag" :class="{ 'is-weg': !v.ok(stap) }">{{ v.t }}</div>
    </div>

    <div v-else class="ll-paneel">
      <div class="ll-groot"><span>{{ k }}</span> kleinste groep (k)</div>
      <div class="ll-uitleg" :class="{ 'is-aan': klik >= 1 }">Wie in 742* woont en in 2010 of 2011 is geboren: diabetes. Ook met k = 3.</div>
    </div>
  </div>
</template>

<style>
.ll { display: grid; grid-template-columns: 560px 1fr; gap: 26px; align-items: start; }
.ll-tabel { border-collapse: collapse; font-size: 17px; margin-top: 0 !important; width: 560px; }
.ll-tabel th { font-size: 15px; font-weight: 900; color: var(--c-moss); padding: 2px 10px 4px 0 !important; white-space: nowrap; }
.ll-tabel td { padding: 2px 10px 2px 0 !important; line-height: 1.15; border-bottom: 1px solid var(--c-sage); white-space: nowrap; }
.ll-tabel tr.is-uniek td { background: var(--c-sunflower); }
.ll-tabel tr.is-vaag td, .ll-tabel tr.is-vaag td:first-child { color: var(--c-muted); font-style: italic; }
.ll-tabel tr.is-uniek td, .ll-tabel tr.is-raak td, .ll-tabel tr.is-homo td, .ll-tabel tr.is-uniek td:first-child, .ll-tabel tr.is-raak td:first-child, .ll-tabel tr.is-homo td:first-child { color: var(--c-ink); }
.ll-tabel tr.is-raak td { background: var(--c-sunflower); font-weight: 900; }
.ll-tabel tr.is-homo td { background: var(--c-sunflower); }
.ll-tabel td:first-child { color: var(--c-moss); width: 36px; padding-left: 6px !important; }
.ll-tabel td { transition: opacity 0.3s, background 0.3s; }
.ll-weg { color: var(--c-moss); }
.ll-groep { font-weight: 900; color: var(--c-forest); }
.ll-paneel { display: flex; flex-direction: column; gap: 10px; }
.ll-kop { font-size: 18px; color: var(--c-moss); margin-top: 6px; }
.ll-groot { font-size: 22px; line-height: 1.15; }
.ll-groot span { font-size: 44px; font-weight: 900; color: var(--c-forest); margin-right: 8px; }
.ll-feit { font-size: 21px; padding: 6px 12px; border-radius: var(--r-sm); box-shadow: inset 0 0 0 2px var(--c-sage); color: var(--c-moss); }
.ll-feit.is-aan { background: var(--c-forest); color: var(--c-cream); box-shadow: none; }
.ll-vraag { font-size: 19px; line-height: 1.2; }
.ll-vraag.is-weg { text-decoration: line-through; color: var(--c-muted); }
.ll-uitleg { font-size: 22px; line-height: 1.25; padding: 10px 14px; border-radius: var(--r-sm); background: var(--c-sunflower); color: var(--c-ink); opacity: 0; transition: opacity 0.3s; }
.ll-uitleg.is-aan { opacity: 1; }
@media (prefers-reduced-motion: reduce) { .ll-tabel td, .ll-uitleg { transition: none; } }
@container dia (max-width: 700px) {
.ll { grid-template-columns: 1fr; gap: 16px; }
.ll-tabel { width: 100%; font-size: 16px; }
.ll-tabel th { font-size: 16px; padding-right: 6px !important; }
.ll-tabel td { padding-right: 6px !important; }
.ll-tabel td:first-child { width: auto; padding-left: 2px !important; }
}
@container dia (max-width: 700px) {
.ll-tabel { letter-spacing: -0.02em; }
.ll-tabel th { font-weight: 700; padding-right: 3px !important; }
.ll-tabel td { padding-right: 3px !important; }
.ll-tabel td:first-child { padding-left: 0 !important; }
}
</style>
