import type { AlbumSize, Asset, Shape, Slot, Template } from './types'

export type LayoutStrategy = 'hero' | 'grid' | 'collage' | 'full-page' | 'duo' | 'trio' | 'quad' | 'editorial'

const slots = (values: Array<[number, number, number, number, Shape?]>): Slot[] => values.map(([x, y, w, h, shape]) => ({ x, y, w, h, shape: shape || 'rectangle', rotation: 0, opacity: 100, filter: 'none', cropX: 50, cropY: 50, cropScale: 100 }))
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v))

function safeBox(size: AlbumSize) {
  const margin = clamp((size.safeMargin / Math.max(size.width, 1)) * 100, 2, 12)
  const gutter = size.spreadMode === 'double' ? clamp((Math.max(size.gutter, 0.14) / Math.max(size.width, 1)) * 100, 1, 5) : 0
  return { margin, gutter }
}

function frameSet(strategy: LayoutStrategy, count: number, size: AlbumSize): Slot[] {
  const { margin, gutter } = safeBox(size)
  const x = margin, y = margin, w = 100 - margin * 2, h = 100 - margin * 2
  const half = (w - gutter) / 2
  if (strategy === 'full-page' || count === 1) return slots([[x, y, w, h]])
  if (strategy === 'duo' || count === 2) return slots([[x, y, w, h * .62], [x + w * .27, y + h * .69, w * .46, h * .25]])
  if (strategy === 'hero' || count >= 5) return slots([[x, y, w * .52, h], [x + w * .58, y, w * .42, h * .47], [x + w * .58, y + h * .53, w * .42, h * .47]])
  if (strategy === 'trio' || count === 3) return slots([[x, y, w * .58, h], [x + w * .64, y, w * .36, h * .47, 'rounded'], [x + w * .64, y + h * .53, w * .36, h * .47, 'circle']])
  if (strategy === 'quad' || count === 4) return slots([[x, y, half, (h - gutter) / 2], [x + half + gutter, y, half, (h - gutter) / 2], [x, y + (h + gutter) / 2, half, (h - gutter) / 2], [x + half + gutter, y + (h + gutter) / 2, half, (h - gutter) / 2]])
  if (strategy === 'editorial') return slots([[x, y, w * .46, h * .46], [x + w * .52, y, w * .48, h * .46], [x, y + h * .54, w * .31, h * .46], [x + w * .37, y + h * .54, w * .63, h * .46]])
  return slots([[x, y, half, h], [x + half + gutter, y, half, h]])
}

const quality = (asset: Asset) => (asset.favorite ? 30 : 0) + (asset.brightness && asset.brightness > 28 && asset.brightness < 225 ? 8 : 0) + (asset.width && asset.height ? Math.min(8, Math.round(Math.min(asset.width, asset.height) / 250)) : 0)

export function chooseLayout(group: Asset[], size: AlbumSize, style: string, spreadIndex: number, templates: Template[]): Template {
  const count = group.length
  const landscape = group.filter(a => a.orientation === 'landscape').length
  const portrait = group.filter(a => a.orientation === 'portrait').length
  const hero = group.reduce((best, asset) => Math.max(best, quality(asset)), 0)
  const strategies: LayoutStrategy[] = count === 1 ? ['full-page'] : count === 2 ? ['duo', 'collage'] : count === 3 ? ['trio', 'hero'] : count === 4 ? ['quad', 'editorial'] : ['hero', 'editorial', 'grid']
  let strategy = strategies[spreadIndex % strategies.length]
  if (style.toLowerCase().includes('minimal') && count <= 2) strategy = count === 1 ? 'full-page' : 'duo'
  if (style.toLowerCase().includes('cinematic') && landscape >= portrait) strategy = count > 2 ? 'hero' : 'duo'
  if (style.toLowerCase().includes('editorial')) strategy = count >= 4 ? 'editorial' : strategy
  if (hero >= 35 && count >= 3 && spreadIndex % 3 === 0) strategy = 'hero'
  const matching = templates.find(t => t.photoSlotCount === count && t.name.toLowerCase().includes(style.toLowerCase().split(' ')[0]))
  if (matching && !matching.artworkUrl) return matching
  return { id: `generated-${strategy}-${count}-${spreadIndex}`, name: `${strategy.replace('-', ' ')} · ${count} photos`, category: 'Generated layout', description: 'Deterministic layout selected from orientation, quality, spacing, and album settings.', photoSlotCount: count, background: style.toLowerCase().includes('cinematic') ? '#292724' : '#fbfaf6', slots: frameSet(strategy, count, size), createdAt: 0, isBuiltIn: true }
}
