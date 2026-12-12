<script setup lang="ts">
/**
 * Terugkijken op een gebruikerstest van het verzonnen programma Kluslijst (Daan en Yara, tester Ria).
 * Links het scherm van het programma, rechts wat Ria zegt. Per klik één stap erbij.
 * Op de laatste klik staan de vijf momenten waarop Ria vastliep onder elkaar, genummerd.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 10` op de slide.
 *
 *   <Testrun />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Stap = { regels: { t: string; m?: number }[]; wie: string; zegt: string }

const MENU = 't = toevoegen, a = afvinken, l = lijst, s = stoppen'
const stappen: Stap[] = [
  { regels: [{ t: '=== Kluslijst ===' }, { t: MENU }, { t: 'Keuze: ' }], wie: 'Ria', zegt: 'Taak 1: de klus "was ophangen" op donderdag zetten. Even kijken. Toevoegen, dat staat in het menu.' },
  { regels: [{ t: 'Keuze: toevoegen' }, { t: 'Onbekende keuze.', m: 1 }, { t: MENU }, { t: 'Keuze: ' }], wie: 'Ria', zegt: 'Oh. Alleen de letter? Ik las "toevoegen" en typte dat.' },
  { regels: [{ t: 'Keuze: t' }, { t: 'Klus: was ophangen' }, { t: 'Dag (1-7): ', m: 2 }], wie: 'Ria', zegt: 'Een getal van één tot zeven. Maandag is één, denk ik. Of begint het op zondag?' },
  { regels: [{ t: 'Dag (1-7): 4' }, { t: 'Toegevoegd.' }, { t: MENU }, { t: 'Keuze: l' }, { t: '1. was ophangen (4)', m: 3 }], wie: 'Ria', zegt: 'Vier dan maar. En in de lijst staat vier. Dat is donderdag, hoop ik.' },
  { regels: [{ t: MENU }, { t: 'Keuze: a' }, { t: 'Nummer: ' }], wie: 'Ria', zegt: 'Taak 2: afvinken. Welk nummer? Dat is toch de naam van de klus?' },
  { regels: [{ t: 'Nummer: was ophangen' }, { t: 'Traceback (most recent call last):' }, { t: "ValueError: invalid literal for int() with base 10: 'was ophangen'", m: 4 }], wie: 'Ria', zegt: 'Oei. Heb ik iets kapotgemaakt?' },
  { regels: [{ t: "ValueError: invalid literal for int() with base 10: 'was ophangen'" }, { t: '(het programma is gestopt)' }, { t: '=== Kluslijst ===' }, { t: MENU }, { t: 'Keuze: l' }, { t: '(de lijst is leeg)', m: 5 }], wie: 'Ria', zegt: 'Daan start hem opnieuw. Mijn klus is weg. Moet ik alles opnieuw typen?' },
  { regels: [{ t: '(de lijst is leeg)' }], wie: 'Daan', zegt: 'Vond je het duidelijk?' },
  { regels: [{ t: '(de lijst is leeg)' }], wie: 'Ria', zegt: 'Ja hoor, ging prima.' },
]
const MAX = stappen.length // 9 stappen; klik 10 toont de momenten

const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))
const nu = computed(() => Math.min(klik.value, MAX))
const toon = computed(() => klik.value > MAX)
const huidig = computed(() => (nu.value === 0 ? null : stappen[nu.value - 1]))
const regels = computed(() => (toon.value
  ? stappen.flatMap((s) => s.regels).filter((r) => r.m)
  : huidig.value ? huidig.value.regels : []))
</script>

<template>
  <div class="tr">
    <div class="tr-term">
      <div class="tr-balk">{{ toon ? 'De momenten op het scherm' : 'Scherm van Ria' }}</div>
      <div class="tr-regels">
        <div v-for="(r, i) in regels" :key="nu + '-' + i" class="tr-regel" :class="{ 'is-moment': toon && r.m }">
          <span class="tr-tekst">{{ r.t }}</span>
          <span v-if="toon && r.m" class="tr-stip">{{ r.m }}</span>
        </div>
      </div>
    </div>
    <div class="tr-zij">
      <div v-if="huidig" :key="nu" class="tr-bel" :class="{ 'is-maker': huidig.wie === 'Daan' }">
        <b>{{ huidig.wie }}</b>
        <span>{{ huidig.zegt }}</span>
      </div>
      <div v-else class="tr-bel is-leeg"><span>Daan zit ernaast en zegt niets.</span></div>
      <div class="tr-teller" :class="{ 'is-zichtbaar': toon }">
        <b>5</b><span>momenten waarop Ria vastliep. Daan verwachtte er 0.</span>
      </div>
    </div>
  </div>
</template>

<style>
.tr { display: grid; grid-template-columns: 560px 1fr; gap: 28px; margin-top: 14px; align-items: start; }
.tr-term { background: var(--c-forest-deep); color: var(--c-cream); border-radius: var(--r-sm); overflow: hidden; }
.tr-balk { background: var(--c-forest); font-size: 16px; font-weight: 700; padding: 6px 14px; }
.tr-regels { padding: 12px 14px; height: 330px; display: flex; flex-direction: column; justify-content: flex-end; gap: 2px; }
.tr-regel { font-family: var(--f-mono); font-size: 17px; line-height: 1.3; display: flex; justify-content: space-between; gap: 10px; border-radius: 4px; padding: 1px 4px; }
.tr-tekst { white-space: pre-wrap; word-break: break-word; }
.tr-regel.is-moment { background: var(--c-sunflower); color: var(--c-ink); }
.tr-stip { flex: none; width: 24px; height: 24px; border-radius: 50%; background: var(--c-ink); color: var(--c-cream); font-family: var(--f-sans); font-size: 15px; font-weight: 900; display: grid; place-items: center; }
.tr-zij { display: flex; flex-direction: column; gap: 22px; }
.tr-bel { background: #F3EDDD; border-radius: var(--r-sm); padding: 16px 20px; min-height: 140px; font-size: 26px; line-height: 1.25; display: flex; flex-direction: column; gap: 6px; animation: tr-in 0.3s; }
.tr-bel b { font-size: 18px; color: var(--c-forest); }
.tr-bel.is-maker { background: var(--c-sage); }
.tr-bel.is-leeg { color: var(--c-moss); }
.tr-teller { display: flex; align-items: baseline; gap: 14px; opacity: 0; transition: opacity 0.4s; font-size: 22px; }
.tr-teller.is-zichtbaar { opacity: 1; }
.tr-teller b { font-size: 64px; font-weight: 900; color: var(--c-forest); line-height: 1; }
@keyframes tr-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }

/* Telefoon: het scherm boven de bel; regels breken af. */
@container dia (max-width: 700px) {
  .tr { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .tr-regel { font-size: 16px; }
  .tr-regels { height: 300px; }
  .tr-bel { font-size: 22px; min-height: 0; }
  .tr-stip { font-size: 16px; }
  .tr-zij { gap: 12px; }
}
</style>
