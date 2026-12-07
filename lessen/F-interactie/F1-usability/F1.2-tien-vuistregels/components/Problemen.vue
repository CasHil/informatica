<script setup lang="ts">
/**
 * Twee kolommen van vijf regels. Zonder `namen`: de tien problemen uit F1.1, met letters A tot en
 * met J, om in groepjes te sorteren. Met `namen`: de tien vuistregels van Nielsen, genummerd.
 * Statisch; hangt niet aan het kliknummer.
 *
 *   <Problemen />            <Problemen namen />
 */
defineProps<{ namen?: boolean }>()

const problemen = [
  'Je tikt op Verzenden. Niets gebeurt.',
  'Twee gelijke kruisjes doen iets anders.',
  'Hulp is een pdf van 212 pagina’s.',
  'De deurklink zegt trekken. Het moet duwen.',
  '"Fout 17": wat moet ik doen?',
  'Je wist per ongeluk. Terug kan niet.',
  'Vier stickers: je ziet "duwen" niet.',
  'Je moet onthouden welk pictogram wat doet.',
  'Het formulier laat elke datum toe.',
  'Elke keer vier tikken, ook als expert.',
]
const regels = [
  'Laat zien wat er gebeurt',
  'Spreek de taal van de gebruiker',
  'Laat de gebruiker de baas zijn',
  'Doe overal hetzelfde',
  'Voorkom fouten',
  'Laat herkennen, niet onthouden',
  'Wees snel voor experts',
  'Houd het eenvoudig',
  'Help bij fouten',
  'Geef hulp waar het nodig is',
]
const letters = 'ABCDEFGHIJ'
</script>

<template>
  <ol class="pb">
    <li v-for="(x, i) in namen ? regels : problemen" :key="i">
      <b>{{ namen ? i + 1 : letters[i] }}</b><span>{{ x }}</span>
    </li>
  </ol>
</template>

<style>
.slidev-layout ol.pb {
  list-style: none;
  padding: 0;
  margin: 10px 0 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-auto-flow: column;
  grid-template-rows: repeat(5, auto);
  gap: 14px 40px;
}
.slidev-layout ol.pb > li { display: flex; gap: 14px; align-items: baseline; margin: 0; padding: 0; font-size: 24px; line-height: 1.2; }
.slidev-layout ol.pb > li::before,
.slidev-layout ol.pb > li::marker { content: none; display: none; }
.pb b { color: var(--c-forest); font-weight: 900; min-width: 1.4em; }
</style>
