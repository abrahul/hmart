import {createClient} from 'next-sanity'
import {fallbackData} from './fallback-data'
import type {SiteData} from './types'

export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-11-30'
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || ''
export const sanityConfigured = /^[a-z0-9-]+$/.test(projectId) && projectId !== 'your-project-id'

export const sanityClient = createClient({
  projectId: projectId || 'placeholder',
  dataset,
  apiVersion,
  // Next.js owns the one-hour cache below. Reading from the Content Lake API
  // avoids repopulating that cache with an older CDN response after a webhook.
  useCdn: false,
  token: process.env.SANITY_API_READ_TOKEN || undefined,
  perspective: 'published',
})

const imageProjection = `{alt,credit,"url":asset->url,"width":asset->metadata.dimensions.width,"height":asset->metadata.dimensions.height}`
const query = `{
  "settings": *[_type == "siteSettings"][0]{theme,design,businessName,logo${imageProjection},phone,phoneHref,whatsapp,email,socialLinks},
  "pages": *[_type == "pageContent"]{pageId,eyebrow,heading,description,image${imageProjection},primaryButton,secondaryButton,sections[]{_key,key,eyebrow,heading,description,buttonLabel,buttonHref,hidden},seoTitle,seoDescription,seoImage${imageProjection}},
  "roofing": *[_type == "roofingProduct" && hidden != true] | order(orderRank asc, order asc){_id,"id":slug.current,name,group,description,image${imageProjection},photos[]${imageProjection},order,sourcePath},
  "construction": *[_type == "constructionProduct" && hidden != true] | order(orderRank asc, order asc){_id,"id":slug.current,name,description,image${imageProjection},photos[]${imageProjection},order,sourcePath},
  "services": *[_type == "service" && hidden != true] | order(orderRank asc, order asc){_id,"id":slug.current,name,description,image${imageProjection},order},
  "videos": *[_type == "video" && hidden != true] | order(orderRank asc, order asc){_id,title,youtubeUrl,description,placement,order},
  "gallery": *[_type == "galleryImage" && hidden != true] | order(orderRank asc, order asc){_id,title,placement,image${imageProjection},caption,order},
  "posts": *[_type == "blogPost" && hidden != true] | order(publishedAt desc){_id,title,"slug":slug.current,excerpt,image${imageProjection},author,publishedAt,body,seoTitle,seoDescription}
}`

export async function getSiteData(): Promise<SiteData> {
  if (!sanityConfigured) return fallbackData
  try {
    const result = await sanityClient.fetch<{
      settings: SiteData['settings'] | null
      pages: SiteData['pages'][string][]
      roofing: SiteData['roofing']
      construction: SiteData['construction']
      services: SiteData['services']
      videos: SiteData['videos']
      gallery: SiteData['gallery']
      posts: SiteData['posts']
    }>(query, {}, {next: {revalidate: 3600, tags: ['sanity-content']}})

    const hasCmsContent = Boolean(result.settings || result.pages?.length || result.roofing?.length || result.construction?.length || result.services?.length)
    if (!hasCmsContent) return fallbackData
    const pages = {...fallbackData.pages}
    for (const page of result.pages || []) if (page?.pageId) pages[page.pageId] = {...pages[page.pageId], ...page}
    const publishedGallery = result.gallery || []
    const gallery = publishedGallery.length >= 6
      ? publishedGallery
      : [...publishedGallery, ...fallbackData.gallery.filter(item => !publishedGallery.some(published => published._id === item._id))].slice(0, 6)
    const settings = result.settings
      ? {...fallbackData.settings, ...result.settings, socialLinks: result.settings.socialLinks?.length ? result.settings.socialLinks : fallbackData.settings.socialLinks}
      : fallbackData.settings
    return {
      settings,
      pages,
      roofing: result.roofing || [],
      construction: result.construction || [],
      services: result.services || [],
      videos: result.videos?.length ? result.videos : fallbackData.videos,
      gallery,
      posts: result.posts || [],
    }
  } catch (error) {
    console.error('Sanity query failed; rendering the migrated fallback content.', error)
    return fallbackData
  }
}
