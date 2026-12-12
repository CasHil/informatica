<script setup lang="ts">
/**
 * Pauzehap: een verzonnen bestel-app van een schoolkantine, bewust met acht problemen.
 * Drie standen:
 *   modus="live"   de docent (of een leerling) bedient de app. Taak: bestel een tosti en haal hem
 *                  om 10:25 op. Hangt niet aan het kliknummer.
 *   modus="onthul" vier schermen naast elkaar; elke klik zet een nummer bij een probleem en toont
 *                  welke vuistregel erbij hoort. Zet `clicks: 8` op de slide.
 *   modus="beter"  scherm 4 voor en na de verbetering van het ergste probleem. Zet `clicks: 3`.
 * De drie delen van de verbetering op de slide zijn tekst; het beeld hangt alleen af van het kliknummer.
 *
 *   <Pauzehap modus="live" />
 */
import { computed, ref } from 'vue'
import { useSlideContext } from '@slidev/client'
import PauzehapScherm from './PauzehapScherm.vue'

const props = withDefaults(defineProps<{ modus?: 'live' | 'onthul' | 'beter' }>(), { modus: 'live' })

interface Regel { naam: string; prijs: number; n: number }
const prijzen: Record<string, number> = { 'Tosti M-3': 2.5, 'Broodje B-12': 3, 'Sap 25cl C': 1.2 }

// toestand van de live-versie
const s = ref(0)
const mand = ref<Regel[]>([])
const badge = ref(0)
const tijd = ref('')
const melding = ref('')
const betaald = ref(0)
const hulp = ref(false)
const totaalAf = computed(() => betaald.value * mand.value.reduce((t, r) => t + r.prijs * r.n, 0))

function voegtoe(naam: string) {
  const r = mand.value.find((x) => x.naam === naam)
  if (r) r.n++
  else mand.value.push({ naam, prijs: prijzen[naam], n: 1 })
}
function ga(nieuw: number) {
  if (nieuw === 1) badge.value = mand.value.reduce((t, r) => t + r.n, 0)
  s.value = nieuw
}
function verder() {
  if (/^\d{1,2}:\d{2}$/.test(tijd.value.trim())) {
    melding.value = ''
    s.value = 3
  } else {
    melding.value = 'Fout E-12'
    tijd.value = ''
  }
}
function opnieuw() {
  s.value = 0; mand.value = []; badge.value = 0; tijd.value = ''; melding.value = ''; betaald.value = 0; hulp.value = false
}
function gisteren() {
  mand.value = [{ naam: 'Tosti M-3', prijs: 2.5, n: 1 }, { naam: 'Sap 25cl C', prijs: 1.2, n: 1 }]
  ga(1)
}

// onthul-stand
const probleem = [
  { s: 0, x: 262, y: 154, regel: 1, tekst: 'Je tikt op Voeg toe en je ziet niets gebeuren. Het getal bij Mand blijft 0.' },
  { s: 0, x: 120, y: 168, regel: 2, tekst: 'Tosti M-3, Broodje B-12, Sap 25cl C: namen van de keuken, niet van de gebruiker.' },
  { s: 0, x: 264, y: 58, regel: 8, tekst: 'Een reclamebalk boven de producten, met woorden die niemand begrijpt.' },
  { s: 0, x: 70, y: 297, regel: 10, tekst: 'Hulp is een pdf van 64 pagina’s.' },
  { s: 1, x: 22, y: 336, regel: 3, tekst: 'Mand legen wist alles. Geen vraag vooraf, geen Ongedaan maken, naast Verder.' },
  { s: 2, x: 140, y: 133, regel: 9, tekst: 'Je typt 10.25 met een punt: "Fout E-12" en het veld is leeg. Wat moet er anders?' },
  { s: 3, x: 240, y: 63, regel: 6, tekst: 'Je ziet niet wat je bestelde en niet wat het kost. Je moet het onthouden.' },
  { s: 3, x: 258, y: 122, regel: 5, tekst: 'Betaal schrijft meteen af. Tik je twee keer, dan betaal je twee keer.' },
]
const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))
const zichtbaar = computed(() => (props.modus === 'onthul' ? Math.min(klik.value, probleem.length) : 0))
const laatste = computed(() => (zichtbaar.value > 0 ? probleem[zichtbaar.value - 1] : null))

// vaste toestand voor de onthul- en beter-stand
const tijden = ['', '', '', '10:25']
const vastMand: Regel[] = [{ naam: 'Tosti M-3', prijs: 2.5, n: 1 }, { naam: 'Broodje B-12', prijs: 3, n: 1 }]
const melds = ['', '', 'Fout E-12', '']

// beter-stand
const stap = computed(() => (props.modus === 'beter' ? Math.min(klik.value, 3) : 0))
const na = computed(() => stap.value >= 2)
const naTikBetaald = computed(() => (stap.value >= 2 ? 1 : 0))
</script>

<template>
  <!-- live -->
  <div v-if="modus === 'live'" class="pz pz-live live">
    <PauzehapScherm :s="s" live :badge="badge" :mand="mand" :tijd="tijd" :melding="melding" :betaald="betaald" :totaal-afgeschreven="totaalAf" :hulp="hulp"
      @voegtoe="voegtoe" @ga="ga" @leeg="mand = []" @tijd="tijd = $event" @verder="verder" @betaal="betaald++" @hulp="hulp = !hulp" @gisteren="gisteren" />
    <div class="pz-zij">
      <p class="pz-taak">Taak: bestel een tosti en haal hem om 10:25 op.</p>
      <p class="les-bijschrift">Scherm {{ s + 1 }} van 4.</p>
      <button class="les-knop is-stil" @click.stop="opnieuw">Opnieuw beginnen</button>
    </div>
  </div>

  <!-- onthul -->
  <div v-else-if="modus === 'onthul'" class="pz pz-onthul">
    <div class="pz-rij">
      <div v-for="i in 4" :key="i" class="pz-vak">
        <div class="pz-schaal">
          <PauzehapScherm :s="i - 1" :badge="0" :mand="vastMand" :tijd="tijden[i - 1]" :melding="melds[i - 1]" :betaald="0" :totaal-afgeschreven="0" :hulp="false" />
          <template v-for="(p, j) in probleem" :key="j">
            <span v-if="p.s === i - 1 && j < zichtbaar" class="pz-merk" :class="{ 'is-nu': j === zichtbaar - 1 }" :data-n="j + 1" :style="{ left: p.x + 'px', top: p.y + 'px' }">{{ j + 1 }}</span>
          </template>
        </div>
      </div>
    </div>
    <p class="pz-leg">
      <template v-if="laatste"><b>{{ zichtbaar }}. Regel {{ laatste.regel }}:</b> {{ laatste.tekst }}</template>
      <template v-else>Vier schermen van één app. Hoeveel problemen zie je?</template>
    </p>
  </div>

  <!-- beter -->
  <div v-else class="pz pz-beter">
    <div class="pz-vak pz-groot">
      <div class="pz-schaal">
        <PauzehapScherm :s="3" :badge="0" :mand="vastMand" tijd="10:25" melding="" :betaald="0" :totaal-afgeschreven="0" :hulp="false" />
        <span v-if="stap === 0" class="pz-merk" style="left: 258px; top: 122px">!</span>
      </div>
      <p class="les-bijschrift">Nu</p>
    </div>
    <p v-if="stap >= 1" class="pz-pijl">naar</p>
    <div v-if="stap >= 1" class="pz-vak pz-groot">
      <div class="pz-schaal">
        <PauzehapScherm :s="3" beter :badge="0" :mand="vastMand" tijd="10:25" melding="" :betaald="naTikBetaald" :totaal-afgeschreven="0" :hulp="false" />
      </div>
      <p class="les-bijschrift">{{ na ? 'Na de eerste tik' : 'Voor de eerste tik' }}</p>
    </div>
    <div v-if="stap >= 3" class="pz-drie">
      <p><b>Probleem</b> Betalen zonder overzicht, twee tikken is twee keer betalen.</p>
      <p><b>Verandering</b> Overzicht en totaal erbij, knop is uit na de eerste tik.</p>
      <p><b>Wat de gebruiker ziet</b> Het bedrag op de knop, daarna "Betaald".</p>
    </div>
  </div>
</template>

<style>
.pz { display: flex; gap: 36px; align-items: flex-start; }
.pz-live { gap: 50px; }
.pz-zij { max-width: 400px; }
.slidev-layout p.pz-taak { font-size: 28px; font-weight: 900; margin: 0 0 14px; }
.pz-onthul { flex-direction: column; gap: 10px; }
.pz-rij { display: flex; gap: 12px; }
.pz-vak { width: 208px; height: 290px; }
.pz-schaal { position: relative; width: 280px; height: 390px; transform: scale(0.74); transform-origin: top left; }
.pz-merk {
  position: absolute; width: 34px; height: 34px; margin: -17px 0 0 -17px; border-radius: 50%;
  background: var(--c-forest); color: var(--c-cream); font-size: 20px; font-weight: 900;
  display: flex; align-items: center; justify-content: center; border: 3px solid var(--c-cream);
  animation: pz-in 0.3s ease both;
}
.pz-merk.is-nu { background: var(--c-sunflower); color: var(--c-ink); }
.slidev-layout p.pz-leg { font-size: 24px; line-height: 1.25; margin: 0; min-height: 66px; }
.pz-beter { align-items: flex-start; gap: 20px; }
.pz-beter .pz-groot { width: 215px; height: 296px; }
.pz-beter .pz-schaal { transform: scale(0.76); height: 296px; width: 213px; }
.pz-pijl { align-self: center; font-size: 22px; font-weight: 900; color: var(--c-forest); }
.pz-drie { max-width: 300px; }
.slidev-layout .pz-drie p { font-size: 20px; line-height: 1.25; margin: 0 0 10px; }
.pz-drie b { display: block; color: var(--c-forest); }
@keyframes pz-in { from { transform: scale(0.3); opacity: 0; } to { transform: none; opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .pz-merk { animation: none; } }
@container dia (max-width: 700px) {
  /* de telefoonschermen worden op ware grootte getoond, onder elkaar: de tekst erin blijft leesbaar */
  .pz-live { flex-direction: column; gap: 16px; align-items: center; }
  .pz-zij { max-width: none; }
  .slidev-layout p.pz-taak { font-size: 24px; }
  .pz-onthul .pz-rij { flex-direction: column; align-items: center; gap: 10px; }
  .pz-vak { width: 280px; height: 390px; }
  .pz-schaal { transform: none; }
  .pz-beter { flex-direction: column; align-items: center; }
  .pz-beter .pz-groot { width: 280px; height: 420px; }
  .pz-beter .pz-schaal { transform: none; height: 390px; width: 280px; }
  .pz-pijl { align-self: center; }
  .pz-drie { max-width: none; }
  .slidev-layout p.pz-leg { font-size: 22px; min-height: 120px; }
  /* de tekst op de schermen is hier groter: de nummers staan op dezelfde hoogte, maar rechts naast het scherm, zodat ze geen tekst bedekken */
  .pz-merk { left: calc(100% + 30px) !important; }
  .pz-merk[data-n="2"] { margin-top: 22px; }
}
</style>
