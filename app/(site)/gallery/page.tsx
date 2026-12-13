import type {Metadata} from 'next'
import Link from 'next/link'
import {CmsImage} from '@/components/CmsImage'
import {GalleryVideoCard} from '@/components/GalleryVideoCard'
import {pageMetadata} from '@/lib/page'
import {getSiteData} from '@/lib/sanity'

export async function generateMetadata(): Promise<Metadata> {
  const {pages} = await getSiteData()
  return pageMetadata(pages.gallery, '/gallery')
}

export default async function GalleryPage() {
  const {pages, gallery, videos} = await getSiteData()
  const page = pages.gallery
  const media = [
    ...gallery.map(item => ({kind: 'image' as const, item, order: item.order})),
    ...videos.filter(video => video.placement === 'gallery').map(item => ({kind: 'video' as const, item, order: item.order})),
  ].sort((a, b) => a.order - b.order)

  return <main id="main">
    <section className="gallery-hero">
      <div><p className="eyebrow">{page.eyebrow}</p><h1>{page.heading}</h1><p>{page.description}</p></div>
      <div className="gallery-tally" aria-label={`${media.length} published gallery ${media.length === 1 ? 'item' : 'items'}`}><strong>{String(media.length).padStart(2, '0')}</strong><span>Published media</span></div>
    </section>
    {media.length ? <section className="gallery-section section-pad" aria-label="Gallery photos and videos">
      <div className="gallery-grid">{media.map((mediaItem, index) => mediaItem.kind === 'video'
        ? <GalleryVideoCard video={mediaItem.item} index={index} key={mediaItem.item._id} />
        : <figure className="gallery-card reveal" key={mediaItem.item._id} style={{'--index': index} as React.CSSProperties}>
          <div><CmsImage image={mediaItem.item.image} fallbackAlt={mediaItem.item.title} sizes="(max-width: 760px) 100vw, 50vw" /></div>
          {mediaItem.item.caption && <figcaption><span>{String(index + 1).padStart(2, '0')}</span><p>{mediaItem.item.caption}</p></figcaption>}
        </figure>)}</div>
    </section> : <section className="gallery-empty section-pad">
      <div className="gallery-empty-mark" aria-hidden="true"><i /><i /><i /></div>
      <div><p className="eyebrow">Gallery coming soon</p><h2>New project media will appear here.</h2><p>Add and publish photos or Gallery videos in Sanity Studio to build the gallery automatically.</p><Link className="button primary" href="/contact-us#enquiry">Start an enquiry</Link></div>
    </section>}
  </main>
}
