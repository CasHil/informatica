import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

export function useStap(props: { at: number }, hoogstens: number | (() => number) = Infinity) {
  const { $clicks } = useSlideContext()
  const grens = () => (typeof hoogstens === 'function' ? hoogstens() : hoogstens)
  return computed(() => Math.min(grens(), Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
}

export function useBeeld<T>(props: { at: number; stil?: boolean }, beelden: { value: T[] }) {
  const gang = useStap(props, () => beelden.value.length - 1)
  const stap = computed(() => (props.stil ? 0 : gang.value))
  const beeld = computed(() => beelden.value[stap.value])
  return { stap, beeld }
}

export function useStand<T extends object>(props: { stappen: T[] }) {
  const { $clicks } = useSlideContext()
  return computed(() => props.stappen[Math.min(Math.max(0, $clicks.value ?? 0), props.stappen.length - 1)] ?? ({} as T))
}

export function useLaatste<T extends object>(props: { stappen: T[] }, stap: { value: number }) {
  return <K extends keyof T>(veld: K) =>
    props.stappen.slice(0, stap.value + 1).findLast((s) => s[veld] !== undefined)?.[veld]
}
