// Waar de scripts het thema, de lint-scripts en de werkmap vinden.
import { spawnSync } from 'node:child_process'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
export const THEMA = join(root, 'slidev-brand', 'theme')
export const LINT = join(root, 'lint')
export const onopgeslagen = (map = root) => spawnSync('git', ['status', '--porcelain'], { cwd: map, encoding: 'utf8' }).stdout.trim()
