<script setup lang="ts">
/**
 * Het beginscherm van de app Flitsfilm (korte filmpjes). Zonder nummers
 * telt de klas zelf de ontwerpkeuzes. Elke klik zet een nummer bij één keuze en toont
 * die keuze rechts. Twee keuzes (7 en 8) zijn dingen die er niet staan. Het beeld
 * hangt alleen af van het kliknummer. Zet `clicks: 8` op de slide en gebruik
 * `:zonder="true"` voor de slide waarop de klas telt.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

defineProps<{ zonder?: boolean }>()

const keuzes = [
  'Het filmpje vult het hele scherm',
  'Het volgende filmpje start vanzelf',
  'Een hartje met een teller: 12.480',
  'Een rood bolletje met een 3 bij het belletje',
  'Het tabblad "Voor jou" staat voorop',
  '"Delen" is groot, "Minder hiervan" klein en grijs',
  'Er staat nergens een klok',
  'Er is geen einde: vegen geeft altijd een nieuw filmpje',
]
const { $clicks } = useSlideContext()
const n = computed(() => Math.min(keuzes.length, Math.max(0, $clicks.value ?? 0)))
const is = (i: number) => n.value >= i
</script>

<template>
  <div class="os">
    <div class="os-telefoon">
      <div class="os-video"><span class="os-onderschrift">Kat valt van kast</span></div>
      <p class="os-tabs"><span>Volgend</span><b>Voor jou</b></p>
      <div class="os-bel"><span class="os-bol">3</span></div>
      <div class="os-rechts">
        <p class="os-hart">♥</p>
        <p class="os-teller">12.480</p>
        <p class="os-delen">Delen</p>
        <p class="os-minder">Minder hiervan</p>
      </div>
      <div class="os-balk"><div class="os-balk-vol" /></div>
      <div class="os-leeg os-leeg-klok" :class="{ 'is-aan': is(7) }" />
      <div class="os-leeg os-leeg-einde" :class="{ 'is-aan': is(8) }" />
      <template v-if="!zonder">
        <span class="os-nr" :class="{ 'is-aan': is(1) }" style="left: 14px; top: 150px">1</span>
        <span class="os-nr" :class="{ 'is-aan': is(2) }" style="left: 210px; top: 300px">2</span>
        <span class="os-nr" :class="{ 'is-aan': is(3) }" style="right: 96px; top: 130px">3</span>
        <span class="os-nr" :class="{ 'is-aan': is(4) }" style="right: 48px; top: 8px">4</span>
        <span class="os-nr" :class="{ 'is-aan': is(5) }" style="left: 112px; top: 64px">5</span>
        <span class="os-nr" :class="{ 'is-aan': is(6) }" style="right: 96px; top: 212px">6</span>
        <span class="os-nr" :class="{ 'is-aan': is(7) }" style="left: 40px; top: 4px">7</span>
        <span class="os-nr" :class="{ 'is-aan': is(8) }" style="left: 14px; top: 344px">8</span>
      </template>
    </div>
    <div v-if="!zonder" class="os-lijst">
      <p class="os-teltotaal">{{ n }}</p>
      <p class="os-label">ontwerpkeuzes</p>
      <p v-if="n > 0" :key="n" class="os-nu"><b>{{ n }}</b> {{ keuzes[n - 1] }}</p>
      <p v-if="n >= 7" class="os-label">Een keuze kan ook zijn: iets weglaten.</p>
    </div>
  </div>
</template>

<style>
.os { display: grid; grid-template-columns: 250px 1fr; gap: 48px; margin-top: 4px; }
@container dia (max-width: 700px) { .os { gap: 28px; } }
.os-telefoon {
  position: relative;
  width: 250px;
  height: 380px;
  box-sizing: border-box;
  border: 3px solid var(--c-forest);
  border-radius: 22px;
  overflow: hidden;
  background: var(--c-sage);
}
.os-video { position: absolute; inset: 0; display: flex; align-items: flex-end; padding: 0 0 52px 14px; }
.os-onderschrift { font-size: 20px; font-weight: 700; color: var(--c-forest); }
.os-telefoon p { margin: 0; }
.slidev-layout .os-telefoon p { margin: 0; }
.os-tabs { position: absolute; top: 40px; left: 14px; right: 0; text-align: left; font-size: 18px; color: var(--c-forest); }
.os-tabs span { margin-right: 14px; font-weight: 300; }
.os-bel { position: absolute; top: 10px; right: 14px; width: 26px; height: 22px; border-radius: 12px 12px 4px 4px; background: var(--c-forest); }
.os-bol {
  position: absolute; top: -8px; right: -10px; width: 20px; height: 20px; border-radius: 50%;
  background: var(--c-cream); color: var(--c-forest); font-size: 16px; font-weight: 900; text-align: center; line-height: 20px;
  box-shadow: inset 0 0 0 3px var(--c-forest);
}
.os-rechts { position: absolute; right: 12px; top: 130px; width: 76px; text-align: center; display: flex; flex-direction: column; gap: 4px; }
.slidev-layout .os-hart { font-size: 34px; line-height: 1; color: var(--c-forest); }
.slidev-layout .os-teller { font-size: 18px; font-weight: 700; color: var(--c-forest); }
.slidev-layout .os-delen { margin-top: 18px; background: var(--c-forest); color: var(--c-cream); font-weight: 700; font-size: 20px; border-radius: 8px; padding: 8px 0; }
.slidev-layout .os-minder { font-size: 18px; color: var(--c-forest); text-decoration: underline; line-height: 1.1; margin-top: 8px; font-weight: 400; }
.os-balk { position: absolute; left: 14px; right: 14px; bottom: 38px; height: 6px; background: var(--c-cream); border-radius: 3px; }
.os-balk-vol { width: 62%; height: 100%; background: var(--c-forest); border-radius: 3px; }
.os-nr {
  position: absolute; width: 28px; height: 28px; border-radius: 50%; background: var(--c-forest); color: var(--c-cream);
  font-weight: 900; font-size: 18px; text-align: center; line-height: 28px;
  opacity: 0; transform: scale(0.6); transition: opacity 0.25s, transform 0.25s;
}
.os-nr.is-aan { opacity: 1; transform: none; }
.os-leeg { position: absolute; border: 2px dashed var(--c-forest); border-radius: 8px; opacity: 0; transition: opacity 0.25s; }
.os-leeg.is-aan { opacity: 1; }
.os-leeg-klok { left: 30px; top: 2px; width: 56px; height: 32px; }
.os-leeg-einde { left: 50px; top: 346px; width: 150px; height: 24px; }
.os-lijst { padding-top: 20px; }
.slidev-layout p.os-teltotaal { font-size: 150px; font-weight: 900; line-height: 0.9; color: var(--c-forest); font-variant-numeric: tabular-nums; margin: 0; }
.slidev-layout p.os-label { font-size: 24px; color: var(--c-moss); margin: 8px 0 0; }
.slidev-layout p.os-nu { font-size: 28px; margin: 24px 0 0; line-height: 1.2; animation: os-in 0.3s both; }
.slidev-layout p.os-nu b { color: var(--c-forest); margin-right: 8px; }
@keyframes os-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .os-nr, .os-leeg { transition: none; } .slidev-layout p.os-nu { animation: none; } }
</style>
