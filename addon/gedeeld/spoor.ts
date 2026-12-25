import { computed, type ComputedRef } from 'vue'
import { coderegels, type Waarde } from './python'
import { useStap } from './stap'

interface SpoorStap {
  regel?: number
  vars?: Record<string, Waarde>
  uit?: string
}

export function useSpoor<S extends SpoorStap>(props: { at: number; code: string; stappen: S[] }) {
  const stap = useStap(props, () => props.stappen.length)
  const regels = computed(() => coderegels(props.code))
  const huidig = computed<S | undefined>(() => props.stappen[stap.value - 1])
  const gedaan = computed(() => props.stappen.slice(0, stap.value))
  return { stap, regels, huidig, gedaan }
}

export function useGeheugen<S extends SpoorStap>(props: { stappen: S[] }, gedaan: ComputedRef<S[]>) {
  const namen = computed(() => [...new Set(props.stappen.flatMap((s) => Object.keys(s.vars ?? {})))])
  const geheugen = computed<Record<string, Waarde>>(() => Object.assign({}, ...gedaan.value.map((s) => s.vars)))
  const netVeranderd = computed(() => Object.keys(gedaan.value.at(-1)?.vars ?? {}))
  return { namen, geheugen, netVeranderd }
}

export function uitvoerregels<S extends SpoorStap>(gedaan: S[]) {
  return gedaan.flatMap((s, i) => {
    const nieuw = i === gedaan.length - 1
    return s.uit === undefined ? [] : s.uit.split('\n').map((tekst) => ({ tekst, nieuw }))
  })
}
