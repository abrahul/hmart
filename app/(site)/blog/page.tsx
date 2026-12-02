import type {Metadata} from 'next'
import Link from 'next/link'
import {CmsImage, ImageLabel} from '@/components/CmsImage'
import {pageMetadata} from '@/lib/page'
import {getSiteData} from '@/lib/sanity'

export async function generateMetadata(): Promise<Metadata> {const {pages} = await getSiteData(); return pageMetadata(pages.blog, '/blog')}

export default async function BlogPage() {
  const {pages, posts} = await getSiteData(); const page = pages.blog
  return <main id="main"><section className="journal-hero"><div><p className="eyebrow">{page.eyebrow}</p><h1>{page.heading}</h1><p>{page.description}</p></div><div className="journal-mark" aria-hidden="true"><span>Field notes</span><strong>{String(posts.length).padStart(2, '0')}</strong><small>Published articles</small></div></section>
    {posts.length ? <section className="blog-grid section-pad">{posts.map(post => <article className="blog-card reveal" key={post._id}><Link href={`/blog/${post.slug}`}><figure>{post.image ? <CmsImage image={post.image} fallbackAlt={post.title} sizes="(max-width: 760px) 100vw, 50vw" /> : <div className="blog-placeholder" />}<ImageLabel>{post.image?.credit}</ImageLabel></figure><div><p className="eyebrow">{post.publishedAt ? new Intl.DateTimeFormat('en-IN', {dateStyle: 'medium'}).format(new Date(post.publishedAt)) : 'HMART Journal'}</p><h2>{post.title}</h2><p>{post.excerpt}</p><span className="text-link">Read article ↗</span></div></Link></article>)}</section> : <section className="empty-journal section-pad"><div className="empty-symbol" aria-hidden="true"><i /><i /><i /></div><div><p className="eyebrow">No articles published yet</p><h2>An intentional empty state — no invented posts.</h2><p>Future articles can cover material selection, maintenance questions, site preparation and product updates once reviewed source material and imagery are available.</p><div className="hero-actions"><Link className="button primary" href="/roofing-materials">Browse materials</Link><Link className="button secondary" href="/contact-us#enquiry">Ask HMART</Link></div></div></section>}
    <section className="future-topics section-pad"><p className="eyebrow">Journal categories</p><div>{['Roofing & cladding', 'Construction materials', 'Site planning', 'Care & renovation'].map((item, index) => <article key={item}><span>0{index + 1}</span><h3>{item}</h3><p>Reserved for reviewed HMART guidance.</p></article>)}</div></section>
  </main>
}
