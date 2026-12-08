export interface Icon {
  name: string
  body: string
}

export const SVG_ATTRS = {
  xmlns: 'http://www.w3.org/2000/svg',
  width: '24',
  height: '24',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  'stroke-width': '1.5',
  'stroke-linecap': 'round',
  'stroke-linejoin': 'round'
} as const

const NAME_RE = /^[a-z][a-z0-9]*(-[a-z][a-z0-9]*)*$/
const ALLOWED_TAGS = new Set(['path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'g'])
// Colour and weight live on the root <svg> so apps can restyle every icon at once.
const FORBIDDEN_ATTRS = new Set(['fill', 'stroke', 'stroke-width', 'style', 'class', 'id', 'transform'])

export function isIconName(name: string): boolean {
  return NAME_RE.test(name)
}

export function toComponentName(name: string): string {
  return name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')
}

export function fromComponentName(component: string): string {
  return component.replace(/(?<!^)([A-Z])/g, '-$1').toLowerCase()
}

function parseAttrs(source: string): Map<string, string> {
  const attrs = new Map<string, string>()
  for (const match of source.matchAll(/([\w:-]+)="([^"]*)"/g)) {
    const [, key, value] = match
    if (key !== undefined && value !== undefined) attrs.set(key, value)
  }
  return attrs
}

export function parseSvg(name: string, text: string): Icon {
  if (!isIconName(name)) throw new Error(`${name}: file names must be kebab-case`)
  const match = /^\s*<svg([^>]*)>([\s\S]*)<\/svg>\s*$/.exec(text)
  if (!match) throw new Error(`${name}: not a single <svg> element`)
  const [, rootAttrs = '', inner = ''] = match

  const attrs = parseAttrs(rootAttrs)
  for (const [key, expected] of Object.entries(SVG_ATTRS)) {
    const actual = attrs.get(key)
    if (actual !== expected) throw new Error(`${name}: <svg ${key}> must be "${expected}", got "${actual ?? ''}"`)
  }

  for (const tag of inner.matchAll(/<\s*([a-zA-Z]+)([^>]*)>/g)) {
    const [, tagName = '', tagAttrs = ''] = tag
    if (!ALLOWED_TAGS.has(tagName)) throw new Error(`${name}: <${tagName}> is not allowed`)
    for (const key of parseAttrs(tagAttrs).keys()) {
      if (FORBIDDEN_ATTRS.has(key)) throw new Error(`${name}: <${tagName} ${key}> is not allowed; style lives on <svg>`)
    }
  }

  const body = inner.replace(/>\s+</g, '><').trim()
  if (body === '') throw new Error(`${name}: empty icon`)
  return { name, body }
}
