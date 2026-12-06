<script setup lang="ts">
/**
 * Het ontwerpblad van de uitleenlijst: vier vakken die zich per klik vullen.
 * 1 de eisen van de kern, 2 de gegevens, 3 de deeltaken, 4 de functiekaarten.
 * Het is hetzelfde blad als het werkblad van de leerling. Het vak dat net gevuld is,
 * heeft een gele rand. Het beeld hangt alleen af van het kliknummer.
 *
 *   <Ontwerpblad />        zet `clicks: 4` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 4))
const kaarten = [
  { naam: 'vraag_spul', erin: 'niets', eruit: 'één spul' },
  { naam: 'toon_lijst', erin: 'de lijst', eruit: 'niets: laat zien' },
  { naam: 'tel_spullen', erin: 'de lijst, een naam', eruit: 'een getal' },
]
</script>

<template>
  <div class="ob">
    <section class="ob-vak" :class="{ 'is-open': stap >= 1, 'is-nu': stap === 1 }">
      <h4>1 Eisen van de kern</h4>
      <div class="ob-in">
        <p>Het programma …</p>
        <p class="ob-eis"><b>1</b>vraagt wat ik uitleen en aan wie</p>
        <p class="ob-eis"><b>2</b>toont alle spullen met een nummer</p>
        <p class="ob-eis"><b>3</b>zegt hoeveel één persoon van mij heeft</p>
      </div>
    </section>
    <section class="ob-vak" :class="{ 'is-open': stap >= 2, 'is-nu': stap === 2 }">
      <h4>2 Gegevens</h4>
      <div class="ob-in">
        <p>Eén spul is een dictionary:</p>
        <div class="ob-code">{"wat": "boek", "wie": "Noor"}</div>
        <p>Alle spullen: een lijst van zulke dictionaries.</p>
      </div>
    </section>
    <section class="ob-vak" :class="{ 'is-open': stap >= 3, 'is-nu': stap === 3 }">
      <h4>3 Deeltaken</h4>
      <div class="ob-in">
        <div class="ob-wortel">uitleenlijst</div>
        <div class="ob-takken">
          <span>vraag een spul</span><span>toon de lijst</span><span>tel per persoon</span>
        </div>
        <p class="ob-klein">Het menu blijft in het hoofdprogramma.</p>
      </div>
    </section>
    <section class="ob-vak" :class="{ 'is-open': stap >= 4, 'is-nu': stap === 4 }">
      <h4>4 Functiekaarten</h4>
      <div class="ob-in">
        <div class="ob-kaart is-kop"><span>naam</span><span>erin</span><span>eruit</span></div>
        <div v-for="k in kaarten" :key="k.naam" class="ob-kaart">
          <span class="ob-mono">{{ k.naam }}</span><span>{{ k.erin }}</span><span>{{ k.eruit }}</span>
        </div>
      </div>
    </section>
  </div>
</template>

<style>
.ob {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px 14px;
  margin-top: 2px;
}
.ob-vak {
  height: 172px;
  padding: 10px 14px;
  border-radius: var(--r-sm);
  box-shadow: inset 0 0 0 2px var(--c-sage);
  transition: box-shadow 0.3s ease;
  overflow: hidden;
}
.ob-vak.is-nu { box-shadow: inset 0 0 0 4px var(--c-sunflower); }
.slidev-layout .ob-vak h4 {
  font-size: 17px;
  font-weight: 900;
  color: var(--c-moss);
  margin: 0 0 6px;
}
.ob-vak.is-open h4 { color: var(--c-forest); }
.ob-in { opacity: 0; transition: opacity 0.35s ease; }
.ob-vak.is-open .ob-in { opacity: 1; }
.slidev-layout .ob-in p { font-size: 17px; line-height: 1.3; margin: 0 0 4px; max-width: none; }
.slidev-layout .ob-in p.ob-eis { display: flex; gap: 10px; margin: 5px 0; }
.ob-eis b { font-weight: 900; color: var(--c-forest); }
.ob-code {
  font-family: var(--f-mono);
  font-size: 17px;
  background: #EDE5D0;
  border-radius: 4px;
  padding: 6px 10px;
  margin: 4px 0 8px;
  white-space: nowrap;
}
.ob-wortel {
  width: 150px;
  margin: 0 auto 12px;
  padding: 5px 0;
  text-align: center;
  font-size: 17px;
  font-weight: 900;
  color: var(--c-cream);
  background: var(--c-forest);
  border-radius: var(--r-sm);
}
.ob-takken { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.ob-takken span {
  padding: 6px 4px;
  text-align: center;
  font-size: 16px;
  font-weight: 700;
  background: var(--c-sage);
  border-radius: var(--r-sm);
  border-top: 3px solid var(--c-forest);
}
.slidev-layout .ob-in p.ob-klein { font-size: 16px; color: var(--c-moss); margin-top: 10px; }
.ob-kaart {
  display: grid;
  grid-template-columns: 118px 1fr 1fr;
  gap: 8px;
  font-size: 16px;
  line-height: 1.25;
  padding: 5px 0;
  border-bottom: 1px solid var(--c-sage);
}
.ob-kaart.is-kop { font-weight: 900; color: var(--c-moss); padding-top: 0; }
.ob-mono { font-family: var(--f-mono); font-size: 15px; }
</style>
