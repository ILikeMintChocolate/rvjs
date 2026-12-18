// Builds every page listed in examples.js into dist/<out>/index.html.
// Each page renders its example inside <Browser>, as embedded by the docs.

import { existsSync, mkdirSync, rmSync, writeFileSync } from 'fs'
import { dirname, relative, resolve } from 'path'
import { fileURLToPath } from 'url'
import { build } from 'vite'
import examples from '../examples.js'

const projectDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const entriesDir = resolve(projectDir, '.entries')
const outDir = resolve(projectDir, 'dist')
const exampleDir = resolve(projectDir, 'src/example')
const uiStyle = resolve(projectDir, 'node_modules/@rvjs/ui/dist/style.css')

const toImport = (from, to) => {
  const path = relative(from, to).split('\\').join('/')
  return path.startsWith('.') ? path : `./${path}`
}

const html = (title) => `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
</head>
<body>
<div id="app"></div>
<script type="module" src="./main.ts"></script>
</body>
</html>
`

const main = (dir, { source, title, showConsole }) => `import Browser from '@component/browser/Browser.ts'
import Example from '${toImport(dir, resolve(exampleDir, source))}'
import { root } from '@rvjs/core'
import '${toImport(dir, uiStyle)}'

document.title = ${JSON.stringify(title)}

root(
  document.getElementById('app')!,
  Browser({
    web: Example(),
    showConsole: ${showConsole},
  }),
)
`

const outs = new Set()
for (const example of examples) {
  if (outs.has(example.out)) throw new Error(`Duplicate out: ${example.out}`)
  outs.add(example.out)
  if (!existsSync(resolve(exampleDir, example.source))) {
    throw new Error(`Missing source for ${example.out}: ${example.source}`)
  }
}

rmSync(entriesDir, { recursive: true, force: true })
const input = {}
for (const example of examples) {
  const dir = resolve(entriesDir, example.out)
  mkdirSync(dir, { recursive: true })
  writeFileSync(resolve(dir, 'index.html'), html(example.title))
  writeFileSync(resolve(dir, 'main.ts'), main(dir, example))
  input[example.out] = resolve(dir, 'index.html')
}

try {
  await build({
    configFile: resolve(projectDir, 'vite.config.js'),
    root: entriesDir,
    base: './',
    mode: 'production',
    build: {
      outDir,
      emptyOutDir: true,
      rollupOptions: { input },
    },
  })
} finally {
  rmSync(entriesDir, { recursive: true, force: true })
}

console.log(`Built ${examples.length} example pages into ${relative(projectDir, outDir)}/`)
