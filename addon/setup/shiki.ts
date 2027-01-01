import { defineShikiSetup } from '@slidev/types'
import vitesseLight from '@shikijs/themes/vitesse-light'

const ACHTERGROND = '#eef3fa'
const MINIMUM = 4.6

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const lineair = (kanaal: number) => { const v = kanaal / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }
const lum = (c: number[]) => {
  return 0.2126 * lineair(c[0]) + 0.7152 * lineair(c[1]) + 0.0722 * lineair(c[2])
}
const contrast = (a: number[], b: number[]) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }
const hex = (c: number[]) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')

export function leesbaar(kleur: string): string {
  if (!/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(kleur)) return kleur
  let c = rgb(kleur.slice(0, 7))
  const bg = rgb(ACHTERGROND)
  for (let i = 0; i < 60 && contrast(c, bg) < MINIMUM; i++) c = c.map((v) => v * 0.94)
  return hex(c)
}

const MERK: Record<string, string> = {
  '#1e754f': '#1d5f9e', '#1c6b48': '#1d5f9e',
  '#59873a': '#3b5a7d', '#2e8f82': '#3b5a7d',
  '#2f798a': '#8a3fa0',
  '#393a34': '#0a1d47', '#b07d48': '#1f3056',
  '#998418': '#8a6200', '#a0ada0': '#55617c',
}
const merk = (k: string) => MERK[k.slice(0, 7).toLowerCase()] ?? k

const thema = structuredClone(vitesseLight) as typeof vitesseLight
thema.name = 'informatica-licht'
for (const t of thema.tokenColors ?? []) if (t.settings?.foreground) t.settings.foreground = leesbaar(merk(t.settings.foreground))
if (thema.colors?.['editor.foreground']) thema.colors['editor.foreground'] = leesbaar(merk(thema.colors['editor.foreground']))

export default defineShikiSetup(() => ({
  themes: { light: thema, dark: 'vitesse-dark' },
}))
