<script setup lang="ts">
/**
 * Vier back-upopzetten van Studio Lente tegen vijf rampen. Klik 0: de opzetten. Klik 1 tot en met 5:
 * per klik een ramp, met per opzet of de foto's het overleven. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 5` op de slide.
 *
 * Overleven (zie het lesplan): opzet 1 niets; opzet 2 schijf defect en wissen na een week;
 * opzet 3 gestolen tas, defect en brand; opzet 4 alles.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(5, $clicks.value ?? 0))

const opzetten = [
  { naam: '1', tekst: 'Alleen op de laptop' },
  { naam: '2', tekst: 'Elke vrijdag een kopie erbij op een schijf in de laptoptas, altijd aangesloten' },
  { naam: '3', tekst: 'Een cloudmap die alles automatisch bijwerkt' },
  { naam: '4', tekst: 'Elke vrijdag een kopie erbij op een schijf thuis, alleen tijdens het kopiëren aangesloten; elke maand een schijf bij familie' },
]
const rampen = [
  'De tas met laptop wordt gestolen',
  'De opslag in de laptop valt uit',
  'Een map is gewist en je merkt het pas na een week',
  'Ransomware: een virus versleutelt alles en eist losgeld',
  'Brand in het kantoor',
]
/** overleeft[opzet][ramp] */
const overleeft = [
  [false, false, false, false, false],
  [false, true, true, false, false],
  [true, true, false, false, true],
  [true, true, true, true, true],
]
const totaal = (o: number) => overleeft[o].slice(0, klik.value).filter(Boolean).length
</script>

<template>
  <div class="br">
    <div class="br-kop">
      <span />
      <span v-for="(r, j) in rampen" :key="j" class="br-ramp" :class="{ 'is-uit': klik <= j, 'is-nu': klik === j + 1 }">{{ r }}</span>
    </div>
    <div v-for="(o, i) in opzetten" :key="i" class="br-rij">
      <span class="br-opzet"><b>{{ o.naam }}</b>{{ o.tekst }}</span>
      <span
        v-for="(r, j) in rampen" :key="j" class="br-cel"
        :class="{ 'is-uit': klik <= j, 'is-goed': overleeft[i][j], 'is-fout': !overleeft[i][j] }"
      >
        <span class="br-rnaam">{{ r }}</span>
        <span class="br-uitslag">{{ overleeft[i][j] ? 'blijft' : 'weg' }}</span>
      </span>
    </div>
    <div class="br-som" :class="{ 'is-uit': klik < 5 }">
      <span>Overleeft</span>
      <span v-for="(o, i) in opzetten" :key="i">opzet {{ o.naam }}: {{ totaal(i) }} van 5</span>
    </div>
  </div>
</template>

<style>
.br { width: 880px; margin-top: 2px; }
.br-kop, .br-rij { display: grid; grid-template-columns: 290px repeat(5, 1fr); gap: 6px; align-items: stretch; margin-bottom: 6px; }
.br-ramp { font-size: 15px; line-height: 1.15; font-weight: 700; color: var(--c-moss); transition: opacity 0.4s ease; }
.br-ramp.is-uit { opacity: 0; }
.br-ramp.is-nu { color: var(--c-forest); }
.br-opzet { font-size: 17px; line-height: 1.2; padding: 6px 8px; border-left: 6px solid var(--c-sage); display: flex; gap: 8px; align-items: center; }
.br-opzet b { font-size: 26px; color: var(--c-forest); }
.br-cel { display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: 900; border-radius: var(--r-sm); transition: opacity 0.4s ease; }
.br-cel.is-uit { opacity: 0; }
.br-cel.is-goed { background: var(--c-sage); color: var(--c-forest); }
.br-cel.is-fout { background: var(--c-sunflower); color: var(--c-ink); }
.br-som { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; font-size: 18px; font-weight: 700; margin-top: 8px; transition: opacity 0.4s ease; }
.br-som.is-uit { opacity: 0; }
.br-rnaam { display: none; }
@container dia (max-width: 700px) {
  .br { width: 100%; }
  .br-kop { display: none; }
  .br-rij { grid-template-columns: 1fr; margin-bottom: 14px; }
  .br-cel { justify-content: space-between; gap: 12px; padding: 2px 10px; min-height: 34px; text-align: left; }
  .br-rnaam { display: block; font-size: 16px; font-weight: 400; line-height: 1.15; }
  .br-som { grid-template-columns: 1fr; font-size: 18px; }
}
</style>
