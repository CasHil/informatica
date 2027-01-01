<script setup lang="ts">
/**
 * Van waarneming naar probleem: één notitie van de test wordt stap voor stap een bruikbaar
 * probleem: wat de gebruiker deed, verwachtte en wat er gebeurde, de vuistregel, de ernst
 * en een verbetering. Het beeld hangt alleen af van het kliknummer. Zet `clicks: 6` op de slide.
 *
 *   <Notitie />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const k = computed(() => Math.max(0, $clicks.value ?? 0))
const rijen = [
  { kop: 'Wat deed ze?', tekst: 'Ze moest een dag kiezen, wachtte tien seconden en typte 4.' },
  { kop: 'Wat verwachtte ze?', tekst: 'Niet te hoeven raden welk getal bij welke dag hoort.' },
  { kop: 'Wat gebeurde er?', tekst: 'Het programma vroeg een getal en zei niet welke dag 1 is. Ze wist niet of 4 donderdag was.' },
  { kop: 'Vuistregel', tekst: 'Regel 2: spreek de taal van de gebruiker.' },
  { kop: 'Ernst', tekst: '2, klein. Elke keer, weinig schade, je kunt het niet goed controleren.' },
  { kop: 'Verbetering', tekst: 'Vraag naar ma, di, wo, do, vr, za of zo en toon de naam in de lijst.' },
]
</script>

<template>
  <div class="nt">
    <div class="nt-bron">
      <b>Notitie van de notulist</b>
      <span>10:42 Ria aarzelt bij "Dag (1-7)". Zegt: "Maandag is één, denk ik. Of begint het op zondag?" Typt 4.</span>
    </div>
    <div class="nt-rijen">
      <div v-for="(r, i) in rijen" :key="i" class="nt-rij" :class="{ 'is-zichtbaar': k > i, 'is-nu': k === i + 1 }">
        <b>{{ r.kop }}</b><span>{{ r.tekst }}</span>
      </div>
    </div>
  </div>
</template>

<style>
.nt { display: flex; flex-direction: column; gap: 10px; margin-top: 0; }
.nt-bron { background: var(--c-sage); border-radius: var(--r-sm); padding: 10px 18px; display: flex; flex-direction: column; gap: 2px; font-size: 20px; line-height: 1.2; }
.nt-bron b { font-size: 16px; color: var(--c-forest); }
.nt-rijen { display: flex; flex-direction: column; gap: 4px; }
.nt-rij { display: grid; grid-template-columns: 230px 1fr; gap: 14px; font-size: 20px; line-height: 1.15; padding: 4px 14px; border-radius: 6px; opacity: 0; transform: translateY(-6px); transition: opacity 0.3s, transform 0.3s; }
.nt-rij b { color: var(--c-forest); }
.nt-rij.is-zichtbaar { opacity: 1; transform: none; background: var(--c-track); }
.nt-rij.is-nu { background: var(--c-sunflower); }
</style>
