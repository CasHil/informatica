<script setup lang="ts">
/**
 * Een afleiding stap voor stap, met links de regels van strings (⇒) en rechts de
 * ontleedboom die er bij elke stap een tak bij krijgt. Eén klik per regel.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks:` op de slide gelijk
 * aan het aantal stappen. In elke stap wordt het meest linkse symbool vervangen
 * dat bij de regel hoort.
 *
 * <Ontleedboom start="SOM" :nt="['SOM', 'CIJFER']" :stappen="[{ regel: 'SOM → CIJFER' }]" />
 *
 * - `boom`: toon de ontleedboom (standaard ja); zet op false om alleen de afleiding te tonen.
 * - `regels`: toon bij elke afleidingsstap de regel die is gebruikt (standaard ja).
 * - `afleiding`: toon de rijen met strings links van de boom (standaard ja).
 * - `alles`: toon altijd het eindresultaat (dan is geen `clicks:` nodig).
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Knoop { id: number; sym: string; nt: boolean; kids: Knoop[]; geboren: number; diepte: number; x: number; y: number; open: number }

const props = withDefaults(defineProps<{
  start?: string
  nt: string[]
  stappen: { regel: string }[]
  boom?: boolean
  regels?: boolean
  afleiding?: boolean
  /** Toon altijd de hele afleiding en boom, los van het kliknummer. */
  alles?: boolean
}>(), { start: 'SOM', boom: true, regels: true, afleiding: true, alles: false })

const { $clicks } = useSlideContext()
const k = computed(() => (props.alles ? props.stappen.length : Math.min($clicks.value ?? 0, props.stappen.length)))
const isNt = (s: string) => props.nt.includes(s)

const model = computed(() => {
  let nid = 0
  const wortel: Knoop = { id: nid++, sym: props.start, nt: isNt(props.start), kids: [], geboren: 0, diepte: 0, x: 0, y: 0, open: -1 }
  let front: Knoop[] = [wortel]
  const alle: Knoop[] = [wortel]
  const rijen: { tekens: string[]; regel: string }[] = [{ tekens: [props.start], regel: '' }]
  props.stappen.forEach((st, i) => {
    const [l, r] = st.regel.split('→').map((s) => s.trim())
    const idx = front.findIndex((n) => n.sym === l && n.nt)
    const ouder = front[idx]
    ouder.open = i + 1
    ouder.kids = r.split(/\s+/).map((sym) => {
      const n: Knoop = { id: nid++, sym, nt: isNt(sym), kids: [], geboren: i + 1, diepte: ouder.diepte + 1, x: 0, y: 0, open: -1 }
      alle.push(n)
      return n
    })
    front = [...front.slice(0, idx), ...ouder.kids, ...front.slice(idx + 1)]
    rijen.push({ tekens: front.map((n) => n.sym), regel: st.regel })
  })
  // posities: bladeren van links naar rechts, ouders in het midden van hun kinderen
  let blad = 0
  const plaats = (n: Knoop) => {
    if (n.kids.length === 0) { n.x = blad++; return }
    n.kids.forEach(plaats)
    n.x = (n.kids[0].x + n.kids[n.kids.length - 1].x) / 2
  }
  plaats(wortel)
  const diepte = Math.max(...alle.map((n) => n.diepte))
  const lijnen: { van: Knoop; naar: Knoop }[] = []
  alle.forEach((n) => n.kids.forEach((c) => lijnen.push({ van: n, naar: c })))
  return { rijen, alle, lijnen, bladeren: blad, diepte }
})

// Smal scherm: smallere kolommen en een boom die precies op het scherm past; de letters groeien mee als hij toch krimpt (op 960 breed: de oude maten).
const stageBreedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => stageBreedte.value < 700)
const DX = computed(() => (smal.value ? 56 : 104))
const DY = 66
const breedte = computed(() => Math.max(1, model.value.bladeren) * DX.value + 30)
const fs = computed(() => (smal.value ? Math.max(16, Math.ceil(16.5 / Math.min(1, (stageBreedte.value - 40) / breedte.value))) : 22))
const hoogte = computed(() => (model.value.diepte + 1) * DY - 10)
const px = (n: Knoop) => n.x * DX.value + DX.value / 2 + 15
const py = (n: Knoop) => n.diepte * DY + 28
const bw = (n: Knoop) => Math.max(34, n.sym.length * 15 * fs.value / 22 + 18)
</script>

<template>
  <div class="ob" :class="{ 'ob-met-boom': boom }">
    <div v-if="afleiding" class="ob-rijen">
      <div
        v-for="(r, i) in model.rijen"
        :key="i"
        class="ob-rij"
        :class="{ 'is-zichtbaar': i <= k, 'is-nu': i === k }"
      >
        <span class="ob-pijl">{{ i > 0 ? '⇒' : '' }}</span>
        <span class="ob-tekens">
          <span v-for="(s, j) in r.tekens" :key="j" :class="isNt(s) ? 'ob-nt' : 'ob-t'">{{ s }}</span>
        </span>
        <span v-if="regels && !boom && i > 0" class="ob-regel">
          <span v-for="(s, j) in r.regel.split(' ')" :key="j" :class="isNt(s) ? 'ob-nt' : 'ob-t'">{{ s }}</span>
        </span>
      </div>
    </div>
    <svg
      v-if="boom"
      class="ob-boom"
      :viewBox="`0 0 ${breedte} ${hoogte}`"
      :style="{ maxWidth: `${breedte}px`, '--ob-fs': `${fs}px` }"
    >
      <line
        v-for="(l, i) in model.lijnen"
        :key="'l' + i"
        :x1="px(l.van)"
        :y1="py(l.van) + 18"
        :x2="px(l.naar)"
        :y2="py(l.naar) - 18"
        class="ob-lijn"
        :class="{ 'is-zichtbaar': l.naar.geboren <= k }"
      />
      <g
        v-for="n in model.alle"
        :key="n.id"
        class="ob-knoop"
        :class="{ 'is-zichtbaar': n.geboren <= k, 'is-open': !alles && n.nt && n.open === k && k > 0, 'is-nt': n.nt, 'is-blad': !n.nt }"
      >
        <rect :x="px(n) - bw(n) / 2" :y="py(n) - 18" :width="bw(n)" height="36" rx="8" />
        <text :x="px(n)" :y="py(n) + 8" text-anchor="middle">{{ n.sym }}</text>
      </g>
    </svg>
  </div>
</template>

<style>
.ob { display: flex; gap: 24px; align-items: flex-start; margin-top: 10px; }
.ob-rijen { display: flex; flex-direction: column; gap: 2px; min-width: 330px; }
.ob-rij {
  display: grid;
  grid-template-columns: 38px auto 1fr;
  align-items: center;
  min-height: 38px;
  opacity: 0;
  transition: opacity 0.3s ease;
  font-size: 28px;
}
.ob-rij.is-zichtbaar { opacity: 1; color: var(--c-muted); }
.ob-rij.is-zichtbaar .ob-pijl { color: var(--c-muted); }
.ob-rij.is-nu { opacity: 1; color: var(--c-ink); }
.ob-pijl { color: var(--c-moss); font-weight: 900; }
.ob-rij.is-nu .ob-pijl { color: var(--c-moss); }
.ob-tekens { display: flex; gap: 12px; }
.ob-regel { display: flex; gap: 8px; font-size: 22px; margin-left: 40px; }
.ob-nt { font-weight: 900; color: var(--c-forest); }
.ob-t { font-family: var(--f-mono); font-weight: 700; }
.ob-boom { flex: 1; width: 100%; height: auto; }
.ob-lijn { stroke: var(--c-moss); stroke-width: 2.5; opacity: 0; transition: opacity 0.3s ease; }
.ob-lijn.is-zichtbaar { opacity: 1; }
.ob-knoop { opacity: 0; transition: opacity 0.3s ease; }
.ob-knoop.is-zichtbaar { opacity: 1; }
.ob-knoop rect { fill: var(--c-cream); stroke: var(--c-forest); stroke-width: 2.5; }
.ob-knoop.is-blad rect { fill: var(--c-sage); stroke: var(--c-sage); }
.ob-knoop.is-open rect { fill: var(--c-sunflower); stroke: var(--c-sunflower); }
.ob-knoop text { font-size: var(--ob-fs, 22px); font-weight: 900; fill: var(--c-ink); font-family: var(--f-sans); }
.ob-knoop.is-blad text { font-family: var(--f-mono); font-weight: 700; }
@container dia (max-width: 700px) {
  .ob { flex-direction: column; gap: 12px; align-items: stretch; }
  .ob-rijen { min-width: 0; }
  .ob-boom { overflow: visible; }
}
</style>
