import type {CSSProperties} from 'react'

// Layout and typography are independent of the color palette in themes.ts.
export const websiteDesigns = [
  {id: 'signature', name: 'HMART Signature', description: 'The original sculpted layout with expressive serif headings and curved images.', features: 'Overlapping hero · Serif type · Sculpted corners', layout: 'signature', font: '"Iowan Old Style", "Palatino Linotype", Georgia, serif', weight: '500', radius: '28px', buttonRadius: '28px', spacing: 'clamp(85px, 10vw, 150px)'},
  {id: 'minimal', name: 'Minimal Studio', description: 'A clean split hero, restrained headings, generous whitespace and simple bordered cards.', features: 'Split hero · Sans-serif type · Fine borders', layout: 'split', font: '"Segoe UI", Arial, sans-serif', weight: '500', radius: '6px', buttonRadius: '4px', spacing: 'clamp(72px, 7vw, 112px)'},
  {id: 'industrial', name: 'Industrial Bold', description: 'A full-width photographic hero, bold uppercase headings and square, structured cards.', features: 'Photo hero · Bold type · Square edges', layout: 'fullbleed', font: 'Arial, "Segoe UI", sans-serif', weight: '800', radius: '0px', buttonRadius: '0px', spacing: 'clamp(64px, 6vw, 96px)'},
  {id: 'editorial', name: 'Editorial', description: 'A centered masthead, panoramic photography and a magazine-style list of material categories.', features: 'Stacked hero · Classic serif · Horizontal cards', layout: 'stacked', font: 'Georgia, "Times New Roman", serif', weight: '400', radius: '0px', buttonRadius: '0px', spacing: 'clamp(80px, 9vw, 140px)'},
  {id: 'soft', name: 'Soft Contemporary', description: 'An image-first split hero, friendly rounded typography and spacious, softly raised cards.', features: 'Reversed hero · Rounded type · Soft cards', layout: 'reversed', font: '"Trebuchet MS", "Segoe UI", sans-serif', weight: '600', radius: '36px', buttonRadius: '999px', spacing: 'clamp(80px, 8vw, 128px)'},
] as const

export type WebsiteDesignId = typeof websiteDesigns[number]['id']
export type WebsiteDesign = typeof websiteDesigns[number]
export const defaultDesignId: WebsiteDesignId = 'signature'

export function getWebsiteDesign(value?: string | null): WebsiteDesign {
  return websiteDesigns.find(design => design.id === value) || websiteDesigns[0]
}

export function getDesignStyle(design: WebsiteDesign): CSSProperties & Record<`--${string}`, string> {
  if (design.id === defaultDesignId) return {}
  return {
    '--serif': design.font,
    '--design-heading-weight': design.weight,
    '--design-radius': design.radius,
    '--design-button-radius': design.buttonRadius,
    '--design-section-space': design.spacing,
  }
}
