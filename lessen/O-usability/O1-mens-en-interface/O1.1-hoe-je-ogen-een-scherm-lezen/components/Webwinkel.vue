<script setup lang="ts">
/**
 * Een nagebouwde productpagina van een fietswinkel, 800 bij 340 pixels.
 * `beter` false: alles even groot, even grijs en even ver uit elkaar.
 * `beter` true: grootte, kleur en afstand sturen de blik. Beide toestanden
 * hebben dezelfde elementen op dezelfde volgorde, alleen de vorm verschilt.
 * Wordt gebruikt door Blikvenster en Scanpad en direct op een slide.
 */
defineProps<{ beter?: boolean }>()
</script>

<template>
  <div class="ww" :class="{ 'is-beter': beter }">
    <div class="ww-balk">
      <span class="ww-logo">Fietsdorp</span>
      <span class="ww-nav">Fietsen &nbsp; Onderdelen &nbsp; Hulp</span>
    </div>
    <div class="ww-foto">
      <svg viewBox="0 0 330 250" width="330" height="250" aria-hidden="true">
        <circle cx="80" cy="170" r="55" fill="none" stroke="var(--c-forest)" stroke-width="8" />
        <circle cx="250" cy="170" r="55" fill="none" stroke="var(--c-forest)" stroke-width="8" />
        <path d="M80 170 L140 80 L220 80 L250 170 M140 80 L170 170 L80 170 M170 170 L220 80" fill="none" stroke="var(--c-moss)" stroke-width="8" stroke-linejoin="round" />
      </svg>
    </div>
    <div class="ww-titel">Stadsfiets Lena</div>
    <div class="ww-prijs">&euro; 449</div>
    <div class="ww-levering">Levering in 3 tot 5 dagen</div>
    <div class="ww-knop">In winkelmand</div>
    <div class="ww-link">Meer foto's</div>
    <div class="ww-klein" data-bewust-slecht>Retour binnen 30 dagen</div><!-- klein met opzet: de les laat zien dat niemand dit leest -->
  </div>
</template>

<style>
.ww {
  position: relative; width: 800px; height: 340px; background: var(--c-cream);
  border-radius: var(--r-sm); overflow: hidden; color: var(--c-ink);
  box-shadow: inset 0 0 0 2px var(--c-sage);
}
.ww > div { position: absolute; transition: all 0.6s ease; line-height: 1.1; white-space: nowrap; }
.ww-balk { left: 0; top: 0; width: 800px; height: 34px; background: var(--c-sage); }
.ww-balk .ww-logo { position: absolute; left: 14px; top: 6px; font-weight: 700; font-size: 18px; }
.ww-balk .ww-nav { position: absolute; right: 14px; top: 8px; font-size: 16px; }
.ww-foto { left: 24px; top: 56px; width: 330px; height: 250px; background: var(--c-track); border-radius: var(--r-sm); }
.ww-titel { left: 390px; top: 100px; font-size: 20px; font-weight: 400; }
.ww-prijs { left: 390px; top: 140px; font-size: 20px; font-weight: 400; }
.ww-levering { left: 390px; top: 180px; font-size: 20px; }
.ww-knop { left: 390px; top: 220px; font-size: 20px; padding: 6px 0; border-radius: 6px; color: var(--c-forest); text-decoration: underline; }
.ww-link { left: 390px; top: 260px; font-size: 20px; text-decoration: underline; color: var(--c-forest); }
.ww-klein { left: 390px; top: 300px; font-size: 20px; }
.ww.is-beter .ww-titel { top: 58px; font-size: 40px; font-weight: 800; color: var(--c-forest); }
.ww.is-beter .ww-prijs { top: 116px; font-size: 34px; font-weight: 800; }
.ww.is-beter .ww-levering { top: 190px; font-size: 18px; color: var(--c-moss); }
.ww.is-beter .ww-knop { top: 214px; width: 270px; height: 54px; padding: 0; line-height: 54px; text-align: center; text-decoration: none; font-size: 24px; font-weight: 800; background: var(--c-sunflower); color: var(--c-ink); }
.ww.is-beter .ww-link { top: 286px; font-size: 15px; }
.ww.is-beter .ww-klein { top: 312px; font-size: 12px; color: var(--c-moss); }
@container dia (max-width: 700px) {
  .ww { width: 100%; height: 345px; }
  .ww-balk { width: 100%; }
  .ww-balk .ww-nav { top: 8px; font-size: 16px; }
  .ww-foto { left: 12px; top: 92px; width: 160px; height: 121px; }
  .ww-foto svg { width: 100%; height: 100%; }
  .ww-titel, .ww-prijs, .ww-levering, .ww-knop, .ww-link, .ww-klein { left: 184px; font-size: 18px; }
  .ww-titel { top: 92px; }
  .ww-prijs { top: 128px; }
  .ww-levering { top: 164px; }
  .ww-knop { top: 200px; }
  .ww-link { top: 242px; }
  .ww-klein { top: 278px; }
  .ww.is-beter .ww-titel { left: 12px; top: 44px; font-size: 32px; }
  .ww.is-beter .ww-prijs { left: 184px; top: 100px; font-size: 30px; }
  .ww.is-beter .ww-levering { left: 184px; top: 190px; font-size: 18px; }
  .ww.is-beter .ww-knop { left: 12px; top: 224px; width: 411px; height: 54px; font-size: 24px; }
  .ww.is-beter .ww-link { left: 12px; top: 288px; font-size: 16px; }
  .ww.is-beter .ww-klein { left: 12px; top: 316px; font-size: 12px; }
}
</style>
