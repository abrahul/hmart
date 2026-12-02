import type {Metadata} from 'next'
import {PortableText} from '@portabletext/react'
import {notFound} from 'next/navigation'
import {CmsImage, ImageLabel} from '@/components/CmsImage'
import {getSiteData} from '@/lib/sanity'

export async function generateStaticParams() {const {posts} = await getSiteData(); return posts.map(post => ({slug: post.slug}))}
export async function generateMetadata({params}: {params: Promise<{slug: string}>}): Promise<Metadata> {const {slug} = await params; const {posts} = await getSiteData(); const post = posts.find(item => item.slug === slug); if (!post) return {}; return {title: post.seoTitle || `${post.title} | HMART Journal`, description: post.seoDescription || post.excerpt, openGraph: {title: post.title, description: post.excerpt, images: post.image?.url ? [post.image.url] : []}}}

export default async function BlogPostPage({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params; const {posts} = await getSiteData(); const post = posts.find(item => item.slug === slug); if (!post) notFound()
  return <main id="main" className="article-page"><header className="article-hero"><p className="eyebrow">HMART Journal</p><h1>{post.title}</h1><p>{post.excerpt}</p>{post.publishedAt && <time dateTime={post.publishedAt}>{new Intl.DateTimeFormat('en-IN', {dateStyle: 'long'}).format(new Date(post.publishedAt))}</time>}</header>{post.image && <figure className="article-image"><CmsImage image={post.image} fallbackAlt={post.title} priority /><ImageLabel>{post.image.credit}</ImageLabel></figure>}<article className="article-body"><PortableText value={(post.body || []) as never} /></article></main>
}
