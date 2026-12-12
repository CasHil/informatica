<script setup lang="ts">
/**
 * Drie lagen losse gegevens over één verzonnen persoon (Daan) vullen een weekoverzicht en een kaart.
 * Klik 0: alleen het rooster. Klik 1: plus plekken. Klik 2: plus aankopen.
 * Klik 3: de kaart toont wat je kunt afleiden (het profiel). Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 3` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const c = computed(() => $clicks.value ?? 0)

const dagen = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo']
const delen = ['ochtend', 'middag', 'avond', 'nacht']

// laag 1 = rooster, 2 = plekken, 3 = aankopen
interface Chip { laag: number; t: string }
const cel: Record<string, Chip[]> = {
  'ma-ochtend': [{ laag: 1, t: 'les' }], 'ma-middag': [{ laag: 1, t: 'les' }],
  'di-ochtend': [{ laag: 1, t: 'les' }], 'di-middag': [{ laag: 1, t: 'les' }],
  'wo-ochtend': [{ laag: 1, t: 'les' }],
  'do-ochtend': [{ laag: 1, t: 'les' }], 'do-middag': [{ laag: 1, t: 'les' }],
  'vr-ochtend': [{ laag: 1, t: 'les' }], 'vr-middag': [{ laag: 1, t: 'les' }],
  'ma-nacht': [{ laag: 2, t: 'Oostwijk' }], 'di-nacht': [{ laag: 2, t: 'Oostwijk' }],
  'wo-nacht': [{ laag: 2, t: 'Oostwijk' }], 'do-nacht': [{ laag: 2, t: 'Oostwijk' }],
  'vr-nacht': [{ laag: 2, t: 'Oostwijk' }], 'za-nacht': [{ laag: 2, t: 'Oostwijk' }],
  'zo-nacht': [{ laag: 2, t: 'Oostwijk' }],
  'wo-avond': [{ laag: 2, t: 'sporthal' }, { laag: 3, t: 'sportdrank' }],
  'do-avond': [{ laag: 2, t: 'praktijk' }, { laag: 3, t: 'zalf' }],
  'vr-avond': [{ laag: 2, t: 'ver weg' }, { laag: 3, t: 'concertkaartje' }],
  'za-middag': [{ laag: 2, t: 'centrum' }, { laag: 3, t: 'sportschoenen' }],
}
const zie = (d: string, p: string) => (cel[`${d}-${p}`] ?? []).filter((x) => x.laag <= c.value + 1)

interface Rij { laag: number; k: string; w: string }
const kaart: Rij[] = [
  { laag: 1, k: 'school', w: 'Lindehof, 4 havo' },
  { laag: 1, k: 'les uit', w: 'wo 12:30' },
  { laag: 2, k: 'slaapt in', w: 'Oostwijk' },
  { laag: 2, k: 'wo avond', w: 'sporthal' },
  { laag: 2, k: 'vr avond', w: 'ver weg' },
  { laag: 3, k: 'koopt', w: 'sportspullen, zalf' },
]
const afgeleid = [
  'Woont in Oostwijk',
  'Sport, met blessure',
  'Vr avond waarschijnlijk weg',
]
const rijen = computed(() => kaart.filter((r) => r.laag <= c.value + 1))
const namen = ['Rooster', 'Plekken', 'Aankopen']
</script>

<template>
  <div class="dl">
    <div class="dl-links">
      <div class="dl-tabel">
        <div class="dl-hoek" />
        <div v-for="p in delen" :key="p" class="dl-kop">{{ p }}</div>
        <template v-for="d in dagen" :key="d">
          <div class="dl-dag">{{ d }}</div>
          <div v-for="p in delen" :key="d + p" class="dl-cel">
            <span v-for="(ch, i) in zie(d, p)" :key="i" class="dl-chip" :class="`l${ch.laag}`">{{ ch.t }}</span>
          </div>
        </template>
      </div>
      <p class="dl-leg">
        <span v-for="(n, i) in namen" :key="n" class="dl-chip" :class="[`l${i + 1}`, { 'is-uit': c + 1 < i + 1 }]">{{ n }}</span>
      </p>
    </div>
    <div class="dl-kaart">
      <div class="dl-titel">Daan (verzonnen)</div>
      <div v-for="r in rijen" :key="r.k + r.w" class="dl-rij" :class="{ 'is-gedimd': c >= 3 }">
        <span class="dl-k">{{ r.k }}</span><span class="dl-w">{{ r.w }}</span>
      </div>
      <div v-if="c >= 3" class="dl-af">
        <div class="dl-aftitel">Afgeleid</div>
        <div v-for="a in afgeleid" :key="a" class="dl-afrij">{{ a }}</div>
      </div>
    </div>
  </div>
</template>

<style>
.dl { display: grid; grid-template-columns: 560px 1fr; gap: 28px; align-items: start; }
.dl-tabel { display: grid; grid-template-columns: 38px repeat(4, 1fr); gap: 3px; }
.dl-kop { font-size: 15px; font-weight: 700; color: var(--c-moss); text-align: center; }
.dl-dag { font-size: 17px; font-weight: 900; color: var(--c-forest); display: flex; align-items: center; }
.dl-cel { background: #F3EDDD; border-radius: 4px; min-height: 38px; padding: 2px; display: flex; flex-wrap: wrap; gap: 2px; align-content: center; justify-content: center; }
.dl-chip { font-size: 14px; line-height: 1.2; padding: 1px 6px; border-radius: 4px; animation: dl-in 0.3s ease both; white-space: nowrap; }
.dl-chip.l1 { background: var(--c-forest); color: var(--c-cream); }
.dl-chip.l2 { background: var(--c-moss); color: var(--c-cream); }
.dl-chip.l3 { background: var(--c-sunflower); color: var(--c-ink); }
.dl-chip.is-uit { background: transparent; color: #5F5D84; outline: 1px dashed #5F5D84; text-decoration: line-through; }
.slidev-layout p.dl-leg { margin-top: 8px; display: flex; gap: 8px; font-size: 16px; }
.dl-kaart { background: #F3EDDD; border-radius: var(--r-sm); padding: 12px 16px; }
.dl-titel { font-weight: 900; font-size: 22px; color: var(--c-forest); margin-bottom: 4px; }
.dl-rij { display: flex; justify-content: space-between; gap: 10px; font-size: 18px; padding: 2px 0; border-top: 1px solid var(--c-sage); animation: dl-in 0.3s ease both; }
.dl-rij.is-gedimd, .dl-rij.is-gedimd .dl-k { color: #5F5D84; text-decoration: line-through; }
.dl-k { color: var(--c-moss); }
.dl-w { font-weight: 700; text-align: right; }
.dl-af { margin-top: 8px; }
.dl-aftitel { font-weight: 900; font-size: 18px; color: var(--c-forest); }
.dl-afrij { background: var(--c-sunflower); color: var(--c-ink); font-weight: 700; font-size: 17px; border-radius: 4px; padding: 2px 8px; margin-top: 3px; animation: dl-in 0.3s ease both; }
@keyframes dl-in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .dl-chip, .dl-rij, .dl-afrij { animation: none; } }
@container dia (max-width: 700px) {
  .dl { grid-template-columns: 1fr; gap: 16px; }
  .dl-tabel { grid-template-columns: 30px repeat(4, 1fr); gap: 2px; }
  .dl-kop { font-size: 16px; }
  .dl-dag { font-size: 16px; }
  .dl-chip { font-size: 16px; padding: 0 4px; }
  .slidev-layout p.dl-leg { flex-wrap: wrap; }
  .dl-rij { font-size: 18px; }
}
</style>
