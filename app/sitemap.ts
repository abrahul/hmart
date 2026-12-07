import type {MetadataRoute} from 'next'
import {getSiteData} from '@/lib/sanity'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.hmartbs.com'; const {posts} = await getSiteData(); const routes = ['', '/roofing-materials', '/construction-materials', '/services', '/gallery', '/contact-us', '/about-us', '/blog']
  return [...routes.map(path => ({url: `${base}${path}`, changeFrequency: 'monthly' as const, priority: path === '' ? 1 : .8})), ...posts.map(post => ({url: `${base}/blog/${post.slug}`, lastModified: post.publishedAt ? new Date(post.publishedAt) : undefined, changeFrequency: 'monthly' as const, priority: .6}))]
}
