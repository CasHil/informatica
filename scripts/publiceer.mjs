#!/usr/bin/env node
// Build the lesson site from main and deploy it to Cloudflare Pages.
//   node scripts/publiceer.mjs             checks that you are on an up-to-date, clean main,
//                                          builds dist/site/, uploads it to staging and lists every
//                                          page that looks different from the live site
//                                          (dist/changes/index.html: live next to staging)
//   node scripts/publiceer.mjs --promote   puts that staged build live, once every page on the
//                                          list was meant to change
//   node scripts/publiceer.mjs --voorbeeld deploys to a preview URL (<hash>.<project>.pages.dev)
//                                          instead of production; any branch is allowed
//   node scripts/publiceer.mjs --droog     build and check only, no upload
// Needs `npx wrangler login` once on this machine (opens the browser). The Pages project
// name comes from site.json; the script creates the project when it does not exist yet.
// Builds run locally (not in GitHub Actions or a Cloudflare build) because all decks
// together take minutes and the repo is private.
import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promote, stage } from '../lint/staging.mjs'
import { LINT, onopgeslagen } from './paden.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const config = JSON.parse(readFileSync(join(root, 'site.json'), 'utf8'))
const args = process.argv.slice(2)
const voorbeeld = args.includes('--voorbeeld')
const droog = args.includes('--droog')
const promoveer = args.includes('--promote')
const win = process.platform === 'win32'

function draai(cmd, cmdArgs, opties = {}) {
  // Windows can only start npx.cmd and pnpm.cmd through a shell.
  const shell = win && (cmd === 'npx' || cmd === 'pnpm')
  const r = spawnSync(shell ? `${cmd}.cmd` : cmd, cmdArgs, { cwd: root, encoding: 'utf8', shell, ...opties })
  if (r.error) throw r.error
  return r
}
const git = (...a) => draai('git', a).stdout.trim()
function stop(melding) {
  console.error(melding)
  process.exit(1)
}

const tak = git('rev-parse', '--abbrev-ref', 'HEAD')
const vuil = onopgeslagen()
if (!voorbeeld && !droog) {
  if (tak !== 'main') stop(`publiceren kan alleen vanaf main (nu: ${tak}); gebruik --voorbeeld voor een proefversie`)
  if (vuil) stop(`niet-gecommitte wijzigingen in de lessen of het thema:\n${vuil}`)
  draai('git', ['fetch', '--quiet', 'origin', 'main'], { stdio: 'inherit' })
  if (git('rev-parse', 'HEAD') !== git('rev-parse', 'origin/main')) stop('main loopt niet gelijk met origin/main: eerst git pull')
}
const sha = git('rev-parse', 'HEAD')
const project = config.cloudflare.project
const dist = join(root, 'dist', 'site')
const wrangler = (a) => draai('npx', ['--yes', 'wrangler@4', ...a])
if (promoveer) {
  const live = promote({ wrangler, dist, project, sha, label: 'informatica' })
  if (!live.ok) stop(live.message)
  console.log(`Live: ${config.domein}`)
  process.exit(0)
}

const bouw = draai(process.execPath, [join(root, 'scripts', 'site.mjs')], { stdio: 'inherit' })
if (bouw.status !== 0) stop('bouwen mislukt; er is niets gepubliceerd')
// Poort: geen dode link en geen dia die buiten zijn vak valt (lint/site-check.mjs).
// Dia's die al uitstaken staan in scripts/dia-overloop.json: die mogen niet erger worden.
const lint = LINT
if (draai('pnpm', ['install', '--frozen-lockfile', '--silent'], { cwd: lint, stdio: 'inherit' }).status !== 0) stop('tooling/lint installeren mislukt')
const controle = draai(process.execPath, [join(lint, 'site-check.mjs'), join(root, 'dist', 'site'), '--decks', '/dia/', '--known', join(root, 'scripts', 'dia-overloop.json'), '--passed', join(root, 'dist', 'dia-ok.json')], { stdio: 'inherit' })
if (controle.status !== 0) stop('sitecontrole mislukt; er is niets gepubliceerd')
if (droog) process.exit(0)

const lijst = draai('npx', ['--yes', 'wrangler@4', 'pages', 'project', 'list'])
if (lijst.status !== 0) stop(`wrangler werkt niet (eerst: npx wrangler login):\n${lijst.stderr}`)
if (!lijst.stdout.split(/\r?\n/).some((regel) => regel.split(/[\s│|]+/).includes(project))) {
  console.log(`Pages-project ${project} bestaat nog niet; aanmaken`)
  // --force: newer wrangler versions otherwise offer to make a Workers project instead.
  const maak = draai('npx', ['--yes', 'wrangler@4', 'pages', 'project', 'create', project, '--production-branch', 'main', '--force'], { stdio: 'inherit' })
  if (maak.status !== 0) stop('project aanmaken mislukt')
}
if (voorbeeld) {
  const deploy = draai('npx', ['--yes', 'wrangler@4', 'pages', 'deploy', dist,
    '--project-name', project, '--branch', 'voorbeeld',
    '--commit-hash', sha, '--commit-message', `informatica ${sha.slice(0, 7)}`, '--commit-dirty', String(Boolean(vuil))], { stdio: 'inherit' })
  process.exit(deploy.status ?? 1)
}
const gestaged = stage({ wrangler, dist, project, sha, label: 'informatica', live: config.domein, skip: '/dia/' })
if (!gestaged.ok) stop(gestaged.message)
console.log(`Op staging: ${gestaged.url}. Er is nog niets live: bekijk de pagina's hierboven, dan node scripts/publiceer.mjs --promote`)
