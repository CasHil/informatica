// Waar de scripts het thema, de lint-scripts en de werkmap vinden.
import { spawnSync } from 'node:child_process'
import { existsSync, readdirSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
export const THEMA = join(root, 'slidev-brand', 'theme')
export const LINT = join(root, 'lint')
export const onopgeslagen = (map = root) => spawnSync('git', ['status', '--porcelain'], { cwd: map, encoding: 'utf8' }).stdout.trim()

export function vindLes(code) {
  const lessen = join(root, 'lessen')
  const slides = readdirSync(lessen, { recursive: true })
    .find((pad) => basename(dirname(pad)).startsWith(`${code}-`) && basename(pad) === 'slides.md')
  return slides && join(lessen, dirname(slides))
}
