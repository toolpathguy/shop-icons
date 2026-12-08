import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildOutputs, readmeIcons, updateReadme } from '../src/build.ts'
import { GROUPS } from '../src/groups.ts'
import { parseSvg, type Icon } from '../src/icons.ts'

export const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

export function loadIcons(): Icon[] {
  const dir = join(root, 'svg')
  return readdirSync(dir)
    .filter((file) => file.endsWith('.svg'))
    .sort()
    .map((file) => parseSvg(file.slice(0, -4), readFileSync(join(dir, file), 'utf8')))
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const icons = loadIcons()
  for (const [path, content] of Object.entries(buildOutputs(icons))) {
    const target = join(root, path)
    mkdirSync(dirname(target), { recursive: true })
    writeFileSync(target, content)
  }
  const readmePath = join(root, 'README.md')
  writeFileSync(readmePath, updateReadme(readFileSync(readmePath, 'utf8'), readmeIcons(GROUPS)))
  console.log(`Built ${icons.length} icons.`)
}
