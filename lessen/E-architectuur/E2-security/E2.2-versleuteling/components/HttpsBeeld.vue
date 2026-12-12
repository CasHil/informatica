<script setup lang="ts">
/**
 * HTTP en HTTPS in één beeld, vijf stappen. Stap 0: alles in gewone tekst, de meeluisteraar leest mee.
 * Stap 1 tot en met 3: browser en server spreken een sleutel af met het hangslot-idee.
 * Stap 4: alles gaat versleuteld. Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4`.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, $clicks.value ?? 0))

const midden = ['POST /inloggen wachtwoord=zomer', 'open slot van de server', 'kistje met sessiesleutel, op slot', 'niets nieuws onderweg', 'x9f#Qk2 Lp0 vR7 aZ4 Tw1 m8Ys']
const ziet = [
  'alles, ook het wachtwoord',
  'een open slot: dat is niet erg',
  'een kistje op slot: hij krijgt het niet open',
  'niets bruikbaars',
  'onleesbare tekens',
]
const titel = ['HTTP: gewone tekst', 'HTTPS stap 1: de server geeft zijn slot', 'HTTPS stap 2: de browser stuurt een sleutel', 'HTTPS stap 3: beide hebben dezelfde sleutel', 'HTTPS stap 4: alles versleuteld']
const sleutelBrowser = computed(() => stap.value >= 2)
const sleutelServer = computed(() => stap.value >= 3)
</script>

<template>
  <div class="hb">
    <div class="hb-laag is-top">toepassingslaag</div>
    <div class="hb-doos" style="left: 0">
      browser
      <span v-if="sleutelBrowser" class="hb-sl">sessiesleutel</span>
    </div>
    <div class="hb-doos is-server" style="left: 720px">
      server
      <span v-if="sleutelServer" class="hb-sl">sessiesleutel</span>
    </div>
    <div class="hb-lijn" />
    <div class="hb-laag is-mid">logische laag: pakketjes onderweg</div>
    <div class="hb-pak" :class="{ 'is-dicht': stap >= 2 }">{{ midden[stap] }}</div>
    <div class="hb-mee">De meeluisteraar ziet: <b>{{ ziet[stap] }}</b></div>
    <p class="hb-titel">{{ titel[stap] }}</p>
  </div>
</template>

<style>
.hb { position: relative; width: 880px; height: 350px; margin-top: 4px; }
.hb-doos {
  position: absolute; top: 40px; width: 160px; height: 110px;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px;
  font-size: 26px; font-weight: 900; color: var(--c-cream); background: var(--c-forest); border-radius: var(--r-sm);
}
.hb-sl { font-size: 17px; font-weight: 700; padding: 2px 8px; color: var(--c-ink); background: var(--c-sunflower); border-radius: 4px; }
.hb-lijn { position: absolute; top: 94px; left: 160px; width: 560px; height: 4px; background: var(--c-sage); }
.hb-laag { position: absolute; font-size: 18px; color: var(--c-moss); width: 560px; text-align: center; left: 160px; }
.hb-laag.is-top { top: 0; left: 0; width: 200px; text-align: left; }
.hb-laag.is-mid { top: 104px; }
.hb-pak {
  position: absolute; top: 134px; left: 220px; width: 440px; padding: 10px 12px; text-align: center;
  font-family: var(--f-mono); font-size: 20px; font-weight: 700; background: var(--c-sage); border-radius: var(--r-sm);
}
.hb-pak.is-dicht { background: var(--c-sunflower); }
.hb-mee { position: absolute; top: 215px; left: 0; width: 880px; font-size: 24px; }
.slidev-layout p.hb-titel { position: absolute; top: 275px; left: 0; font-size: 22px; font-weight: 700; color: var(--c-forest); }
@container dia (max-width: 700px) {
  .hb { width: 100%; height: 410px; }
  .hb-doos { width: 120px; font-size: 24px; }
  .hb-doos.is-server { left: auto !important; right: 0; }
  .hb-sl { font-size: 16px; }
  .hb-lijn { left: 120px; width: calc(100% - 240px); }
  .hb-laag { left: 0; width: 100%; }
  .hb-laag.is-top { width: 200px; }
  .hb-pak { left: 0; width: 100%; box-sizing: border-box; font-size: 18px; }
  .hb-mee { width: 100%; top: 225px; font-size: 22px; }
  .slidev-layout p.hb-titel { top: 340px; font-size: 20px; width: 100%; margin: 0; }
}
</style>
