<script setup lang="ts">
/**
 * Een stuk uitvoer zoals Python het laat zien (bijvoorbeeld een foutmelding), als stilstaand beeld.
 *
 * <Scherm tekst="regel 1\nregel 2" />   of   <Scherm :tekst="melding" />
 */
defineProps<{ tekst: string }>()
</script>

<template>
  <div class="scherm">{{ tekst }}</div>
</template>

<style>
.scherm {
  font-family: var(--f-mono);
  font-size: 18px;
  line-height: 1.45;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm);
  padding: 14px 16px;
  white-space: pre-wrap;
}
</style>
