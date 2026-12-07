# shop-icons

Line icons for machine shops: cutting tools, holders, machines, stock and
workholding. 24×24 grid, 1.5 stroke, round caps, `currentColor` — they sit next
to [Lucide](https://lucide.dev) icons without looking out of place.

Preview: open [`docs/index.html`](docs/index.html).

## Install

Straight from GitHub (no npm registry needed):

```sh
npm install github:toolpathguy/shop-icons
# or
pnpm add github:toolpathguy/shop-icons
```

## Use

### Nuxt UI / Iconify (`i-shop-*`)

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  icon: {
    customCollections: [{ prefix: 'shop', dir: './node_modules/shop-icons/svg' }]
  }
})
```

```vue
<UIcon name="i-shop-end-mill" />
<UButton icon="i-shop-holder" label="Holders" />
```

Any other Iconify setup can load `shop-icons/iconify.json` as a collection.

### React

```tsx
import { EndMill, Lathe } from 'shop-icons/react'

<EndMill size={20} />
<Lathe strokeWidth={2} aria-label="Lathe" />
```

Icons are `aria-hidden` unless you give them an `aria-label`.

### Plain SVG

```ts
import { toSvg, iconNames } from 'shop-icons'

toSvg('er-collet') // '<svg ...>...</svg>'
```

Or use the files in `svg/` directly.

## Icons

| Group | Icons |
|---|---|
| Cutting tools | `end-mill` `ball-end-mill` `drill` `tap` `chamfer-mill` `face-mill` `thread-mill` `insert` `turning-tool` `boring-bar` `tools` |
| Holding the tool | `holder` `er-collet` `stickout` `assembly` |
| Shop | `stock` `workholding` `mill` `lathe` `tool-crib` |
| Software | `workflow` `automation` |

## Adding an icon

1. Draw it on a 24×24 grid and save it as `svg/<kebab-name>.svg` with the same
   root `<svg>` attributes as the others. Put no `fill`, `stroke` or
   `stroke-width` on child elements.
2. `npm run build` — regenerates `dist/` and `docs/index.html`.
3. `npm test` — checks every file and that `dist/` is up to date.

## License

MIT
