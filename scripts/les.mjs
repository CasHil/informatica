#!/usr/bin/env node
// Start, bouw of exporteer één les met de gedeelde Slidev-installatie.
//   npm run les  -- B1.3        (zoekt de map waarvan de naam met de code begint)
//   npm run les  -- lessen/B-grondslagen/B1-algoritmen/B1.3-binair-zoeken
//   npm run bouw -- B1.3        (statische site in dist/<code>/)
//   npm run pdf  -- B1.3        (PDF in dist/<code>.pdf)
import { spawnSync } from 'node:child_process'
import { existsSync, readdirSync, statSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const [cmd, doel, ...rest] = process.argv.slice(2)

function vind(dir, code) {
  for (const naam of readdirSync(dir)) {
    const pad = join(dir, naam)
    if (!statSync(pad).isDirectory()) continue
    if (naam.startsWith(`${code}-`) && existsSync(join(pad, 'slides.md'))) return pad
    const dieper = vind(pad, code)
    if (dieper) return dieper
  }
}

if (!cmd || !doel) {
  console.error('gebruik: npm run les|bouw|pdf -- <lescode of map>')
  process.exit(1)
}
const map = existsSync(join(root, doel, 'slides.md'))
  ? join(root, doel)
  : vind(join(root, 'lessen'), doel)
if (!map) {
  console.error(`geen les gevonden voor "${doel}"`)
  process.exit(1)
}
const code = basename(map).split('-')[0]
const entry = join(map, 'slides.md')
const args = {
  dev: [entry, '--open', ...rest],
  build: ['build', entry, '--out', join(root, 'dist', code), ...rest],
  export: ['export', entry, '--output', join(root, 'dist', `${code}.pdf`), '--with-clicks', ...rest],
}[cmd]
// Start Slidev's own JS entry with this node: node_modules/.bin/slidev is a
// shell script that Windows cannot spawn (only slidev.cmd runs there).
const bin = join(root, 'node_modules', '@slidev', 'cli', 'bin', 'slidev.mjs')
if (!existsSync(bin)) {
  console.error('Slidev ontbreekt: draai eerst npm install in deze map')
  process.exit(1)
}
const r = spawnSync(process.execPath, [bin, ...args], { stdio: 'inherit', cwd: root })
if (r.error) console.error(`Slidev starten mislukt: ${r.error.message}`)
process.exit(r.status ?? 1)
