declare module 'virtual:vis-register' {
  import type { Component } from 'vue'

  interface Visualisatie { default: Component; attrs: (clicks: number) => Record<string, unknown>; klasse: string }
  const register: Record<string, (() => Promise<Visualisatie>) | undefined>
  export default register
}
