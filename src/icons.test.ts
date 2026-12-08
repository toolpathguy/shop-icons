import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { loadIcons, root } from '../scripts/build.ts'
import { buildOutputs, readmeIcons, updateReadme } from './build.ts'
import { GROUPS } from './groups.ts'
import { fromComponentName, isIconName, parseSvg, toComponentName } from './icons.ts'

const HEAD =
  '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'

describe('parseSvg', () => {
  it('returns the inner body with whitespace between tags removed', () => {
    expect(parseSvg('end-mill', `${HEAD}\n  <rect x="1"/>\n  <path d="M0 0"/>\n</svg>\n`).body).toBe('<rect x="1"/><path d="M0 0"/>')
  })

  it('rejects a wrong stroke width', () => {
    expect(() => parseSvg('a', HEAD.replace('1.5', '2') + '<path d="M0 0"/></svg>')).toThrow(/stroke-width/)
  })

  it('rejects colours on child elements', () => {
    expect(() => parseSvg('a', `${HEAD}<path fill="#f00" d="M0 0"/></svg>`)).toThrow(/fill/)
  })

  it('rejects scripts and other tags', () => {
    expect(() => parseSvg('a', `${HEAD}<script>alert(1)</script></svg>`)).toThrow(/script/)
  })

  it('rejects names that are not kebab-case', () => {
    expect(() => parseSvg('EndMill', `${HEAD}<path d="M0 0"/></svg>`)).toThrow(/kebab/)
  })
})

describe('component names', () => {
  const segment = fc.stringMatching(/^[a-z][a-z0-9]{0,6}$/)
  const name = fc.array(segment, { minLength: 1, maxLength: 4 }).map((parts) => parts.join('-'))

  it('round-trips kebab names through PascalCase', () => {
    fc.assert(
      fc.property(name, (n) => {
        expect(isIconName(n)).toBe(true)
        expect(fromComponentName(toComponentName(n))).toBe(n)
      })
    )
  })
})

describe('the icon set', () => {
  const icons = loadIcons()

  it('has unique component names', () => {
    const names = icons.map((icon) => toComponentName(icon.name))
    expect(new Set(names).size).toBe(names.length)
  })

  it('puts every icon in exactly one README group', () => {
    const grouped = GROUPS.flatMap((group) => group.icons)
    expect([...grouped].sort()).toEqual(icons.map((icon) => icon.name).sort())
  })

  it('has an up-to-date icon table in README.md', () => {
    const readme = readFileSync(join(root, 'README.md'), 'utf8').replace(/\r\n/g, '\n')
    expect(updateReadme(readme, readmeIcons(GROUPS)), 'README icon table is stale; run npm run build').toBe(readme)
  })

  it('gives iconify.json the info fields IconifyJSON requires', () => {
    const { info } = JSON.parse(buildOutputs(icons)['dist/iconify.json'] ?? '{}')
    expect(info).toMatchObject({ name: expect.any(String), author: { name: expect.any(String) }, license: { title: expect.any(String) } })
  })

  it('has committed build output that matches svg/', () => {
    for (const [path, content] of Object.entries(buildOutputs(icons))) {
      expect(readFileSync(join(root, path), 'utf8').replace(/\r\n/g, '\n'), `${path} is stale; run npm run build`).toBe(content)
    }
  })
})
