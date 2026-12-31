<script setup lang="ts">
/**
 * Mensen nemen de weg met de minste moeite. Een club heeft een zware wachtwoordregel;
 * elke weg naar "ingelogd" is een rij blokken, elk blok is een stap.
 *
 *   klik 1: de weg volgens de regel (6 stappen)
 *   klik 2: de omweg met het geeltje (3 stappen)
 *   klik 3: de kortste weg wint, de regel wordt omzeild
 *   klik 4: een wachtwoordmanager als nieuwe weg (2 stappen)
 *   klik 5: nu is de veilige weg ook de kortste
 *
 * Zet `clicks: 5`. Het beeld hangt alleen af van het kliknummer.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const k = computed(() => $clicks.value ?? 0)

const wegen = [
  { naam: 'Volgens de regel', van: 1, stappen: ['Site openen', 'Nieuw wachtwoord verzinnen', '16 tekens onthouden', 'Foutloos typen', 'Vergeten? Mail vragen', 'Opnieuw verzinnen'] },
  { naam: 'De omweg: een geeltje onder het toetsenbord', van: 2, stappen: ['Site openen', 'Geeltje lezen', 'Typen'] },
  { naam: 'Wachtwoordmanager van de club', van: 4, stappen: ['Site openen', 'Eén klik: ingevuld'] },
]
const winnaar = computed(() => (k.value >= 4 ? 2 : k.value >= 3 ? 1 : -1))
const zinnen = computed(() => {
  if (k.value >= 5) return 'Nu is veilig ook het makkelijkst.'
  if (k.value >= 3) return 'De kortste weg wint.'
  return ''
})
</script>

<template>
  <div class="mw">
    <div
      v-for="(w, i) in wegen"
      :key="i"
      class="mw-weg"
      :class="{ 'is-uit': k < w.van, 'is-winnaar': winnaar === i, 'is-verlies': winnaar > i }"
    >
      <p class="mw-naam">{{ w.naam }} <span>{{ w.stappen.length }} stappen</span></p>
      <div class="mw-rij">
        <span v-for="(s, j) in w.stappen" :key="j" class="mw-blok">{{ s }}</span>
      </div>
    </div>
    <p class="mw-zin" :class="{ 'is-uit': !zinnen }">{{ zinnen || '.' }}</p>
  </div>
</template>

<style>
.mw { margin-top: 6px; }
.mw-weg { margin: 0 0 8px; transition: opacity 0.35s, transform 0.35s; }
.mw-weg.is-uit { opacity: 0; transform: translateY(8px); }
.mw-weg.is-verlies .mw-naam, .mw-weg.is-verlies .mw-naam span { color: var(--c-muted); }
.mw-weg.is-verlies .mw-blok { background: transparent; color: var(--c-muted); outline: 2px dashed var(--c-muted); outline-offset: -2px; }
.slidev-layout p.mw-naam { font-size: 20px; font-weight: 700; color: var(--c-forest); margin: 0 0 4px; }
.mw-naam span { font-weight: 300; color: var(--c-moss); margin-left: 8px; }
.mw-rij { display: flex; gap: 6px; }
.mw-blok {
  width: 126px;
  min-height: 58px;
  flex: none;
  display: flex;
  align-items: center;
  font-size: 18px;
  line-height: 1.15;
  padding: 4px 10px;
  border-radius: var(--r-sm);
  background: var(--c-sage);
  color: var(--c-ink);
}
.mw-winnaar .mw-blok,
.mw-weg.is-winnaar .mw-blok { background: var(--c-sunflower); font-weight: 700; }
.slidev-layout p.mw-zin { font-size: 24px; font-weight: 700; color: var(--c-forest); margin: 12px 0 0; transition: opacity 0.35s; }
.slidev-layout p.mw-zin.is-uit { opacity: 0; }
@media (prefers-reduced-motion: reduce) {
  .mw-weg, .mw-zin { transition: none; }
}
@container dia (max-width: 700px) {
  .mw-rij { flex-wrap: wrap; }
  .mw-blok { width: calc(33.333% - 4px); box-sizing: border-box; min-height: 72px; }
}
</style>
