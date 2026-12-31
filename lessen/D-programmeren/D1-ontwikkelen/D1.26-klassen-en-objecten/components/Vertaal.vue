<script setup lang="ts">
/**
 * Twee programma's naast elkaar die hetzelfde doen. Per klik licht links en rechts het stuk op
 * dat bij elkaar hoort, met eronder één zin. Het beeld hangt alleen af van het kliknummer.
 *
 *   <Vertaal :links="oud" :rechts="nieuw" kop-links="Dictionary en losse functies" kop-rechts="Klasse"
 *            :paren="[{ l: [1, 2, 3], r: [2, 3, 4], zeg: '...' }]" />
 *
 * `l` en `r` zijn regelnummers (vanaf 1). Zet `clicks:` op het aantal paren.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  links: string
  rechts: string
  kopLinks?: string
  kopRechts?: string
  paren: { l: number[]; r: number[]; zeg?: string }[]
  at?: number
}>(), { at: 1, kopLinks: '', kopRechts: '' })

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.paren.length))
const nu = computed(() => (stap.value ? props.paren[stap.value - 1] : undefined))
const kanten = computed(() => [
  { kop: props.kopLinks, regels: props.links.replace(/\n$/, '').split('\n'), aan: nu.value?.l ?? [] },
  { kop: props.kopRechts, regels: props.rechts.replace(/\n$/, '').split('\n'), aan: nu.value?.r ?? [] },
])
</script>

<template>
  <div class="vt">
    <div v-for="(k, i) in kanten" :key="i" class="vt-kant">
      <div class="vt-kop">{{ k.kop }}</div>
      <div class="vt-code">
        <div
          v-for="(r, j) in k.regels"
          :key="j"
          class="vt-regel"
          :class="{ 'is-aan': k.aan.includes(j + 1), 'is-dof': nu && !k.aan.includes(j + 1) }"
        >{{ r || '&nbsp;' }}</div>
      </div>
    </div>
    <p class="vt-zeg">{{ nu?.zeg ?? '&nbsp;' }}</p>
  </div>
</template>

<style>
.vt { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px 18px; }
.vt-kop { font-size: 16px; font-weight: 700; color: var(--c-moss); margin-bottom: 4px; }
.vt-code {
  font-family: var(--f-mono);
  font-size: 15px;
  line-height: 1.5;
  background: var(--c-track);
  border-radius: var(--r-sm);
  padding: 8px 0;
}
.vt-regel {
  white-space: pre;
  padding: 0 8px;
  border-left: 5px solid transparent;
  transition: background-color 0.25s ease, opacity 0.25s ease;
}
.vt-regel.is-aan { background: var(--c-sunflower); border-left-color: var(--c-forest); font-weight: 700; }
.vt-regel.is-dof, .vt-regel.is-dof * { color: var(--c-muted); }
.slidev-layout p.vt-zeg {
  grid-column: 1 / -1;
  font-size: 21px;
  line-height: 1.3;
  min-height: 2.6em;
  margin: 0;
  max-width: none;
}
</style>

<style>
@container dia (max-width: 700px) {
  .vt { grid-template-columns: minmax(0, 1fr); }
  .vt-code { font-size: 16px; overflow-x: auto; }
  .vt-regel { width: max-content; min-width: 100%; box-sizing: border-box; }
}
</style>
