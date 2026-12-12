<script setup lang="ts">
/**
 * Een deur met een trekhandvat die je moet duwen, tussen vijf stickers. De klas kiest eerst
 * (trekken of duwen), de docent tikt op het handvat of op de deurplaat en de klas ziet wat er
 * gebeurt. "Betere deur" laat een duwplaat met één bord zien. Hangt niet aan het kliknummer.
 */
import { ref } from 'vue'

const beter = ref(false)
const open = ref(false)
const schud = ref(0)
const tekst = ref('Je wilt naar buiten. Trek je of duw je?')

function trek() {
  if (open.value) return
  schud.value++
  tekst.value = beter.value ? 'Je trekt aan de duwplaat. Niet logisch, dus dat doet bijna niemand.' : 'Je trekt. De deur gaat niet open.'
}
function duw() {
  open.value = true
  tekst.value = 'Je duwt. De deur gaat open.'
}
function opnieuw() {
  open.value = false
  tekst.value = 'Je wilt naar buiten. Trek je of duw je?'
}
function wissel() {
  beter.value = !beter.value
  opnieuw()
}
</script>

<template>
  <div class="dr">
    <div class="dr-deur-wrap">
      <div :key="schud" class="dr-deur" :class="{ 'is-open': open, 'is-schud': schud > 0 && !open }">
        <div v-if="!beter" class="dr-handvat" title="" @click.stop="trek">
          <span /><span />
        </div>
        <div v-else class="dr-plaat" @click.stop="duw">DUWEN</div>
        <template v-if="!beter">
          <span class="dr-sticker" style="top: 14px; left: 14px">Camera in gebruik</span>
          <span class="dr-sticker" style="top: 54px; left: 90px">Rookvrij</span>
          <span class="dr-sticker" style="top: 94px; left: 14px">Open ma tot en met vr</span>
          <span class="dr-sticker" style="top: 134px; left: 70px">Fietsen niet hier</span>
          <span class="dr-sticker dr-klein" style="top: 220px; left: 30px">duwen</span>
        </template>
        <div v-if="!beter" class="dr-vlak" @click.stop="duw" />
      </div>
    </div>
    <div class="dr-rechts">
      <p class="dr-tekst">{{ tekst }}</p>
      <div class="dr-knoppen">
        <button class="les-knop" @click.stop="trek">Trek aan de deur</button>
        <button class="les-knop" @click.stop="duw">Duw tegen de deur</button>
      </div>
      <div class="dr-knoppen">
        <button class="les-knop is-stil" @click.stop="wissel">{{ beter ? 'Eerste deur' : 'Betere deur' }}</button>
        <button class="les-knop is-stil" @click.stop="opnieuw">Opnieuw</button>
      </div>
    </div>
  </div>
</template>

<style>
.dr { display: grid; grid-template-columns: 340px 1fr; gap: 50px; align-items: start; }
.dr-deur-wrap { perspective: 900px; width: 300px; height: 370px; background: var(--c-sage); border-radius: var(--r-sm); padding: 10px; }
.dr-deur {
  position: relative; width: 100%; height: 100%;
  background: var(--c-forest); border-radius: 4px;
  transform-origin: left center; transition: transform 0.7s ease;
}
.dr-deur.is-open { transform: rotateY(-62deg); }
.dr-deur.is-schud { animation: dr-schud 0.35s; }
@keyframes dr-schud { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-6px); } 75% { transform: translateX(6px); } }
.dr-handvat {
  position: absolute; right: 22px; top: 130px; width: 22px; height: 120px;
  background: var(--c-cream); border-radius: 11px; cursor: pointer; z-index: 3;
}
.dr-plaat {
  position: absolute; right: 30px; top: 110px; width: 130px; height: 150px; z-index: 3;
  background: var(--c-moss); color: var(--c-cream); border-radius: var(--r-sm);
  display: flex; align-items: center; justify-content: center;
  font-size: 26px; font-weight: 900; cursor: pointer;
}
.dr-vlak { position: absolute; inset: 0; z-index: 1; cursor: pointer; }
.dr-sticker {
  position: absolute; z-index: 0; font-size: 18px; font-weight: 700; line-height: 1.1;
  background: var(--c-cream); color: var(--c-ink); padding: 3px 8px; border-radius: 3px;
}
.dr-sticker.dr-klein { font-size: 18px; font-weight: 300; background: var(--c-sage); color: var(--c-ink); }
.slidev-layout p.dr-tekst { font-size: 30px; font-weight: 700; min-height: 120px; margin: 0 0 14px; }
.dr-knoppen { display: flex; gap: 12px; margin-bottom: 14px; }
@media (prefers-reduced-motion: reduce) { .dr-deur { transition: none; } .dr-deur.is-schud { animation: none; } }
@container dia (max-width: 700px) {
  .dr { grid-template-columns: 1fr; gap: 16px; }
  .dr-deur-wrap { margin: 0 auto; }
  .slidev-layout p.dr-tekst { font-size: 24px; min-height: 96px; }
  .dr-knoppen { flex-wrap: wrap; }
}
</style>
