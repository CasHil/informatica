// The pure parts of site-compare.mjs: which pages a build has, and the report that lists the changed ones.
import { readdirSync } from 'node:fs'
import { join, relative } from 'node:path'

export interface Change { path: string, name?: string, isNew?: boolean, notCompared?: string }

export function reportHtml(live: string, changes: Change[]) {
  const missed = changes.filter((c: Change) => c.notCompared)
  const rows = changes.filter((c: Change) => !c.notCompared).map(({ path, name, isNew }) => `<h2><a href="${live}${path}">${path}</a>${isNew ? ' (new page)' : ''}</h2>
<div class="pair">${isNew ? '<p>not on the live site</p>' : `<img src="${name}-before.png" alt="live">`}<img src="${name}-after.png" alt="build"></div>`)
  return `<!doctype html><meta charset="utf-8"><title>Changed pages</title>
<style>body{font:14px system-ui;margin:2rem}.pair{display:grid;grid-template-columns:1fr 1fr;gap:1rem;align-items:start}img{width:100%;border:1px solid #ccc}</style>
<h1>${rows.length} page(s) differ from ${live}</h1><p>Left: live now. Right: this build.</p>
${missed.length ? `<h2>Not compared (${missed.length}): open these yourself</h2><ul>${missed.map((c) => `<li><a href="${live}${c.path}">${c.path}</a>: ${c.notCompared}</li>`).join('')}</ul>\n` : ''}${rows.join('\n')}`
}

export function pagesIn(dist: string, skip: string | null | undefined) {
  return readdirSync(dist, { recursive: true })
    .filter((f: string) => f.endsWith('.html'))
    .map((f: string) => `/${relative(dist, join(dist, f)).replaceAll('\\', '/')}`.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, ''))
    .filter((p: string) => !skip || !p.startsWith(skip))
    .sort()
}
