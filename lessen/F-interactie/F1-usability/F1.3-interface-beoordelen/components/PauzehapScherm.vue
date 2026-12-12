<script setup lang="ts">
/**
 * Een scherm van Pauzehap, een verzonnen bestel-app van een schoolkantine. Bewust met problemen:
 * zie lesplan F1.3. Het scherm is dom: de ouder (Pauzehap.vue) bepaalt wat erop staat en wat
 * een tik doet. `s` kiest het scherm: 0 menu, 1 mand, 2 afhalen, 3 betalen.
 * Met `beter` krijgt scherm 3 het overzicht en de beveiliging tegen dubbel betalen.
 */
interface Regel { naam: string; prijs: number; n: number }

const props = defineProps<{
  s: number
  live?: boolean
  badge: number
  mand: Regel[]
  tijd: string
  melding: string
  betaald: number
  totaalAfgeschreven: number
  hulp: boolean
  beter?: boolean
}>()
const emit = defineEmits<{
  (e: 'voegtoe', naam: string): void
  (e: 'ga', s: number): void
  (e: 'leeg'): void
  (e: 'tijd', t: string): void
  (e: 'verder'): void
  (e: 'betaal'): void
  (e: 'hulp'): void
  (e: 'gisteren'): void
}>()

const producten = [
  { naam: 'Tosti M-3', prijs: 2.5 },
  { naam: 'Broodje B-12', prijs: 3 },
  { naam: 'Sap 25cl C', prijs: 1.2 },
]
const euro = (x: number) => `€ ${x.toFixed(2).replace('.', ',')}`
const totaal = () => props.mand.reduce((t, r) => t + r.prijs * r.n, 0)
const klik = (f: () => void) => { if (props.live) f() }
</script>

<template>
  <div class="ps">
    <!-- 0 menu -->
    <template v-if="s === 0">
      <div class="ps-balk"><b>Pauzehap</b><button class="ps-knop ps-klein" @click.stop="klik(() => emit('ga', 1))">Mand ({{ badge }})</button></div>
      <p class="ps-actie">SUPERDEAL! Mix&amp;Match 3B: 2 voor 1 (zie voorwaarden)</p>
      <button class="ps-knop ps-vol" @click.stop="klik(() => emit('gisteren'))">Zelfde als gisteren</button>
      <div v-for="p in producten" :key="p.naam" class="ps-rij">
        <span>{{ p.naam }}<small>{{ euro(p.prijs) }}</small></span>
        <button class="ps-knop ps-klein" @click.stop="klik(() => emit('voegtoe', p.naam))">Voeg toe</button>
      </div>
      <button class="ps-link" @click.stop="klik(() => emit('hulp'))">Hulp</button>
      <p v-if="hulp" class="ps-hulp">Handleiding.pdf, 64 pagina’s</p>
    </template>
    <!-- 1 mand -->
    <template v-else-if="s === 1">
      <div class="ps-balk"><button class="ps-link" @click.stop="klik(() => emit('ga', 0))">‹ Terug</button><b>Mand</b></div>
      <div v-for="r in mand" :key="r.naam" class="ps-rij"><span>{{ r.naam }} × {{ r.n }}</span><span>{{ euro(r.prijs * r.n) }}</span></div>
      <p v-if="!mand.length" class="ps-leeg">De mand is leeg.</p>
      <div class="ps-twee">
        <button class="ps-knop ps-vol ps-stil" @click.stop="klik(() => emit('leeg'))">Mand legen</button>
        <button class="ps-knop ps-vol" @click.stop="klik(() => emit('ga', 2))">Verder</button>
      </div>
    </template>
    <!-- 2 afhalen -->
    <template v-else-if="s === 2">
      <div class="ps-balk"><button class="ps-link" @click.stop="klik(() => emit('ga', 1))">‹ Terug</button><b>Afhalen</b></div>
      <label class="ps-veld">Afhaaltijd
        <input :value="tijd" :readonly="!live" type="text" @input="emit('tijd', ($event.target as HTMLInputElement).value)" @click.stop />
      </label>
      <p class="ps-fout">{{ melding }}&nbsp;</p>
      <div class="ps-twee"><span class="ps-leegvak" /><button class="ps-knop ps-vol" @click.stop="klik(() => emit('verder'))">Verder</button></div>
    </template>
    <!-- 3 betalen -->
    <template v-else>
      <div class="ps-balk"><button class="ps-link" @click.stop="klik(() => emit('ga', 2))">‹ Terug</button><b>Betalen</b></div>
      <template v-if="!beter">
        <p class="ps-tekst">Afhalen om {{ tijd || '10:25' }}</p>
        <button class="ps-knop ps-vol ps-groot" @click.stop="klik(() => emit('betaal'))">Betaal</button>
        <p v-if="betaald" class="ps-ok">Afgeschreven: {{ euro(totaalAfgeschreven) }}</p>
      </template>
      <template v-else>
        <div v-for="r in mand" :key="r.naam" class="ps-rij"><span>{{ r.naam }} × {{ r.n }}</span><span>{{ euro(r.prijs * r.n) }}</span></div>
        <div class="ps-rij ps-som"><b>Totaal</b><b>{{ euro(totaal()) }}</b></div>
        <p class="ps-tekst">Afhalen om {{ tijd || '10:25' }}</p>
        <button class="ps-knop ps-vol ps-groot" :class="{ 'ps-uit': betaald > 0 }" :disabled="betaald > 0" @click.stop="klik(() => emit('betaal'))">{{ betaald > 0 ? 'Betaald' : `Betaal ${euro(totaal())}` }}</button>
      </template>
    </template>
  </div>
</template>

<style>
.ps { position: relative; width: 280px; height: 390px; box-sizing: border-box; padding: 12px 14px; background: #fff; color: var(--c-ink); border: 3px solid var(--c-forest); border-radius: 18px; font-size: 16px; line-height: 1.25; overflow: hidden; display: flex; flex-direction: column; gap: 9px; }
.ps-balk { display: flex; justify-content: space-between; align-items: center; font-size: 19px; padding-bottom: 6px; border-bottom: 2px solid var(--c-sage); }
.ps-knop { font: inherit; font-weight: 700; color: var(--c-cream); background: var(--c-forest); border: 0; border-radius: 8px; padding: 6px 10px; cursor: default; }
.ps-knop.ps-klein { font-size: 14px; padding: 4px 9px; }
.ps-knop.ps-vol { width: 100%; text-align: center; }
.ps-knop.ps-stil { background: var(--c-sunflower); color: var(--c-ink); }
.ps-knop.ps-groot { font-size: 20px; padding: 12px; margin-top: 8px; }
.ps-knop.ps-uit { background: var(--c-sage); color: var(--c-moss); }
.ps-link { font: inherit; font-size: 16px; color: var(--c-moss); background: none; border: 0; padding: 0; text-align: left; text-decoration: underline; cursor: default; }
.ps-rij { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
.ps-rij small { display: block; font-size: 13px; color: var(--c-moss); }
.ps-som { border-top: 2px solid var(--c-forest); padding-top: 6px; }
.ps p { margin: 0; }
.ps-actie { background: var(--c-sunflower); padding: 6px 8px; border-radius: 6px; font-weight: 700; font-size: 14px; }
.ps-twee { display: flex; gap: 8px; margin-top: auto; }
.ps-leegvak { flex: 1; }
.ps-veld { display: flex; flex-direction: column; gap: 4px; font-size: 16px; }
.ps-veld input { font: inherit; padding: 6px 8px; border: 2px solid var(--c-sage); border-radius: 6px; color: var(--c-ink); background: #fff; }
.ps-fout { font-weight: 900; min-height: 20px; }
.ps-tekst { font-size: 17px; }
.ps-ok { font-weight: 700; color: var(--c-moss); }
.ps-hulp { font-size: 14px; color: var(--c-moss); }
.ps-leeg { color: var(--c-moss); }
.live .ps-knop, .live .ps-link { cursor: pointer; }
@container dia (max-width: 700px) {
  .ps-knop { min-height: 36px; }
  .ps-knop.ps-klein { padding: 4px 10px; font-size: 16px; }
  .ps-link { padding: 8px 0; }
  .ps-rij small, .ps-hulp { font-size: 16px; line-height: 1.1; }
  .ps-actie { font-size: 16px; }
}
</style>
