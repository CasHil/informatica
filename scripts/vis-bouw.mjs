// Build the JavaScript for the /visualisaties/ pages: one shared explorer (scripts/vis/) plus one small
// chunk per visualisation, loaded on demand. Called by scripts/site.mjs.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(join(root, 'package.json'))

const attrCode = (attrs) => `($clicks) => ({${Object.entries(attrs).map(([k, a]) => `${JSON.stringify(k)}: ${a.expr !== undefined ? `(${a.expr})` : JSON.stringify(a.tekst)}`).join(', ')}})`

// paginas: [{ id, bron, attrs }]; uit: dist/site/vis. Returns { js, css } site paths.
export async function bouwVis(paginas, uit, werk = join(root, 'dist', 'vis-bron')) {
  rmSync(werk, { recursive: true, force: true })
  mkdirSync(join(werk, 'w'), { recursive: true })
  const regels = []
  paginas.forEach((p, i) => {
    // A slide's <script setup> becomes module code; its relative imports point at the lesson.
    const script = (p.script ?? '').replace(/(from\s+|import\s+)(['"])(\.{1,2}\/[^'"]+)\2/g, (_, a, q, pad) => `${a}${q}${join(p.map, pad)}${q}`)
    // The lesson's own style.css (if any) and the class of the <div> the slide wraps the component in.
    const stijl = existsSync(join(p.map, 'style.css')) ? `import ${JSON.stringify(join(p.map, 'style.css'))}\n` : ''
    writeFileSync(join(werk, 'w', `v${i}.ts`), `// @ts-nocheck\n${stijl}import Comp from ${JSON.stringify(p.bron)}\n${script}\nexport default Comp\nexport const attrs = ${attrCode(p.attrs)}\nexport const klasse = ${JSON.stringify(p.klasse ?? '')}\n`)
    regels.push(`  ${JSON.stringify(p.id)}: () => import('./w/v${i}.ts'),`)
  })
  writeFileSync(join(werk, 'register.ts'), `export default {\n${regels.join('\n')}\n}\n`)

  const { build } = await import(pathToFileURL(require.resolve('vite')))
  const vue = (await import(pathToFileURL(require.resolve('@vitejs/plugin-vue')))).default
  rmSync(uit, { recursive: true, force: true })
  await build({
    configFile: false,
    root: join(root, 'scripts', 'vis'),
    base: '/visualisaties/',
    logLevel: 'warn',
    plugins: [
      vue(),
      {
        // Museo Sans Rounded may not be shared: a component that names it gets Gabarito, the site font.
        name: 'vis-font',
        enforce: 'pre',
        transform: (code) => (code.includes('Museo Sans Rounded') ? code.replace(/'Museo Sans Rounded'|"Museo Sans Rounded"|Museo Sans Rounded/g, "'Gabarito Variable'") : null),
      },
      {
        name: 'vis-register',
        resolveId: (id) => (id === 'virtual:vis-register' ? join(werk, 'register.ts') : null),
      },
    ],
    resolve: {
      alias: [{ find: /^@slidev\/client$/, replacement: join(root, 'scripts', 'vis', 'slidev-client.ts') }],
      dedupe: ['vue'],
    },
    define: { __VUE_OPTIONS_API__: 'true', __VUE_PROD_DEVTOOLS__: 'false', __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false' },
    build: {
      outDir: uit,
      emptyOutDir: true,
      manifest: true,
      assetsDir: 'assets',
      chunkSizeWarningLimit: 2000,
      rollupOptions: { input: join(root, 'scripts', 'vis', 'main.ts') },
    },
  })
  const manifest = JSON.parse(readFileSync(join(uit, '.vite', 'manifest.json'), 'utf8'))
  const ingang = Object.values(manifest).find((m) => m.isEntry)
  rmSync(join(uit, '.vite'), { recursive: true, force: true })
  return { js: `/visualisaties/${ingang.file}`, css: (ingang.css ?? []).map((c) => `/visualisaties/${c}`) }
}
