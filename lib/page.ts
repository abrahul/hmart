import type {Metadata} from 'next'
import type {PageContent, PageSection} from './types'

export function section(page: PageContent, key: string): PageSection | undefined {
  return page.sections?.find(item => item.key === key && !item.hidden)
}

export function pageMetadata(page: PageContent, path: string): Metadata {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.hmartbs.com'
  const url = new URL(path, base)
  return {
    title: page.seoTitle || page.heading,
    description: page.seoDescription || page.description,
    alternates: {canonical: url},
    openGraph: {type: 'website', locale: 'en_IN', url, title: page.seoTitle || page.heading, description: page.seoDescription || page.description, images: page.seoImage?.url ? [page.seoImage.url] : ['/assets/hmart-logo-source.png']},
  }
}
