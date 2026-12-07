<script setup lang="ts">
/**
 * Een of meer tabellen naast elkaar die per klik veranderen.
 * Eén klik per stap. Het beeld hangt alleen af van het kliknummer; zet `clicks:` op stappen.length - 1.
 *
 *   <TabellenSpoor :tabellen="[
 *       { id: 'lid', naam: 'lid', kolommen: ['lid_id', 'naam', 'team_id'], sleutel: ['lid_id'], verwijst: ['team_id'],
 *         rijen: [[1, 'Yara', 1], [2, 'Sam', 2]] } ]"
 *     :stappen="[
 *       { toon: { lid: { kolommen: ['lid_id', 'naam'] } }, zeg: 'Eerst alleen de attributen.' },
 *       { toon: { lid: { licht: ['team_id'] } }, zeg: 'Nu met de verwijzing.' } ]" />
 *
 * - tabel: `sleutel` onderstreept die kolommen (primaire sleutel), `verwijst` kleurt die kolommen (verwijzing).
 * - stap.toon: per tabel-id die zichtbaar is. `kolommen`: alleen deze kolommen (standaard alle). `rijen`: alleen
 *   deze rij-nummers (vanaf 0; standaard alle). `licht`: kolommen die geel oplichten. `cellen`: [rij, kolom]
 *   paren (rij-nummer vanaf 0, kolomnaam) die geel oplichten. `titel`: eigen kop boven de tabel.
 * - stap.zeg: een zin onder de tabellen.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Tabel { id: string; naam: string; kolommen: string[]; rijen: (string | number)[][]; sleutel?: string[]; verwijst?: string[] }
interface Toon { kolommen?: string[]; rijen?: number[]; licht?: string[]; cellen?: [number, string][]; titel?: string }
interface Stap { toon: Record<string, Toon>; zeg?: string }

const props = defineProps<{ tabellen: Tabel[]; stappen: Stap[] }>()
const { $clicks } = useSlideContext()
const stap = computed(() => props.stappen[Math.min(Math.max(0, $clicks.value ?? 0), props.stappen.length - 1)])

const zichtbaar = computed(() => props.tabellen.filter(t => stap.value.toon[t.id]).map((t) => {
  const s = stap.value.toon[t.id]
  const kol = (s.kolommen ?? t.kolommen).filter(k => t.kolommen.includes(k))
  const idx = kol.map(k => t.kolommen.indexOf(k))
  const rijNrs = s.rijen ?? t.rijen.map((_, i) => i)
  return {
    id: t.id, titel: s.titel ?? t.naam, kol, idx,
    rijen: rijNrs.map(n => ({ n, cellen: t.rijen[n] })),
    licht: s.licht ?? [], cellen: s.cellen ?? [], sleutel: t.sleutel ?? [], verwijst: t.verwijst ?? [],
  }
}))
const isCel = (t: { cellen: [number, string][] }, n: number, k: string) => t.cellen.some(c => c[0] === n && c[1] === k)
</script>

<template>
  <div class="tsp">
    <div class="tsp-rij">
      <div v-for="t in zichtbaar" :key="t.id" class="tsp-blok">
        <p class="tsp-titel">{{ t.titel }}</p>
        <table class="tsp-tabel">
          <thead>
            <tr>
              <th v-for="k in t.kol" :key="k" :class="{ 'is-sleutel': t.sleutel.includes(k), 'is-verwijs': t.verwijst.includes(k), 'is-licht': t.licht.includes(k) }">{{ k }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in t.rijen" :key="r.n">
              <td
                v-for="(k, j) in t.kol" :key="k"
                :class="{ 'is-verwijs': t.verwijst.includes(k), 'is-licht': t.licht.includes(k) || isCel(t, r.n, k) }"
              >{{ r.cellen[t.idx[j]] }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <p class="tsp-zeg">{{ stap.zeg ?? '' }}&nbsp;</p>
  </div>
</template>

<style>
.tsp { margin-top: 4px; }
.tsp-rij { display: flex; flex-wrap: wrap; gap: 14px 24px; align-items: flex-start; }
.slidev-layout p.tsp-titel { margin: 0 0 4px; font-size: 20px; font-weight: 900; color: var(--c-forest); }
.tsp-tabel { border-collapse: collapse; font-size: 17px; }
.slidev-layout .tsp-tabel th, .slidev-layout .tsp-tabel td { padding: 2px 8px; text-align: left; line-height: 1.2; font-size: 17px; transition: background-color 0.3s; }
.slidev-layout .tsp-tabel th { background: var(--c-forest); color: var(--c-cream); font-weight: 700; border: 0; }
.slidev-layout .tsp-tabel td { color: var(--c-ink); border: 0; border-bottom: 1px solid var(--c-sage); background: transparent; }
.slidev-layout .tsp-tabel th.is-sleutel { text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 2px; }
.slidev-layout .tsp-tabel th.is-verwijs { background: var(--c-moss); }
.slidev-layout .tsp-tabel td.is-verwijs { background: var(--c-sage); }
.slidev-layout .tsp-tabel th.is-licht { background: var(--c-sunflower); color: var(--c-ink); }
.slidev-layout .tsp-tabel td.is-licht { background: var(--c-sunflower); font-weight: 700; }
.slidev-layout p.tsp-zeg { font-size: 24px; font-weight: 700; color: var(--c-forest); margin: 12px 0 0; min-height: 32px; }
</style>
