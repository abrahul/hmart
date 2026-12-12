export type LegacyImageItem = {id: string; name: string; group?: string; image: string | null; width?: number; height?: number; photos?: {image: string; width?: number; height?: number; alt?: string; credit?: string}[]; description: string; source: string}
export const site: {name: string; phone: string; phoneHref: string; whatsapp: string; email: string; socialLinks: {label: string; url: string}[]; sourceUrl: string}
export const navigation: [string, string][]
export const roofingProducts: LegacyImageItem[]
export const constructionProducts: LegacyImageItem[]
export const additionalHomeCategories: string[]
export const services: {id: string; name: string; description: string}[]
export const videos: {_id: string; title: string; youtubeUrl: string; description: string; placement: 'roofing' | 'construction'; order: number}[]
export const company: {intro: string; mission: string; vision: string; sisters: string[]}
